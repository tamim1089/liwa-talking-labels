import { lessons, scoreAnswer } from './lessons.mjs';

const strings = {
  context: ['Tatweer · Community track', 'تطوير · مسار المجتمع'],
  headline: ['Practice for Liwa.', 'تدرّب من أجل ليوا.'],
  intro: ['Try the English, hospitality, and stall skills you can use when visitors arrive.', 'تدرّب على الإنجليزية والضيافة ومهارات البيع التي ستحتاجها عند قدوم الزوار.'],
  choose: ['Practice lessons', 'تمارين عملية'],
  'scenario-label': ['Practice scenario', 'موقف تدريبي'],
  listen: ['Listen', 'استمع'],
  submit: ['Check answer', 'تحقق من الإجابة'],
  footer: ['Lux Liwa · A Tatweer Edition 2 prototype', 'لوكس ليوا · نموذج أولي لهاكاثون تطوير'],
  correct: ['Correct.', 'إجابة صحيحة.'],
  retry: ['Try again.', 'أعد المحاولة.'],
  audioError: ['Audio unavailable. You can read the scenario above.', 'الصوت غير متاح. يمكنك قراءة الموقف أعلاه.']
};

const element = (id) => document.getElementById(id);
const completed = new Set();
let language = 0;
let lesson = lessons[0];
let selected = null;
let result = null;

function renderFeedback() {
  const feedback = element('feedback');
  feedback.textContent = result === null ? '' : result
    ? `${strings.correct[language]} ${lesson.explanation[language]}`
    : strings.retry[language];
  feedback.dataset.result = result === null ? '' : result ? 'correct' : 'retry';
}

function updateProgress() {
  element('progress').textContent = language
    ? `أكملت ${completed.size} من ${lessons.length} تمارين`
    : `${completed.size} of ${lessons.length} lessons completed`;
}

function render() {
  document.documentElement.lang = language ? 'ar' : 'en';
  document.documentElement.dir = language ? 'rtl' : 'ltr';
  const toggle = element('language');
  toggle.textContent = language ? 'English' : 'العربية';
  toggle.lang = language ? 'en' : 'ar';
  element('listen').hidden = !('speechSynthesis' in window);
  for (const [id, labels] of Object.entries(strings)) {
    if (element(id)) element(id).textContent = labels[language];
  }
  element('lesson-title').textContent = lesson.title[language];
  element('situation').textContent = lesson.situation[language];
  element('prompt').textContent = lesson.prompt[language];
  element('lessons').replaceChildren(...lessons.map((item) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = `${item.number} · ${item.title[language]}`;
    button.setAttribute('aria-current', item === lesson ? 'true' : 'false');
    button.addEventListener('click', () => {
      window.speechSynthesis?.cancel();
      lesson = item;
      selected = null;
      result = null;
      render();
      element('lesson-title').focus();
    });
    return button;
  }));
  element('answers').replaceChildren(...lesson.options.map((option, index) => {
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'answer';
    input.checked = selected === index;
    input.addEventListener('change', () => {
      selected = index;
      result = null;
      element('submit').disabled = false;
      renderFeedback();
    });
    label.append(input, option[language]);
    return label;
  }));
  element('submit').disabled = selected === null;
  renderFeedback();
  updateProgress();
}

element('exercise').addEventListener('submit', (event) => {
  event.preventDefault();
  if (selected === null) return;
  result = scoreAnswer(lesson, selected);
  if (result) completed.add(lesson.id);
  renderFeedback();
  updateProgress();
});

element('language').addEventListener('click', () => {
  window.speechSynthesis?.cancel();
  language = 1 - language;
  render();
});

element('listen').addEventListener('click', () => {
  const speech = new SpeechSynthesisUtterance(`${lesson.situation[language]} ${lesson.prompt[language]}`);
  speech.lang = language ? 'ar-AE' : 'en-US';
  speech.onerror = ({ error }) => {
    if (error !== 'canceled' && error !== 'interrupted') {
      element('feedback').textContent = strings.audioError[language];
    }
  };
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(speech);
});

render();
