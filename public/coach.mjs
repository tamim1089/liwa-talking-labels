import { dirhams, priceRound, scoreAnswer } from './lessons.mjs';

const text = {
  photoTitle: ['What are you selling?', 'ماذا تبيع؟'],
  take: ['Take a photo', 'التقط صورة'],
  drop: ['Drop a photo here, or click to choose one', 'اسحب صورة إلى هنا أو انقر لاختيار صورة'],
  gallery: ['Choose from your photos', 'اختر من صورك'],
  sample: ['No photo? Try sample dates', 'ليس لديك صورة؟ جرّب مثال التمر'],
  checkTitle: ['Is this right?', 'هل هذا صحيح؟'],
  name: ['Product name', 'اسم المنتج'],
  price: ['Price in AED', 'السعر بالدرهم'],
  maker: ['Who made it? (optional)', 'من صنعه؟ اكتب بالإنجليزية (اختياري)'],
  inside: ['What is in it? (optional)', 'ما مكوناته؟ اكتب بالإنجليزية (اختياري)'],
  make: ['Make my lesson', 'جهّز درسي'],
  making: ['Making your lesson…', 'نجهّز درسك…'],
  reading: ['Looking at your photo…', 'ننظر إلى صورتك…'],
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
const steps = ['photo', 'check', 'words', 'pitch', 'tourist', 'change', 'done'];
const $ = (id) => document.getElementById(id);

// A written example, so the app still works when the AI is down.
const sample = {
  facts: { name: 'Dates', ar: 'تمر', price: 25, maker: '', inside: '', food: true },
  lesson: {
    words: [['sweet', 'حلو'], ['soft', 'طري'], ['a box', 'علبة'], ['a taste', 'تذوّق'], ['a gift', 'هدية']].map(([en, ar]) => ({ en, ar })),
    is: { en: 'These are dates.', ar: 'هذا تمر.' },
    ask: { en: 'Are they for you, or for a gift?', ar: 'هل هو لك أم هدية؟' },
    question: { en: 'Can I taste one before I buy?', ar: 'هل يمكنني أن أتذوق حبة قبل الشراء؟' }
  }
};

let lang = 0;
try { lang = localStorage.getItem('lux-liwa-lang') === '1' ? 1 : 0; } catch { /* Private mode: start in English. */ }
let step = 'photo', facts = {}, lesson = null, sums = [], sumIndex = 0, questionIndex = 0, reader = 0;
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
function speak(words) {
  const speech = new SpeechSynthesisUtterance(words);
  speech.lang = 'en-US';
  speech.rate = 0.85;
  speechSynthesis.cancel();
  speechSynthesis.speak(speech);
}
function hear(words) {
  const button = make('button', 'hear', t('hear'));
  button.type = 'button';
  button.hidden = !('speechSynthesis' in window);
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
  $('back').hidden = name === 'photo';
  window.speechSynthesis?.cancel();
  scrollTo(0, 0);
  document.querySelector(`[data-screen=${name}] h1`).focus({ preventScroll: true });
}

// The code writes the price and the maker from what the seller typed. The AI never does.
function pitchLines() {
  const [, price] = dirhams(facts.price);
  return [
    { en: 'Hello, welcome! Please have a look.', ar: 'مرحباً، أهلاً بك! تفضل بإلقاء نظرة.' },
    lesson.ask,
    { en: `${lesson.is.en} ${facts.maker ? `Made by ${facts.maker}. ` : ''}The price is AED ${facts.price}.`,
      ar: `${lesson.is.ar} ${facts.maker ? `صنع: ${facts.maker}. ` : ''}السعر ${price}.` }
  ];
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
  const title = make('h2', '', `${facts.name}, AED ${facts.price}`);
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
  if (step === 'tourist') ask();
  if (step === 'change') renderSum();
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
  $('side-name').textContent = facts.name;
  renderLesson();
  show('words');
  $('words').scrollTo?.(0, 0);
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
  $('chat').append(make('p', 'me', reply));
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

const Recognition = window.SpeechRecognition ?? window.webkitSpeechRecognition;
if (Recognition) {
  $('mic').hidden = false;
  let listening = null;
  $('mic').addEventListener('click', () => {
    if (listening) return listening.stop();
    speechSynthesis?.cancel();
    listening = new Recognition();
    listening.lang = 'en-US';
    listening.interimResults = true;
    listening.onresult = ({ results }) => {
      $('reply').value = [...results].map((part) => part[0].transcript).join('');
      $('send').disabled = !$('reply').value.trim();
    };
    listening.onend = () => { listening = null; $('mic').setAttribute('aria-pressed', 'false'); };
    listening.start();
    $('mic').setAttribute('aria-pressed', 'true');
  });
}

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
  const sampled = lesson === sample.lesson && step === 'words';
  show(sampled ? 'photo' : steps[steps.indexOf(step) - 1]);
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
