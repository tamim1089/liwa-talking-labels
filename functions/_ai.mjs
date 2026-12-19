// Start the first model, then start the next one if it fails or is slow. The first valid answer wins.
export function firstGood(starters, gap = 3500) {
  return new Promise((resolve, reject) => {
    let next = 0, running = 0, timer, settled = false;
    const start = () => {
      clearTimeout(timer);
      if (settled || next >= starters.length) return;
      running += 1;
      starters[next++]().then(
        (value) => { if (!settled) { settled = true; clearTimeout(timer); resolve(value); } },
        (error) => { running -= 1; if (next < starters.length) start(); else if (!running && !settled) { settled = true; reject(error); } }
      );
      if (next < starters.length) timer = setTimeout(start, gap);
    };
    start();
  });
}

export function parseJson(text) {
  if (text && typeof text === 'object') return text;
  return JSON.parse(String(text).slice(String(text).indexOf('{'), String(text).lastIndexOf('}') + 1));
}

export async function cloudflare(env, model, messages, options) {
  const result = await env.AI.run(model, { messages, ...options });
  return result.response ?? result.choices[0].message.content;
}

const noThinking = { chat_template_kwargs: { enable_thinking: false } };
const MODELS = {
  'gpt-oss-120b': ['@cf/openai/gpt-oss-120b', { max_tokens: 1200, reasoning_effort: 'low' }],
  'gemma-4': ['@cf/google/gemma-4-26b-a4b-it', { max_tokens: 700, temperature: 0.2, ...noThinking }],
  'qwen-3.8': ['@cf/qwen/qwen3.8-27b', { max_tokens: 700, temperature: 0.2, ...noThinking }],
  'llama-3.3-70b': ['@cf/meta/llama-3.3-70b-instruct-fp8-fast', { max_tokens: 700, temperature: 0.2 }]
};

// `check` turns a raw answer into the result, or throws so the next model is tried.
export function askText(env, names, messages, check) {
  return firstGood(names.map((by) => async () => {
    const [model, options] = MODELS[by];
    return { ...check(parseJson(await cloudflare(env, model, messages, options))), by };
  }));
}

export const clean = (value, max = 80) => String(value ?? '').replace(/[\u0000-\u001f\u00a0\u202f<>{}]/g, ' ').trim().slice(0, max);

export function readFacts(body) {
  const price = Math.round(Number(body.price));
  const facts = { name: clean(body.name, 60), ar: clean(body.ar, 60), price, maker: clean(body.maker), inside: clean(body.inside) };
  if (!facts.name || !(price >= 1 && price <= 400)) throw new RangeError('Add a name and a price from 1 to 400.');
  return facts;
}

// Claims a seller must confirm first. A sentence that uses one the seller never typed is rejected.
const CLAIMS = /\b(organic|natural|healthy|health|local|locally|region|liwa|emirati|uae|traditional|authentic|handmade|hand-made|homemade|fresh|freshly|best|finest|pure|safe|nut-free|sugar-free|vegan|halal|gluten-free|farm|family|imported|cures?|vitamins?|handcrafted|durable|premium|quality|genuine|original|luxury|luxurious|sourced|carefully|energy|heritage|cheap|cheapest|rare|unique|solid|perfect|wrapped|variety|varieties|available|unavailable|discount|free|sold out|allowed)\b/gi;
export function unsupported(sentence, facts) {
  const known = `${facts.name} ${facts.maker} ${facts.inside}`.toLowerCase();
  const claims = (sentence.match(CLAIMS) ?? []).filter((word) => !known.includes(word.toLowerCase()));
  const numbers = (sentence.match(/\d+/g) ?? []).filter((n) => Number(n) !== facts.price && !known.includes(n));
  return [...claims, ...numbers];
}

// Speech to text. A recording is at most 15 seconds, about 250 KB.
export async function transcribe(env, audio, language, hint) {
  if (typeof audio !== 'string' || !/^[A-Za-z0-9+/=]{100,1400000}$/.test(audio)) throw new RangeError('Record a short answer.');
  const result = await env.AI.run('@cf/openai/whisper-large-v3-turbo', { audio, vad_filter: true, initial_prompt: hint, ...(language && { language }) });
  const text = clean(result.text, 300);
  if (!text) throw new RangeError('We could not hear any words.');
  return { text, language: language || result.transcription_info?.language || 'en' };
}

export async function handle(request, run) {
  const site = request.headers.get('sec-fetch-site');
  if (site && site !== 'same-origin') return Response.json({ error: 'Open the Lux Liwa site to use this.' }, { status: 403 });
  try {
    return Response.json(await run(await request.json()));
  } catch (error) {
    const bad = error instanceof RangeError || error instanceof SyntaxError;
    console.error(error.message);
    return Response.json({ error: bad ? error.message : 'The AI did not answer.' }, { status: bad ? 400 : 502 });
  }
}
