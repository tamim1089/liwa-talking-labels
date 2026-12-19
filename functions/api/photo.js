import { clean, cloudflare, firstGood, handle, parseJson } from '../_ai.mjs';

const prompt = `Name the product someone is selling in this photo. Return only JSON:
{"product":true,"en":"","ar":"","food":true}
- "en": the everyday English name, 1 to 4 words. "ar": the same name in Modern Standard Arabic.
- Name only what you can see. Do not guess a brand, variety, place or ingredient.
- If the photo shows no item that could be sold (a person, a floor, a screen, a blur), set "product" to false.
- "food" is true for anything people eat or drink.`;

export const onRequestPost = ({ request, env }) => handle(request, async ({ image }) => {
  if (typeof image !== 'string' || !image.startsWith('data:image/jpeg;base64,') || image.length > 600000) {
    throw new RangeError('Send a JPEG photo under 450 KB.');
  }
  const messages = [{ role: 'user', content: [{ type: 'text', text: prompt }, { type: 'image_url', image_url: { url: image } }] }];
  const look = (model) => async () => {
    const answer = parseJson(await cloudflare(env, model, messages, { max_tokens: 150, temperature: 0, chat_template_kwargs: { enable_thinking: false } }));
    if (answer.product !== false && !clean(answer.en)) throw new Error('No name');
    return { product: answer.product !== false, en: clean(answer.en, 60), ar: clean(answer.ar, 60), food: answer.food === true, by: model };
  };
  return firstGood([look('@cf/google/gemma-4-26b-a4b-it'), look('@cf/qwen/qwen3.8-27b'), look('@cf/meta/llama-4-scout-17b-16e-instruct')], 2500);
});
