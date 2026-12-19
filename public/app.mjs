import { lessons, ROUND, scoreAnswer } from './lessons.mjs';

const strings = {
  headline: ['Practice for Liwa.', 'تدرّب من أجل ليوا.'],
  intro: ['Practice what to say and how to count change before visitors arrive.', 'تدرّب على ما تقوله للزوار وعلى حساب الباقي قبل وصولهم.'],
  choose: ['Lessons', 'الدروس'],
  listen: ['Listen', 'استمع'],
  'say-label': ['Say it out loud', 'قلها بالإنجليزية'],
  hear: ['Hear it', 'استمع للعبارة'],
  again: ['Practice again', 'تدرّب مرة أخرى'],
  reset: ['Start over', 'ابدأ من جديد'],
  footer: ['Lux Liwa · A Tatweer Edition 2 prototype', 'لوكس ليوا · نموذج أولي لهاكاثون تطوير']
};
const text = {
  check: ['Check answer', 'تحقق من الإجابة'],
  next: ['Next question', 'السؤال التالي'],
  finish: ['Finish lesson', 'أنهِ الدرس'],
  nextLesson: ['Next lesson: ', 'الدرس التالي: '],
  correct: ['Correct.', 'إجابة صحيحة.'],
  retry: ['Not yet.', 'ليس بعد.'],
  audioError: ['Audio is not available on this device.', 'الصوت غير متاح على هذا الجهاز.']
};

const element = (id) => document.getElementById(id);
const number = (value) => language ? value.toLocaleString('ar-u-nu-arab') : String(value);

const KEY = 'lux-liwa';
const blank = () => Object.fromEntries(lessons.map(({ id }) => [id, { done: 0, first: 0 }]));

// Storage can be blocked or edited, so anything unexpected falls back to a fresh start.
function load() {
  const progress = blank();
  try {
    const saved = JSON.parse(localStorage.getItem(KEY)) ?? {};
    for (const { id } of lessons) {
      const { done, first } = saved.progress?.[id] ?? {};
      if (Number.isInteger(done) && done >= 0 && done <= ROUND && Number.isInteger(first) && first >= 0 && first <= done) {
        progress[id] = { done, first };
      }
    }
    return { progress, language: saved.language === 1 ? 1 : 0 };
  } catch {
    return { progress, language: 0 };
  }
}

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify({ progress, language }));
  } catch { /* The lesson still works without saved progress. */ }
}

let { progress, language } = load();
let rounds = Object.fromEntries(lessons.map((item) => [item.id, item.round()]));
let lesson = lessons.find(({ id }) => progress[id].done < ROUND) ?? lessons[0];
let question, selected, result, missed;

function loadQuestion() {
  window.speechSynthesis?.cancel();
  question = rounds[lesson.id][progress[lesson.id].done] ?? null;
  selected = null;
  result = null;
  missed = false;
}

function open(item) {
  lesson = item;
  loadQuestion();
  render();
  element('lesson-title').focus();
}

function restart(item) {
  progress[item.id] = { done: 0, first: 0 };
  rounds[item.id] = item.round(true);
  save();
  open(item);
}

const nextLesson = () => lessons.find(({ id }) => progress[id].done < ROUND);

function renderLessons() {
  element('lessons').replaceChildren(...lessons.map((item) => {
    const button = document.createElement('button');
    button.type = 'button';
    const title = document.createElement('span');
    title.textContent = item.title[language];
    const count = document.createElement('span');
    count.textContent = language
      ? `${number(progress[item.id].done)} من ${number(ROUND)}`
      : `${progress[item.id].done} of ${ROUND}`;
    button.append(title, count);
    button.setAttribute('aria-current', item === lesson ? 'true' : 'false');
    button.addEventListener('click', () => open(item));
    return button;
  }));
  element('reset').hidden = lessons.every(({ id }) => progress[id].done === 0);
}

function renderResult() {
  const feedback = element('feedback');
  element('exercise').dataset.result = result === null ? '' : result ? 'correct' : 'retry';
  feedback.textContent = result === null ? '' : result
    ? `${text.correct[language]} ${question.explanation[language]}`
    : `${text.retry[language]} ${question.why[selected][language]}`;
  element('say').hidden = !result;
  if (result) {
    element('phrase').textContent = question.say[0];
    element('meaning').textContent = language ? question.say[1] : '';
  }
  element('options').disabled = result === true;

  const upcoming = nextLesson();
  const submit = element('submit');
  submit.disabled = question !== null && selected === null;
  submit.textContent = question === null
    ? upcoming ? text.nextLesson[language] + upcoming.title[language] : strings.again[language]
    : !result ? text.check[language]
      : progress[lesson.id].done < ROUND ? text.next[language] : text.finish[language];
  element('again').hidden = question !== null || !upcoming;
}

function render() {
  document.documentElement.lang = language ? 'ar' : 'en';
  document.documentElement.dir = language ? 'rtl' : 'ltr';
  const toggle = element('language');
  toggle.textContent = language ? 'English' : 'العربية';
  toggle.lang = language ? 'en' : 'ar';
  for (const [id, labels] of Object.entries(strings)) element(id).textContent = labels[language];

  const { done, first } = progress[lesson.id];
  element('lesson-title').textContent = lesson.title[language];
  element('situation').textContent = question ? question.situation[language] : language
    ? `أنهيت الدرس. أجبت عن ${number(first)} من ${number(done)} من المحاولة الأولى.`
    : `Lesson finished. You got ${first} of ${done} right on the first try.`;
  element('options').hidden = question === null;
  element('listen').hidden = question === null || !('speechSynthesis' in window);
  element('hear').hidden = !('speechSynthesis' in window);
  element('prompt').textContent = question?.prompt[language] ?? '';
  element('answers').replaceChildren(...(question?.options ?? []).map((option, index) => {
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'answer';
    input.checked = selected === index;
    input.addEventListener('change', () => {
      selected = index;
      result = null;
      renderResult();
    });
    label.append(input, option[language]);
    return label;
  }));
  renderLessons();
  renderResult();
}

function speak(words, lang) {
  const speech = new SpeechSynthesisUtterance(words);
  speech.lang = lang;
  speech.rate = 0.9;
  speech.onerror = ({ error }) => {
    if (error !== 'canceled' && error !== 'interrupted') element('feedback').textContent = text.audioError[language];
  };
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(speech);
}

element('exercise').addEventListener('submit', (event) => {
  event.preventDefault();
  if (question === null) {
    const upcoming = nextLesson();
    return upcoming ? open(upcoming) : restart(lesson);
  }
  if (result) return open(lesson);
  if (selected === null) return;
  result = scoreAnswer(question, selected);
  if (result) {
    progress[lesson.id].done += 1;
    if (!missed) progress[lesson.id].first += 1;
    save();
  } else {
    missed = true;
  }
  renderLessons();
  renderResult();
});

element('again').addEventListener('click', () => restart(lesson));
element('reset').addEventListener('click', () => {
  progress = blank();
  rounds = Object.fromEntries(lessons.map((item) => [item.id, item.round()]));
  save();
  open(lessons[0]);
});
element('language').addEventListener('click', () => {
  window.speechSynthesis?.cancel();
  language = 1 - language;
  save();
  render();
});
element('listen').addEventListener('click', () =>
  speak(`${question.situation[language]} ${question.prompt[language]}`, language ? 'ar-AE' : 'en-US'));
element('hear').addEventListener('click', () => speak(question.say[0], 'en-US'));

loadQuestion();
render();
