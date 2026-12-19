import { askText, clean, handle, unsupported } from '../_ai.mjs';

const prompt = `You help a teenager in the UAE learn to sell one product to tourists at a stall. Return only JSON:
{"food":true,"words":[{"en":"","ar":""}],"is":{"en":"","ar":""},"ask":{"en":"","ar":""},"question":{"en":"","ar":""}}
- "food": true if people eat or drink it.
- "words": exactly 8 useful words or 2-word phrases for showing or selling this product (look, feel, taste if food, use, packing, gift). No full sentences, no prices.
- "is": one sentence naming the product, such as "These are dates." or "This is a coffee pot."
- "ask": one short, friendly question the seller asks to find out who it is for or what the tourist likes. Do not offer boxes, samples, sizes or types the seller may not have.
- "question": the first thing a curious tourist would ask about this product, such as how people eat it, use it, wear it or carry it home.
- English: simple, 10 words or fewer. Arabic: correct Modern Standard Arabic with the same meaning and the usual Gulf name for the product. Check gender and number agreement.
- Do not claim where it comes from, what is in it, how good it is, or that it is fresh, natural, healthy or handmade.`;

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
  return askText(env, ['gemma-4', 'qwen-3.8', 'llama-3.3-70b'], [{ role: 'system', content: prompt }, { role: 'user', content: user }], (answer) => {
    const words = (answer.words ?? []).map((word) => pair(word, 40)).filter(honest).slice(0, 5);
    const is = pair(answer.is, 120);
    const question = pair(answer.question, 160);
    if (words.length < 5 || !honest(is)) throw new Error('Incomplete answer');
    const ask = pair(answer.ask, 120);
    return { food: answer.food === true, words, is, question, ask: honest(ask) ? ask : { en: 'Is it for you, or is it a gift?', ar: 'هل هو لك أم هدية؟' } };
  });
});
