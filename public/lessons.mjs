export const ROUND = 5;

// Every pair is [English, Arabic]. `why` explains each wrong option; the correct one is null.
const guide = [
  {
    situation: ['A visitor asks how to explore Liwa responsibly.', 'يسأل زائر كيف يستكشف ليوا بمسؤولية.'],
    prompt: ['Which direction should you give?', 'ما التوجيه المناسب للزائر؟'],
    options: [
      ['Drive wherever you see tire tracks.', 'قد سيارتك أينما رأيت آثار إطارات.'],
      ['Use marked routes and check local guidance before setting out.', 'استخدم المسارات المحددة وتحقق من الإرشادات المحلية قبل الانطلاق.'],
      ['The dunes are always safe.', 'الكثبان آمنة دائماً.']
    ],
    correct: 1,
    why: [
      ['Tracks show where someone drove. They do not show that the route is safe.', 'الآثار تدل على مرور سيارة، ولا تدل على أن الطريق آمن.'],
      null,
      ['Nobody can promise that. Soft sand and heat are real risks.', 'لا أحد يضمن ذلك. الرمال الناعمة والحرارة خطر حقيقي.']
    ],
    explanation: ['You gave a clear action and did not promise safety.', 'قدّمت توجيهاً واضحاً من دون أن تضمن السلامة.'],
    say: ['Please stick to marked routes and check local guidance before you leave.', 'يرجى الالتزام بالمسارات المحددة والتحقق من الإرشادات المحلية قبل الانطلاق.']
  },
  {
    situation: ['It is noon in July. A visitor wants to walk the dunes for two hours and has no water.', 'الوقت ظهراً في شهر يوليو. يريد زائر أن يمشي ساعتين على الكثبان وليس معه ماء.'],
    prompt: ['What do you say?', 'ماذا تقول له؟'],
    options: [
      ['It is too hot now. Go near sunset and carry water.', 'الجو حار جداً الآن. اذهب قرب الغروب واحمل معك ماء.'],
      ['Two hours is short, so you will be fine.', 'ساعتان مدة قصيرة، ستكون بخير.'],
      ['Walk fast so you finish sooner.', 'امشِ بسرعة لتنتهي مبكراً.']
    ],
    correct: 0,
    why: [
      null,
      ['In that heat, a person without water can become ill in less than two hours.', 'في هذا الحر قد يمرض من لا يحمل ماء قبل مرور ساعتين.'],
      ['Walking fast makes the body hotter.', 'المشي السريع يرفع حرارة الجسم.']
    ],
    explanation: ['You named the risk and offered a better time.', 'ذكرت الخطر واقترحت وقتاً أنسب.'],
    say: ['It is too hot right now. Please go near sunset and take water with you.', 'الجو حار جداً الآن. يرجى الذهاب قرب الغروب وأخذ الماء معك.']
  },
  {
    situation: ['A visitor asks the way to a fort, and you are not sure where it is.', 'يسألك زائر عن الطريق إلى أحد الحصون، ولست متأكداً من مكانه.'],
    prompt: ['What do you do?', 'ماذا تفعل؟'],
    options: [
      ['Point to the road that feels right.', 'أشير إلى الطريق الذي أظنه صحيحاً.'],
      ['Say there is no fort here.', 'أقول إنه لا يوجد حصن هنا.'],
      ['Say you are not sure, then check a map together.', 'أقول إنني لست متأكداً، ثم نراجع الخريطة معاً.']
    ],
    correct: 2,
    why: [
      ['A wrong guess can send them far into the desert.', 'التخمين الخاطئ قد يرسله بعيداً في الصحراء.'],
      ['You do not know that, and the visitor may miss the place.', 'أنت لا تعرف ذلك، وقد تفوت الزائر فرصة زيارة المكان.'],
      null
    ],
    explanation: ['Saying you are not sure keeps the visitor safe, and checking the map still helps them.', 'قولك إنك لست متأكداً يحمي الزائر، ومراجعة الخريطة تساعده على الوصول.'],
    say: ['I am not sure. Let me check the map with you.', 'لست متأكداً. دعني أراجع الخريطة معك.']
  },
  {
    situation: ['A visitor wants to photograph a family sitting near their tent.', 'يريد زائر أن يصوّر عائلة تجلس قرب خيمتها.'],
    prompt: ['What do you tell the visitor?', 'ماذا تقول للزائر؟'],
    options: [
      ['Take it quickly before they notice.', 'صوّر بسرعة قبل أن ينتبهوا.'],
      ['Ask the family first.', 'استأذن العائلة أولاً.'],
      ['Photos are banned everywhere in Liwa.', 'التصوير ممنوع في كل ليوا.']
    ],
    correct: 1,
    why: [
      ['The family has not agreed, and it can upset them.', 'العائلة لم توافق، وقد يزعجها ذلك.'],
      null,
      ['That is too broad. The visitor needs to ask the people in the picture.', 'هذا تعميم. المطلوب أن يستأذن الزائر من سيظهر في الصورة.']
    ],
    explanation: ['The family gets to choose, and the visitor knows what to do.', 'القرار للعائلة، والزائر يعرف ما عليه فعله.'],
    say: ['Please ask them first. Some people prefer not to be in photos.', 'يرجى استئذانهم أولاً. بعض الناس لا يحبون الظهور في الصور.']
  },
  {
    situation: ['A visitor calls you. Their car is stuck in soft sand, far from the road.', 'يتصل بك زائر علقت سيارته في رمال ناعمة بعيداً عن الطريق.'],
    prompt: ['What do you say first?', 'ماذا تقول أولاً؟'],
    options: [
      ['Stay with your car and send me your location.', 'ابقَ عند سيارتك وأرسل لي موقعك.'],
      ['Walk until you find the road.', 'امشِ حتى تجد الطريق.'],
      ['Press the accelerator harder.', 'اضغط على دواسة الوقود بقوة.']
    ],
    correct: 0,
    why: [
      null,
      ['Walking in the heat is dangerous, and a car is easier to find than a person.', 'المشي في الحر خطر، والعثور على سيارة أسهل من العثور على شخص.'],
      ['Spinning the wheels digs the car in deeper.', 'دوران العجلات يغرز السيارة أكثر.']
    ],
    explanation: ['Rescuers can find a car with a known location much faster.', 'يصل المنقذون أسرع إلى سيارة موقعها معروف.'],
    say: ['Stay with your car and send me your location. I will call for help.', 'ابقَ عند سيارتك وأرسل لي موقعك. سأطلب المساعدة.']
  }
];

const host = [
  {
    situation: ['A festival visitor stops at your stall and looks unsure where to start.', 'يتوقف زائر عند منصتك ويبدو متردداً.'],
    prompt: ['What would you say first?', 'ماذا تقول أولاً؟'],
    options: [
      ['Welcome! Would you like to look around or hear about what we make?', 'أهلاً وسهلاً! هل تود التجول أم التعرف على ما نصنعه؟'],
      ['You have to buy something before I can help.', 'عليك شراء شيء قبل أن أتمكن من مساعدتك.'],
      ['Everyone already knows what this is.', 'الجميع يعرف ما هذا بالفعل.']
    ],
    correct: 0,
    why: [
      null,
      ['This asks for money before the guest has seen anything.', 'هذا يطلب المال قبل أن يرى الضيف أي شيء.'],
      ['The guest looks unsure, so this can embarrass them.', 'الضيف متردد، وقد يحرجه هذا الكلام.']
    ],
    explanation: ['A welcome and a choice make it easy for the guest to answer.', 'الترحيب ثم إعطاء خيار يسهّل على الضيف الرد.'],
    say: ['Welcome! Would you like to look around or hear about what we make?', 'أهلاً وسهلاً! هل تود التجول أم التعرف على ما نصنعه؟']
  },
  {
    situation: ['A guest wants to taste your dates and says they have a nut allergy.', 'يريد ضيف أن يتذوق التمر لديك ويقول إن لديه حساسية من المكسرات.'],
    prompt: ['What do you do?', 'ماذا تفعل؟'],
    options: [
      ['Say dates are fruit, so they are fine.', 'أقول إن التمر فاكهة ولا مشكلة فيه.'],
      ['Check the ingredients before they taste anything.', 'أتحقق من المكونات قبل أن يتذوق أي شيء.'],
      ['Offer a very small piece.', 'أقدم له قطعة صغيرة جداً.']
    ],
    correct: 1,
    why: [
      ['Some dates are stuffed with nuts or packed near them.', 'بعض التمر محشو بالمكسرات أو معبأ بالقرب منها.'],
      null,
      ['A small piece can still cause a serious reaction.', 'قد تسبب القطعة الصغيرة رد فعل خطيراً.']
    ],
    explanation: ['The guest can decide once they know what is inside.', 'يستطيع الضيف أن يقرر بعد أن يعرف المكونات.'],
    say: ['Let me check the ingredients before you taste anything.', 'دعني أتحقق من المكونات قبل أن تتذوق أي شيء.']
  },
  {
    situation: ['A guest speaks little English and does not understand your price.', 'ضيف لا يتحدث الإنجليزية جيداً ولم يفهم السعر.'],
    prompt: ['What helps most?', 'ما الذي يساعده أكثر؟'],
    options: [
      ['Say it again, louder.', 'أكرر السعر بصوت أعلى.'],
      ['Serve the next person.', 'أنتقل إلى الزبون التالي.'],
      ['Say it slowly and show the number on your phone.', 'أقوله ببطء وأعرض الرقم على هاتفي.']
    ],
    correct: 2,
    why: [
      ['The guest can hear you. They need to see the number.', 'الضيف يسمعك، لكنه يحتاج إلى رؤية الرقم.'],
      ['The guest was ready to buy and now feels ignored.', 'كان الضيف مستعداً للشراء، وسيشعر الآن بالتجاهل.'],
      null
    ],
    explanation: ['A written number is clear in any language.', 'الرقم المكتوب واضح بأي لغة.'],
    say: ['It is twenty dirhams. Let me show you the number.', 'السعر عشرون درهماً. دعني أريك الرقم.']
  },
  {
    situation: ['A visitor has had enough Arabic coffee, but the host keeps filling the cup.', 'اكتفى زائر من القهوة العربية، لكن المضيف يواصل ملء الفنجان.'],
    prompt: ['What do you tell the visitor?', 'ماذا تقول للزائر؟'],
    options: [
      ['Shake the cup gently when you hand it back.', 'هز الفنجان برفق عند إعادته.'],
      ['You must drink every cup.', 'عليك أن تشرب كل فنجان.'],
      ['Leave the cup and walk away.', 'اترك الفنجان وانصرف.']
    ],
    correct: 0,
    why: [
      null,
      ['Guests can stop when they have had enough.', 'يستطيع الضيف أن يتوقف متى اكتفى.'],
      ['The host will not know why the guest left.', 'لن يعرف المضيف سبب انصراف الضيف.']
    ],
    explanation: ['Shaking the cup tells the host “no more, thank you”.', 'هز الفنجان يعني للمضيف: «اكتفيت، شكراً».'],
    say: ['When you have had enough, gently shake the cup.', 'عندما تكتفي، هز الفنجان برفق.']
  },
  {
    situation: ['A guest says the price of a hand-woven basket is high.', 'يقول ضيف إن سعر سلة منسوجة يدوياً مرتفع.'],
    prompt: ['What do you say?', 'ماذا تقول؟'],
    options: [
      ['Then buy one somewhere else.', 'اشترِ من مكان آخر إذن.'],
      ['It is made by hand. Would you like to see how?', 'إنها مصنوعة يدوياً. هل تود أن ترى كيف تُصنع؟'],
      ['You do not know prices here.', 'أنت لا تعرف الأسعار هنا.']
    ],
    correct: 1,
    why: [
      ['This ends the conversation and the sale.', 'هذا ينهي الحديث ويضيّع البيع.'],
      null,
      ['This blames the guest for asking.', 'هذا يلوم الضيف على سؤاله.']
    ],
    explanation: ['The guest can see the work behind the price.', 'يرى الضيف العمل الذي يفسر السعر.'],
    say: ['It is made by hand from palm leaves. Would you like to see how?', 'إنها مصنوعة يدوياً من خوص النخيل. هل تود أن ترى كيف؟']
  }
];

const arabicDigits = new Intl.NumberFormat('ar-u-nu-arab', { useGrouping: false });

// Arabic changes the noun with the number: ٥ دراهم, ١٢ درهماً, ١٠٠ درهم.
export function dirhams(amount) {
  const rest = amount % 100;
  const noun = rest >= 3 && rest <= 10 ? 'دراهم' : rest >= 11 ? 'درهماً' : 'درهم';
  return [`AED ${amount}`, `${arabicDigits.format(amount)} ${noun}`];
}

export function stallQuestion(quantity, price, paid, order = [0, 1, 2]) {
  const total = quantity * price;
  const change = paid - total;
  const [p, t, c, n] = [price, total, change, paid].map(dirhams);
  const items = [['two', 'three', 'four'][quantity - 2], quantity === 2 ? 'قطعتين' : `${arabicDigits.format(quantity)} قطع`];
  const choices = [
    { option: t, why: [`${t[0]} is what the items cost. Now take it away from ${n[0]}.`, `${t[1]} هو ثمن المشتريات. اطرحه الآن من ${n[1]}.`] },
    { option: dirhams(paid - price), why: [`That charges for one item. The customer bought ${items[0]}.`, `هذا حساب قطعة واحدة. العميل اشترى ${items[1]}.`] },
    { option: c, why: null }
  ];
  const shown = order.map((index) => choices[index]);
  return {
    situation: [`A customer buys ${items[0]} items at ${p[0]} each and hands you ${n[0]}.`, `اشترى عميل ${items[1]} بسعر ${p[1]} للقطعة ودفع ${n[1]}.`],
    prompt: ['How much change do you give?', 'كم تعيد له من الباقي؟'],
    options: shown.map(({ option }) => option),
    correct: order.indexOf(2),
    why: shown.map(({ why }) => why),
    explanation: [`The items cost ${t[0]}. Take that from ${n[0]} and ${c[0]} is left.`, `ثمن المشتريات ${t[1]}. اطرحه من ${n[1]} فيبقى ${c[1]}.`],
    say: [`That is ${total} dirhams, please. Here is ${change} dirhams change.`, `المجموع ${t[1]} من فضلك. تفضل الباقي ${c[1]}.`]
  };
}

const orders = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];

// Sums get harder through the round: two items first, four at the end.
function randomStall(step, random) {
  const pick = (low, high) => low + Math.floor(random() * (high - low + 1));
  for (;;) {
    const quantity = step < 2 ? 2 : step < 4 ? 3 : 4;
    const price = pick(5, step < 2 ? 20 : 35);
    const total = quantity * price;
    const paid = [20, 50, 100, 200].find((note) => note - total >= 3);
    const amounts = [total, paid - price, paid - total];
    if (new Set(amounts).size === 3 && amounts.every((amount) => ![1, 2].includes(amount % 100))) {
      return stallQuestion(quantity, price, paid, orders[pick(0, 5)]);
    }
  }
}

export function stallRound(again = false, random = Math.random) {
  return Array.from({ length: ROUND }, (_, step) =>
    step === 0 && !again ? stallQuestion(2, 12, 50) : randomStall(step, random));
}

export const lessons = [
  { id: 'guide', title: ['Guide a visitor', 'أرشد زائراً'], round: () => guide },
  { id: 'host', title: ['Welcome a guest', 'رحّب بضيف'], round: () => host },
  { id: 'stall', title: ['Run a stall', 'أدر منصّة بيع'], round: stallRound }
];

export function scoreAnswer(question, selected) {
  if (!Number.isInteger(selected) || selected < 0 || selected >= question.options.length) {
    throw new RangeError('Select an answer from the current exercise.');
  }
  return selected === question.correct;
}

// Change sums for a seller's own price, paid with AED notes (600 is a 500 and a 100).
export function priceRound(price) {
  return [2, 3, 4].flatMap((quantity, index) => {
    const total = quantity * price;
    const paid = [20, 50, 100, 200, 500, 600, 1000].find((note) =>
      note - total >= 3 && new Set([total, note - price, note - total]).size === 3);
    return paid ? [stallQuestion(quantity, price, paid, orders[(price + index * 2) % 6])] : [];
  });
}

// What to hand back for a real sale, using the fewest AED notes and coins.
export function giveBack(total, paid) {
  let left = paid - total;
  const notes = [];
  for (const note of [500, 200, 100, 50, 20, 10, 5, 1]) {
    while (left >= note) { notes.push(note); left -= note; }
  }
  return { change: paid - total, notes };
}
