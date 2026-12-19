import { dirhams, giveBack, priceRound, scoreAnswer } from './lessons.mjs';

const text = {
  photoTitle: ['What are you selling?', 'ماذا تبيع؟'],
  take: ['Take a photo', 'التقط صورة'],
  drop: ['Drop a photo here, or click to choose one', 'اسحب صورة إلى هنا أو انقر لاختيار صورة'],
  gallery: ['Choose from your photos', 'اختر من صورك'],
  sample: ['No photo? Try sample dates', 'ليس لديك صورة؟ جرّب مثال التمر'],
  checkTitle: ['Is this right?', 'هل هذا صحيح؟'],
  name: ['Product name', 'اسم المنتج'],
  price: ['Price in AED', 'السعر بالدرهم'],
  maker: ['Who made it? (optional)', 'من صنعه؟ بالإنجليزية (اختياري)'],
  inside: ['What is in it? (optional)', 'ما مكوناته؟ بالإنجليزية (اختياري)'],
  make: ['Make my lesson', 'جهّز درسي'],
  making: ['Making your lesson…', 'نجهّز درسك…'],
  reading: ['Looking at your photo…', 'ننظر إلى صورتك…'],
  customer: ['I have a customer now', 'لدي زبون الآن'],
  wayAsk: ['What would you do first?', 'ماذا تفعل أولاً؟'],
  toWords: ['Learn the words', 'تعلّم الكلمات'],
  goLive: ['Use it at my stall', 'استخدمه في منصتي'],
  talk: ['Talk', 'تحدث'],
  changeTab: ['Change', 'الباقي'],
  touristTalks: ['Tourist talks', 'السائح يتحدث'],
  youTalk: ['You talk in Arabic', 'تحدث بالعربية'],
  listening: ['Tap when done', 'انقر عند الانتهاء'],
  working: ['One moment…', 'لحظة…'],
  liveHint: ['Tap a microphone. The tourist can speak in their own language.', 'انقر على الميكروفون. يمكن للسائح أن يتحدث بلغته.'],
  sayThis: ['You can say', 'يمكنك أن تقول'],
  sayLoud: ['Play it for them', 'شغّلها للسائح'],
  translate: ['Translate', 'ترجم'],
  typeTourist: ['Type what the tourist said', 'اكتب ما قاله السائح'],
  noMic: ['The microphone is off. Type instead.', 'الميكروفون غير متاح. اكتب بدلاً من ذلك.'],
  noHear: ['We did not catch that. Try again, closer to the phone.', 'لم نسمع ذلك جيداً. حاول مرة أخرى قرب الهاتف.'],
  howMany: ['How many?', 'كم العدد؟'],
  less: ['One less', 'أقل بواحد'],
  moreItems: ['One more', 'أكثر بواحد'],
  gave: ['Tap the notes they gave you', 'انقر على الأوراق النقدية التي أعطاك إياها'],
  total: ['Total:', 'المجموع:'],
  got: ['They gave:', 'أعطاك:'],
  short: ['Still to pay:', 'المتبقي عليه:'],
  giveBack: ['Give back', 'أعد له'],
  exact: ['Exact money. No change.', 'المبلغ مضبوط. لا يوجد باقٍ.'],
  clear: ['Clear', 'مسح'],
  wordsTitle: ['Five words to know', 'خمس كلمات تحتاجها'],
  toPitch: ['Learn the pitch', 'تعلّم طريقة العرض'],
  pitchTitle: ['Say these out loud', 'قل هذه الجمل بصوت عالٍ'],
  toTourist: ['Meet a tourist', 'قابل سائحاً'],
  touristTitle: ['A tourist asks you', 'سائح يسألك'],
  reply: ['Your answer in English', 'إجابتك بالإنجليزية'],
  send: ['Check my answer', 'تحقق من إجابتي'],
  checking: ['Checking…', 'نتحقق…'],
  retry: ['Try again', 'حاول مرة أخرى'],
  nextQuestion: ['Next question', 'السؤال التالي'],
  toChange: ['Practice giving change', 'تدرّب على إعادة الباقي'],
  changeTitle: ['Give the right change', 'أعد الباقي الصحيح'],
  nextSum: ['Next customer', 'الزبون التالي'],
  finish: ['Finish', 'إنهاء'],
  doneTitle: ['Keep this for your stall', 'احتفظ بهذه البطاقة لمنصتك'],
  restart: ['Practice another product', 'تدرّب على منتج آخر'],
  more: ['More practice questions', 'أسئلة تدريب إضافية'],
  hear: ['Hear it', 'استمع'],
  back: ['Back', 'رجوع'],
  progress: ['Progress', 'التقدم'],
  mic: ['Answer by speaking', 'أجب بصوتك'],
  good: ['Good:', 'جيد:'],
  fix: ['Fix:', 'حسّن:'],
  better: ['You could say:', 'يمكنك أن تقول:'],
  great: ['That works.', 'إجابة مناسبة.'],
  promise: ['Do not promise it is safe until you have checked the ingredients.', 'لا تعد بأنه آمن قبل أن تتحقق من المكونات.'],
  noProduct: ['We could not see a product. Take a closer photo, or type the name.', 'لم نتمكن من رؤية منتج. التقط صورة أقرب أو اكتب الاسم.'],
  noRead: ['We could not read the photo. Type the product name.', 'لم نتمكن من قراءة الصورة. اكتب اسم المنتج.'],
  badPhoto: ['This file did not open as a photo. Try another one.', 'تعذّر فتح هذا الملف كصورة. جرّب صورة أخرى.'],
  noLesson: ['The lesson did not load. Check your connection and try again.', 'لم يتم تحميل الدرس. تحقق من الاتصال وحاول مرة أخرى.'],
  noCoach: ['The coach did not answer. Try again, or compare with this:', 'لم يرد المدرب. حاول مرة أخرى أو قارن بهذه الإجابة:']
};
// How a buyer judges a product decides how to sell it (Nelson 1970; Darby and Karni 1973).
const ways = {
  try: { label: ['Let them taste, smell or touch it', 'أدعه يتذوقه أو يشمه أو يلمسه'],
    why: ['They cannot judge this by looking, so let them try it first.', 'لا يمكنه الحكم عليه بالنظر، لذلك دعه يجربه أولاً.'],
    other: ['A shoe is different. You ask for the size first.', 'الحذاء مختلف. تسأل عن المقاس أولاً.'] },
  fit: { label: ['Ask about their size or use', 'أسأله عن المقاس أو الاستخدام'],
    why: ['They can see it, but it has to suit them. Ask what they need first.', 'يمكنه رؤيته، لكن يجب أن يناسبه. اسأله عما يحتاجه أولاً.'],
    other: ['A pineapple is different. You let them taste it first.', 'الأناناس مختلف. تدعه يتذوقه أولاً.'] },
  trust: { label: ['Show why they can trust it', 'أوضح له لماذا يثق به'],
    why: ['They cannot check if it is real, even at home. Say what you know, and admit what you do not.', 'لا يمكنه التأكد من أنه أصلي حتى في منزله. قل ما تعرفه واعترف بما لا تعرفه.'],
    other: ['A pineapple is different. One taste is enough to judge it.', 'الأناناس مختلف. تذوقه مرة يكفي للحكم عليه.'] }
};
const steps = ['photo', 'check', 'way', 'words', 'pitch', 'tourist', 'change', 'done'];
const $ = (id) => document.getElementById(id);

// A written example, so the app still works when the AI is down.
const sample = {
  facts: { name: 'Dates', ar: 'تمر', price: 25, maker: '', inside: '', food: true },
  lesson: {
    words: [['sweet', 'حلو'], ['soft', 'طري'], ['a box', 'علبة'], ['a taste', 'تذوّق'], ['a gift', 'هدية']].map(([en, ar]) => ({ en, ar })),
    way: 'try',
    is: { en: 'These are dates.', ar: 'هذا تمر.' },
    do: { en: 'Would you like to taste one?', ar: 'هل تود أن تتذوق حبة؟' },
    ask: { en: 'Is it sweet enough for you?', ar: 'هل حلاوته مناسبة لك؟' },
    question: { en: 'How do I carry them home?', ar: 'كيف أحملها إلى المنزل؟' }
  }
};

let lang = 0;
try { lang = localStorage.getItem('lux-liwa-lang') === '1' ? 1 : 0; } catch { /* Private mode: start in English. */ }
let step = 'photo', facts = {}, lesson = null, sums = [], sumIndex = 0, questionIndex = 0, reader = 0;
let guess = '', exchange = null, quantity = 1, paid = [], touristLanguage = 'en';
let saved = null;
try { saved = JSON.parse(localStorage.getItem('lux-liwa-product')); } catch { /* Nothing saved. */ }
const t = (key) => text[key][lang];

function make(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined) node.textContent = content;
  return node;
}
function english(words, tag = 'p') {
  const node = make(tag, 'en', words);
  node.lang = 'en';
  return node;
}
function arabic(words) {
  const node = make('p', 'ar', words);
  node.lang = 'ar';
  node.dir = 'rtl';
  return node;
}
// One player, reused, because iPhones only let a player speak later if a tap has started it once.
const player = new Audio();
function deviceVoice(words, language) {
  if (!('speechSynthesis' in window)) return;
  const speech = new SpeechSynthesisUtterance(words);
  speech.lang = language === 'ar' ? 'ar-AE' : language === 'en' ? 'en-US' : language;
  speech.rate = 0.9;
  speechSynthesis.speak(speech);
}
function speak(words, language = 'en') {
  window.speechSynthesis?.cancel();
  player.pause();
  if (language !== 'en') return deviceVoice(words, language);
  player.src = `/api/speak?text=${encodeURIComponent(words)}`;
  player.play().catch((error) => { if (error.name !== 'AbortError') deviceVoice(words, language); });
}
function hear(words) {
  const button = make('button', 'hear', t('hear'));
  button.type = 'button';
  button.setAttribute('aria-label', `${t('hear')}: ${words}`);
  button.addEventListener('click', () => speak(words));
  return button;
}

async function api(path, body) {
  const response = await fetch(`/api/${path}`, {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(25000)
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error);
  return data;
}

// A phone photo is several megabytes. 768 pixels is enough to name a product and sends much faster.
async function shrink(file) {
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const scale = Math.min(1, 768 / Math.max(bitmap.width, bitmap.height));
  const canvas = make('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext('2d');
  context.fillStyle = '#fff';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.75);
}

function show(name) {
  step = name;
  document.body.dataset.step = name;
  document.querySelectorAll('[data-screen]').forEach((screen) => { screen.hidden = screen.dataset.screen !== name; });
  $('bar').value = steps.indexOf(name);
  $('bar').hidden = name === 'live';
  const stall = saved?.name && saved?.price;
  $('stall').hidden = !stall;
  if (stall) $('stall').textContent = `${t('goLive')}: ${saved.name}`;
  $('back').hidden = name === 'photo';
  window.speechSynthesis?.cancel();
  player.pause();
  stopRecording();
  scrollTo(0, 0);
  document.querySelector(`[data-screen=${name}] h1`).focus({ preventScroll: true });
}

// The code writes the price and the maker from what the seller typed. The AI never does.
function pitchLines() {
  const made = facts.maker ? ` Made by ${facts.maker}.` : '';
  const join = (a, b) => ({ en: `${a.en} ${b.en}`, ar: `${a.ar} ${b.ar}` });
  const hello = { en: 'Hello, welcome!', ar: 'مرحباً، أهلاً بك!' };
  const is = { en: `${lesson.is.en}${made}`, ar: lesson.is.ar };
  const price = { en: `The price is AED ${facts.price}.`, ar: `السعر ${dirhams(facts.price)[1]}.` };
  const honest = { en: 'Ask me anything. If I do not know, I will tell you.', ar: 'اسألني أي سؤال. إن لم أعرف الإجابة فسأخبرك.' };
  return {
    try: [join(hello, lesson.do), lesson.ask, join(is, price)],
    fit: [join(hello, lesson.ask), lesson.do, join(is, price)],
    trust: [join(hello, is), honest, join(lesson.do, price)]
  }[lesson.way];
}

function renderLesson() {
  if (!lesson) return;
  const pitch = pitchLines();
  $('words').replaceChildren(...lesson.words.map((word) => {
    const item = make('li');
    item.append(english(word.en, 'span'), arabic(word.ar), hear(word.en));
    return item;
  }));
  $('pitch').replaceChildren(...pitch.map((line) => {
    const item = make('li');
    item.append(english(line.en), arabic(line.ar), hear(line.en));
    return item;
  }));
  const title = make('h2', '', `${facts.name[0].toUpperCase()}${facts.name.slice(1)}, AED ${facts.price}`);
  title.dir = 'ltr';
  $('card').replaceChildren(title, ...pitch.map((line) => english(line.en)), english('I am not sure. Let me check for you.'));
}

function render() {
  document.documentElement.lang = lang ? 'ar' : 'en';
  document.documentElement.dir = lang ? 'rtl' : 'ltr';
  $('language').textContent = lang ? 'English' : 'العربية';
  $('language').lang = lang ? 'en' : 'ar';
  document.querySelectorAll('[data-t]').forEach((node) => { node.textContent = t(node.dataset.t); });
  document.querySelectorAll('[data-label]').forEach((node) => node.setAttribute('aria-label', t(node.dataset.label)));
  $('reply').placeholder = t('reply');
  $('reply').setAttribute('aria-label', t('reply'));
  renderLesson();
  if (step === 'way') renderWay();
  if (step === 'tourist') ask();
  if (step === 'change') renderSum();
  if (step === 'live') renderLive();
}

// Ask for the lesson as soon as the name is known, so it is usually ready before the price is typed.
let ready = {};
function getLesson(name, ar) {
  if (ready.name !== name) {
    const request = { name, promise: api('lesson', { name, ar }) };
    request.promise.catch(() => { if (ready === request) ready = {}; });
    ready = request;
  }
  return ready.promise;
}

async function usePhoto(file) {
  if (!file) return;
  $('photo-problem').textContent = '';
  let image;
  try { image = await shrink(file); } catch { $('photo-problem').textContent = t('badPhoto'); return; }
  const turn = ++reader;
  facts = {};
  $('facts').reset();
  $('photo').src = $('side-photo').src = image;
  $('photo').hidden = $('side-photo').hidden = false;
  $('side-name').textContent = '';
  $('facts-problem').textContent = '';
  $('reading').textContent = t('reading');
  show('check');
  let message = '';
  try {
    const seen = await api('photo', { image });
    if (turn !== reader) return;
    if (seen.product) {
      facts = { ar: seen.ar, seen: seen.en, food: seen.food };
      if (!$('name').value) { $('name').value = seen.en; getLesson(seen.en, seen.ar); }
      message = lang ? seen.ar : '';
    } else message = t('noProduct');
  } catch { message = t('noRead'); }
  if (turn === reader) $('reading').textContent = message;
}

function begin() {
  sums = priceRound(facts.price);
  sumIndex = questionIndex = 0;
  guess = '';
  remember();
  $('side-name').textContent = facts.name;
  renderLesson();
  renderWay();
  show('way');
}

function remember() {
  const { name, ar, price, maker, inside, food } = facts;
  saved = { name, ar, price, maker, inside, food, way: lesson?.way ?? facts.way };
  try { localStorage.setItem('lux-liwa-product', JSON.stringify(saved)); } catch { /* Not saved in private mode. */ }
}

// The seller guesses before seeing the answer, because guessing first helps people remember it.
function renderWay() {
  // "This is a pineapple." gives "a pineapple", so the question reads correctly for one or many.
  const name = lesson.is.en.match(/^(?:This is|These are) (.+)\.$/i)?.[1] ?? facts.name.toLowerCase();
  $('way-title').textContent = lang ? `كيف تبيع هذا المنتج: ${facts.ar || facts.name}؟` : `How do you sell ${name}?`;
  $('ways').replaceChildren(...Object.entries(ways).map(([key, way]) => {
    const button = make('button', '', way.label[lang]);
    button.type = 'button';
    button.disabled = Boolean(guess);
    if (guess && key === lesson.way) button.dataset.result = 'right';
    else if (guess === key) button.dataset.result = 'wrong';
    button.addEventListener('click', () => { guess = key; renderWay(); $('way-next').focus({ preventScroll: true }); });
    return button;
  }));
  const way = ways[lesson.way];
  $('why').replaceChildren(...(guess ? [make('p', '', way.why[lang]), make('p', '', way.other[lang])] : []));
  $('way-next').hidden = !guess;
}

// The last two questions are fixed: every seller meets a price complaint and something they must check.
const questions = () => [
  lesson.question,
  { en: `AED ${facts.price}? That is a lot. Why does it cost that much?`, ar: `${dirhams(facts.price)[1]}؟ هذا كثير. لماذا هذا السعر؟` },
  facts.food
    ? { en: 'I have a nut allergy. Is this safe for me?', ar: 'لدي حساسية من المكسرات. هل هذا آمن لي؟' }
    : { en: 'How was this made, and how do I look after it?', ar: 'كيف صُنع هذا، وكيف أعتني به؟' }
];

function ask() {
  const question = questions()[questionIndex];
  const bubble = make('div', 'them');
  bubble.append(english(question.en));
  if (lang) bubble.append(arabic(question.ar));
  bubble.append(hear(question.en));
  $('chat').replaceChildren(bubble);
  compose();
}
function compose() {
  document.querySelector('.compose').hidden = false;
  $('send').hidden = false;
  $('send').disabled = !$('reply').value.trim();
  $('send').textContent = t('send');
  $('next-question').hidden = $('retry').hidden = true;
}
function note(result) {
  const box = make('div', 'note');
  const line = (label, words, isEnglish) => {
    const p = make('p');
    p.append(make('strong', '', label), ' ');
    p.append(isEnglish ? english(words, 'span') : document.createTextNode(words));
    box.append(p);
  };
  if (result.failed) line(t('noCoach'), result.better, true);
  else {
    if (result.good) line(t('good'), result.good);
    if (!result.ok) line(t('fix'), result.promise ? t('promise') : result.fix);
    else if (!result.good) box.append(make('p', '', t('great')));
    if (!result.ok) { line(t('better'), result.better, true); box.append(hear(result.better)); }
  }
  $('chat').append(box);
}

$('answer').addEventListener('submit', async (event) => {
  event.preventDefault();
  const reply = $('reply').value.trim();
  if (!reply || $('send').textContent === t('checking')) return;
  const asked = questionIndex;
  const mine = make('p', 'me', reply);
  mine.dir = 'auto';
  $('chat').append(mine);
  $('send').disabled = true;
  $('send').textContent = t('checking');
  let result;
  try {
    result = await api('coach', { ...facts, question: questions()[asked].en, reply, lang: lang ? 'ar' : 'en' });
  } catch {
    result = { failed: true, better: 'Good question. I am not sure, so let me check for you.' };
  }
  if (step !== 'tourist' || asked !== questionIndex) return;
  note(result);
  document.querySelector('.compose').hidden = true;
  $('send').hidden = true;
  $('next-question').hidden = false;
  $('next-question').textContent = questionIndex < 2 ? t('nextQuestion') : t('toChange');
  $('retry').hidden = result.ok === true;
  $('next-question').scrollIntoView({ block: 'end' });
  $('next-question').focus({ preventScroll: true });
});
$('reply').addEventListener('input', () => { $('send').disabled = !$('reply').value.trim(); });
$('reply').addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) { event.preventDefault(); $('answer').requestSubmit(); }
});
$('retry').addEventListener('click', () => { $('reply').value = ''; ask(); $('reply').focus(); });
$('next-question').addEventListener('click', () => {
  $('reply').value = '';
  if (questionIndex < 2) { questionIndex += 1; ask(); } else { show('change'); renderSum(); }
});

// Records one short answer. Tapping the same button again, or 15 seconds, ends it.
let recorder = null;
const stopRecording = () => { if (recorder?.state === 'recording') recorder.stop(); };
async function record(button) {
  player.play().catch(() => {});
  player.pause();
  window.speechSynthesis?.cancel();
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
  recorder = new MediaRecorder(stream, { audioBitsPerSecond: 32000 });
  const parts = [];
  recorder.ondataavailable = ({ data }) => parts.push(data);
  button.setAttribute('aria-pressed', 'true');
  const limit = setTimeout(stopRecording, 15000);
  await new Promise((resolve) => { recorder.onstop = resolve; recorder.start(); });
  clearTimeout(limit);
  stream.getTracks().forEach((track) => track.stop());
  button.setAttribute('aria-pressed', 'false');
  const file = new FileReader();
  await new Promise((resolve) => { file.onload = resolve; file.readAsDataURL(new Blob(parts)); });
  return file.result.split(',')[1];
}

if (navigator.mediaDevices && window.MediaRecorder) {
  $('mic').hidden = false;
  $('mic').addEventListener('click', async () => {
    if (recorder?.state === 'recording') return stopRecording();
    $('reply').placeholder = t('listening');
    try {
      const audio = await record($('mic'));
      if (step !== 'tourist') return;
      $('reply').placeholder = t('working');
      $('reply').value = (await api('hear', { audio, name: facts.name })).text;
      $('send').disabled = false;
      $('reply').placeholder = t('reply');
    } catch (error) { $('reply').placeholder = t(error.name === 'NotAllowedError' ? 'noMic' : 'noHear'); }
  });
}

// Live help at the stall.
function renderExchange() {
  const box = $('heard');
  if (!exchange) return box.replaceChildren(make('p', '', t('liveHint')));
  if (exchange.message) return box.replaceChildren(make('p', '', exchange.message));
  const play = make('button', 'play', t('sayLoud'));
  play.type = 'button';
  const said = (words, language, className) => {
    const p = make('p', className, words);
    p.lang = language;
    p.dir = 'auto';
    return p;
  };
  if (exchange.side === 'tourist') {
    play.addEventListener('click', () => speak(exchange.reply, exchange.language));
    box.replaceChildren(said(exchange.heard, exchange.heardLanguage, ''), said(exchange.ar, 'ar', 'big'), make('h2', '', t('sayThis')), said(exchange.reply, exchange.language, 'big'), said(exchange.replyAr, 'ar', ''), play);
  } else {
    play.addEventListener('click', () => speak(exchange.say, exchange.language));
    box.replaceChildren(said(exchange.heard, 'ar', ''), said(exchange.say, exchange.language, 'big'), play);
  }
}
function renderTill() {
  const total = quantity * facts.price;
  const given = paid.reduce((sum, note) => sum + note, 0);
  const money = (amount) => dirhams(amount)[lang].replace(' ', '\u00a0');
  $('quantity').textContent = lang ? quantity.toLocaleString('ar-u-nu-arab') : quantity;
  $('less').disabled = quantity === 1;
  $('owed').textContent = `${t('total')} ${money(total)}`;
  const box = $('back-change');
  if (!given) return box.replaceChildren();
  const clear = make('button', 'link', t('clear'));
  clear.type = 'button';
  clear.addEventListener('click', () => { paid = []; renderTill(); });
  const rows = [make('p', '', `${t('got')} ${money(given)}`)];
  if (given < total) rows.push(make('p', 'big', `${t('short')} ${money(total - given)}`));
  else if (given === total) rows.push(make('p', 'big', t('exact')));
  else {
    const { change, notes } = giveBack(total, given);
    const play = make('button', 'play', t('sayLoud'));
    play.type = 'button';
    play.addEventListener('click', () => speak(`That is AED ${total}. Here is AED ${change} change. Thank you!`));
    rows.push(make('p', 'huge', `${t('giveBack')} ${money(change)}`), make('p', '', notes.map((note) => lang ? note.toLocaleString('ar-u-nu-arab') : note).join(' + ')), play);
  }
  box.replaceChildren(...rows, clear);
}
function renderLive() {
  $('live-title').textContent = `${facts.name[0].toUpperCase()}${facts.name.slice(1)}, AED ${facts.price}`;
  $('mic-tourist').querySelector('span').textContent = t('touristTalks');
  $('mic-seller').querySelector('span').textContent = t('youTalk');
  $('typed').placeholder = t('typeTourist');
  $('typed').setAttribute('aria-label', t('typeTourist'));
  $('notes').replaceChildren(...[5, 10, 20, 50, 100, 200, 500, 1000].map((note) => {
    const button = make('button', '', lang ? note.toLocaleString('ar-u-nu-arab', { useGrouping: false }) : note);
    button.type = 'button';
    button.addEventListener('click', () => { paid.push(note); renderTill(); });
    return button;
  }));
  renderExchange();
  renderTill();
}
function openLive() {
  exchange = null;
  quantity = 1;
  paid = [];
  touristLanguage = 'en';
  remember();
  $('side-name').textContent = facts.name;
  tab('talk');
  renderLive();
  show('live');
}
function tab(name) {
  document.querySelector('.live').dataset.tab = name;
  for (const key of ['talk', 'change']) $(`tab-${key}`).setAttribute('aria-pressed', String(key === name));
}
async function help(side, input) {
  exchange = { message: t('working') };
  renderExchange();
  try {
    const answer = await api('live', { ...facts, way: saved.way, ...input, side, to: touristLanguage });
    exchange = { ...answer, side };
    if (side === 'tourist') touristLanguage = answer.heardLanguage;
  } catch { exchange = { message: t('noHear') }; }
  renderExchange();
  if (side === 'seller' && exchange.say) speak(exchange.say, exchange.language);
}
for (const side of ['tourist', 'seller']) {
  $(`mic-${side}`).addEventListener('click', async () => {
    const button = $(`mic-${side}`);
    if (recorder?.state === 'recording') return stopRecording();
    const label = button.querySelector('span');
    try {
      label.textContent = t('listening');
      const audio = await record(button);
      if (step !== 'live') return;
      renderLive();
      await help(side, { audio });
    } catch {
      exchange = { message: t('noMic') };
      $('type').hidden = false;
      renderLive();
    }
  });
}
$('type').addEventListener('submit', (event) => {
  event.preventDefault();
  if ($('typed').value.trim()) help('tourist', { text: $('typed').value.trim() });
});
$('tab-talk').addEventListener('click', () => tab('talk'));
$('tab-change').addEventListener('click', () => tab('change'));
$('less').addEventListener('click', () => { quantity = Math.max(1, quantity - 1); renderTill(); });
$('moreItems').addEventListener('click', () => { quantity = Math.min(99, quantity + 1); renderTill(); });
$('go-live').addEventListener('click', openLive);
$('stall').addEventListener('click', () => { facts = { ...saved }; openLive(); });

function renderSum() {
  const sum = sums[sumIndex];
  $('sum').textContent = sum.situation[lang];
  $('sum-result').textContent = '';
  $('next-sum').hidden = true;
  $('choices').replaceChildren(...sum.options.map((option, index) => {
    const button = make('button', '', option[lang]);
    button.type = 'button';
    button.addEventListener('click', () => {
      const right = scoreAnswer(sum, index);
      $('choices').querySelectorAll('button').forEach((other) => { delete other.dataset.result; other.disabled = right; });
      button.dataset.result = right ? 'right' : 'wrong';
      $('sum-result').textContent = right ? sum.explanation[lang] : sum.why[index][lang];
      $('next-sum').hidden = !right;
      $('next-sum').textContent = sumIndex < sums.length - 1 ? t('nextSum') : t('finish');
    });
    return button;
  }));
}
$('next-sum').addEventListener('click', () => {
  if (sumIndex < sums.length - 1) { sumIndex += 1; renderSum(); } else show('done');
});

for (const id of ['camera', 'gallery']) $(id).addEventListener('change', ({ target }) => { usePhoto(target.files[0]); target.value = ''; });
for (const type of ['dragover', 'dragleave', 'drop']) {
  $('drop').addEventListener(type, (event) => {
    event.preventDefault();
    $('drop').classList.toggle('over', type === 'dragover');
    if (type === 'drop') usePhoto(event.dataTransfer.files[0]);
  });
}
$('sample').addEventListener('click', () => {
  reader += 1;
  facts = { ...sample.facts };
  lesson = sample.lesson;
  $('photo').hidden = $('side-photo').hidden = true;
  begin();
});
$('facts').addEventListener('submit', async (event) => {
  event.preventDefault();
  const name = $('name').value.trim();
  // The Arabic name came from the photo, so drop it if the seller corrected the English one.
  facts = { ...facts, ar: name === facts.seen ? facts.ar : '', name, price: Number($('price').value), maker: $('maker').value.trim(), inside: $('inside').value.trim() };
  if (event.submitter === $('customer')) { if (facts.food === undefined) facts.food = true; return openLive(); }
  $('make').disabled = true;
  $('make').textContent = t('making');
  $('facts-problem').textContent = '';
  try {
    lesson = await getLesson(name, facts.ar);
    facts.food = lesson.food;
    begin();
  } catch { $('facts-problem').textContent = t('noLesson'); }
  $('make').disabled = false;
  $('make').textContent = t('make');
});
document.querySelectorAll('[data-next]').forEach((button) => button.addEventListener('click', () => {
  show(steps[steps.indexOf(step) + 1]);
  if (step === 'tourist') { questionIndex = 0; $('reply').value = ''; ask(); }
}));
$('back').addEventListener('click', () => {
  const sampled = lesson === sample.lesson && step === 'way';
  show(step === 'live' ? (lesson ? 'done' : 'photo') : sampled ? 'photo' : steps[steps.indexOf(step) - 1]);
  if (step === 'way') renderWay();
  if (step === 'tourist') ask();
  if (step === 'change') renderSum();
});
$('restart').addEventListener('click', () => {
  lesson = null;
  facts = {};
  $('side-photo').hidden = true;
  $('side-name').textContent = '';
  show('photo');
});
$('language').addEventListener('click', () => {
  lang = 1 - lang;
  try { localStorage.setItem('lux-liwa-lang', String(lang)); } catch { /* Not saved in private mode. */ }
  render();
});
render();
