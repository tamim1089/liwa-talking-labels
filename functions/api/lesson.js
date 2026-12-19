import { askText, clean, handle, unsupported } from '../_ai.mjs';

const rules = `- English: simple and polite, 10 words or fewer. Arabic: correct Modern Standard Arabic with the same meaning and the usual Gulf name for the product. Check gender and number agreement.
- Do not claim where it comes from, what is in it, how good it is, or that it is fresh, natural, healthy or handmade.`;

const wordsPrompt = `You help a teenager in the UAE learn to sell one product to tourists at a stall. Return only JSON:
{"words":[{"en":"","ar":""}]}
- "words": exactly 8 useful words or 2-word phrases for showing or selling this product (look, feel, taste if food, use, packing, gift). No full sentences, no prices.
${rules}`;

const pitchPrompt = `You help a teenager in the UAE learn to sell one product to tourists at a stall. Return only JSON:
{"food":true,"way":"try","is":{"en":"","ar":""},"do":{"en":"","ar":""},"ask":{"en":"","ar":""},"question":{"en":"","ar":""}}
- "food": true if people eat or drink it.
- "way": how a buyer judges this product.
  "try" = only by tasting, smelling or feeling it (fruit, dates, sweets, coffee, perfume, soap).
  "fit" = by looking, but it must suit their size or use (shoes, clothes, bags, lamps, toys, tools).
  "trust" = the buyer cannot tell if it is real or pure, even at home (honey, saffron, oud, silver, gemstones, antiques, handmade craft).
- "is": one sentence naming the product, such as "These are dates." or "This is a coffee pot."
- "do": the seller politely invites the tourist to act, starting with "Would you like to" or "Please". For "try": taste, smell or touch it. For "fit": put it on, hold it or test it. For "trust": look at it closely.
- "ask": one short question from the seller. For "try": what they think after trying it. For "fit": their size, or what they need it for. For "trust": what they want to know about it.
- "question": the first thing a curious tourist would ask about this product, such as how people eat it, use it, wear it or carry it home. A full sentence.
${rules}`;

// The lesson needs only the name, so the page can ask for it while the seller is still typing the price.
export const onRequestPost = ({ request, env }) => handle(request, async (body) => {
  const name = clean(body.name, 60);
  if (!name) throw new RangeError('Add a product name.');
  const facts = { name, maker: '', inside: '' };
  const pair = (item, max) => {
    const result = { en: clean(item?.en, max), ar: clean(item?.ar, max) };
    if (!result.en || !result.ar) throw new Error('Incomplete answer');
    return result;
  };
  const honest = (item) => !unsupported(item.en, facts).length;
  const user = `Product: ${name}${body.ar ? ` (${clean(body.ar, 60)})` : ''}`;
  const models = ['gemma-4', 'qwen-3.8', 'gpt-oss-120b'];
  const ask = (prompt, check) => askText(env, models, [{ role: 'system', content: prompt }, { role: 'user', content: user }], check);
  // Two short answers at the same time are faster than one long answer.
  const [words, pitch] = await Promise.all([
    ask(wordsPrompt, (answer) => {
      const list = (answer.words ?? []).map((word) => pair(word, 40)).filter(honest).slice(0, 5);
      if (list.length < 5) throw new Error('Incomplete answer');
      return { list };
    }),
    ask(pitchPrompt, (answer) => {
      const is = pair(answer.is, 120);
      if (!honest(is) || !['try', 'fit', 'trust'].includes(answer.way)) throw new Error('Incomplete answer');
      const line = (item, en, ar) => { const result = pair(item, 120); return honest(result) ? result : { en, ar }; };
      return {
        food: answer.food === true, way: answer.way, is, question: pair(answer.question, 160),
        do: line(answer.do, 'Please take a closer look.', 'تفضل بإلقاء نظرة عن قرب.'),
        ask: line(answer.ask, 'Is it for you, or is it a gift?', 'هل هو لك أم هدية؟')
      };
    })
  ]);
  return { ...pitch, words: words.list };
});
