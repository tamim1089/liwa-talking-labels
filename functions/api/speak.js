import { clean } from '../_ai.mjs';

// Reads a short English phrase aloud. Phrases are cached because speech uses the daily AI allowance fastest.
export async function onRequestGet({ request, env, waitUntil }) {
  const site = request.headers.get('sec-fetch-site');
  const text = clean(new URL(request.url).searchParams.get('text'), 200).replace(/AED (\d+)/g, '$1 dirhams');
  if ((site && site !== 'same-origin') || !text) return new Response(null, { status: 400 });
  const cached = await caches.default.match(request.url);
  if (cached) return cached;
  try {
    const audio = await env.AI.run('@cf/deepgram/aura-2-en', { text, speaker: 'luna', encoding: 'mp3' }, { returnRawResponse: true });
    if (!audio.ok) throw new Error(`Voice ${audio.status}`);
    const response = new Response(audio.body, { headers: { 'content-type': 'audio/mpeg', 'cache-control': 'public, max-age=604800' } });
    waitUntil(caches.default.put(request.url, response.clone()));
    return response;
  } catch (error) {
    console.error(error.message);
    return new Response(null, { status: 502 });
  }
}
