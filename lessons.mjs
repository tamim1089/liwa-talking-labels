export const lessons = [
  {
    id: 'guide', number: '01', title: ['Guide a visitor', 'أرشد زائراً'],
    situation: ['A visitor asks how to explore Liwa responsibly.', 'يسأل زائر كيف يستكشف ليوا بمسؤولية.'],
    prompt: ['Which direction should you give?', 'ما التوجيه المناسب للزائر؟'],
    options: [
      ['Drive wherever you see tire tracks.', 'قد سيارتك أينما رأيت آثار إطارات.'],
      ['Use marked routes and check local guidance before setting out.', 'استخدم المسارات المحددة وتحقق من الإرشادات المحلية قبل الانطلاق.'],
      ['Tell them the dunes are always safe.', 'أخبره بأن الكثبان آمنة دائماً.']
    ],
    correct: 1,
    explanation: ['Give a clear action and avoid guaranteeing safety. You can say: “Please stick to marked routes and check local guidance before you leave.”', 'قدّم توجيهاً واضحاً وتجنب ضمان السلامة. قل: «يرجى الالتزام بالمسارات المحددة والتحقق من الإرشادات المحلية قبل الانطلاق».']
  },
  {
    id: 'host', number: '02', title: ['Welcome a guest', 'رحّب بضيف'],
    situation: ['A festival visitor stops at your stall and looks unsure where to start.', 'يتوقف زائر عند منصتك ويبدو متردداً.'],
    prompt: ['What would you say first?', 'ماذا تقول أولاً؟'],
    options: [
      ['Welcome! Would you like to look around or hear about what we make?', 'أهلاً وسهلاً! هل تود التجول أم التعرف على ما نصنعه؟'],
      ['You have to buy something before I can help.', 'عليك شراء شيء قبل أن أتمكن من مساعدتك.'],
      ['Everyone already knows what this is.', 'الجميع يعرف ما هذا بالفعل.']
    ],
    correct: 0,
    explanation: ['A welcome followed by a choice gives the visitor an easy way to start the conversation.', 'الترحيب ثم إعطاء خيار يسهّل على الزائر بدء الحديث.']
  },
  {
    id: 'stall', number: '03', title: ['Run a stall', 'أدر منصّة بيع'],
    situation: ['A customer buys two items at AED 12 each and hands you AED 50.', 'اشترى عميل قطعتين بسعر ١٢ درهماً للقطعة ودفع ٥٠ درهماً.'],
    prompt: ['How much change do you give?', 'كم تعيد له من الباقي؟'],
    options: [['AED 24', '٢٤ درهماً'], ['AED 38', '٣٨ درهماً'], ['AED 26', '٢٦ درهماً']],
    correct: 2,
    explanation: ['Two items cost AED 24. Subtract that from AED 50 and hand back AED 26.', 'ثمن القطعتين ٢٤ درهماً. اطرح هذا المبلغ من ٥٠ درهماً وأعد ٢٦ درهماً.']
  }
];

export function scoreAnswer(lesson, selected) {
  if (!Number.isInteger(selected) || selected < 0 || selected >= lesson.options.length) {
    throw new RangeError('Select an answer from the current exercise.');
  }
  return selected === lesson.correct;
}
