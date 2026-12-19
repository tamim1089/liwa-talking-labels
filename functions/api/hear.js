import { clean, handle, transcribe } from '../_ai.mjs';

export const onRequestPost = ({ request, env }) => handle(request, ({ audio, name }) =>
  transcribe(env, audio, 'en', `A seller at a market stall talks about ${clean(name, 60) || 'a product'} in English.`));
