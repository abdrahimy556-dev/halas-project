
const stages = [
  {
    theme: "intro",
    number: "المرحلة الأولى · البداية",
    title: "مرحباً بك في أعماق الأرض",
    description: "تبدأ رحلتنا من بوابة غامضة تقودنا إلى عالم الصخور والأنفاق. سنتعرف على المواد التي تكوّن القشرة الأرضية، وكيف تتشكل الصخور، ولماذا تُعد الأنفاق من الإنجازات المهمة في الهندسة.",
    symbol: "🌎",
    emoji: "🌎",
    label: "بوابة الاستكشاف",
    caption: "استعد لاكتشاف أسرار الأرض",
    hint: "اضغط على زر الدخول لبدء الرحلة",
    cards: [
      ["01", "الصخور", "مواد طبيعية صلبة تتكون من معدن واحد أو عدة معادن."],
      ["02", "الأنفاق", "ممرات تُنشأ تحت سطح الأرض أو داخل الجبال."],
      ["03", "الاستكشاف", "اكتشف كيف تتفاعل الطبيعة مع الزمن."]
    ],
    facts: [
      ["🧭", "رحلة علمية", "معلومات مبسطة ومنظمة"],
      ["✨", "تجربة تفاعلية", "اكتشف مرحلة بعد أخرى"]
    ]
  },
  {
    theme: "igneous",
    number: "المرحلة الثانية · الصخور النارية",
    title: "عالم الصخور النارية",
    description: "تتكون الصخور النارية عندما تبرد الصهارة المنصهرة وتتصلب. وإذا حدث التبريد داخل الأرض تتكون صخور نارية جوفية، أما إذا خرجت الحمم إلى سطح الأرض ثم بردت فتتكون صخور نارية سطحية.",
    symbol: "🌋",
    emoji: "🌋",
    label: "منطقة الحمم البركانية",
    caption: "من النار تبدأ حكاية الصخر",
    hint: "تخيل الصهارة وهي تبرد وتتصلب",
    cards: [
      ["01", "الصخور الجوفية", "تتكون عندما تبرد الصهارة ببطء داخل الأرض، مثل الجرانيت."],
      ["02", "الصخور السطحية", "تتكون عندما تبرد الحمم بسرعة على سطح الأرض، مثل البازلت."],
      ["03", "حجم البلورات", "يساعد معدل التبريد في تحديد حجم البلورات؛ فالتبريد البطيء يسمح بنمو بلورات أكبر."]
    ],
    facts: [
      ["🔥", "المادة الأصلية", "الصهارة أو الحمم البركانية"],
      ["🪨", "أمثلة", "الجرانيت والبازلت"]
    ]
  },
  {
    theme: "sedimentary",
    number: "المرحلة الثالثة · الصخور الرسوبية",
    title: "أسرار طبقات الزمن",
    description: "تتشكل الصخور الرسوبية غالباً من تراكم الرواسب الناتجة عن تفتيت صخور سابقة، أو من ترسب مواد ذائبة في الماء، أو من بقايا كائنات حية. ومع مرور الزمن تتراكم الطبقات وتتماسك بعمليات الضغط والتلاحم.",
    symbol: "🏜️",
    emoji: "🪨",
    label: "كهف الطبقات الرسوبية",
    caption: "كل طبقة تحمل قصة من الماضي",
    hint: "لاحظ الطبقات المختلفة في جدران النفق",
    cards: [
      ["01", "التجوية والتعرية", "تتفكك الصخور وتُنقل فتاتها بواسطة الماء أو الرياح أو الجليد."],
      ["02", "الترسيب", "تستقر الرواسب وتتراكم في طبقات، غالباً في الأنهار والبحيرات والبحار."],
      ["03", "التصخر", "تتحول الرواسب إلى صخر بفعل الضغط والتلاحم مع مرور الزمن."]
    ],
    facts: [
      ["🐚", "ميزة مهمة", "قد تحتوي على أحافير"],
      ["⛰️", "أمثلة", "الحجر الجيري والحجر الرملي"]
    ]
  },
  {
    theme: "metamorphic",
    number: "المرحلة الرابعة · الصخور المتحولة",
    title: "قوة الحرارة والضغط",
    description: "تتشكل الصخور المتحولة عندما تتعرض صخور موجودة مسبقاً لحرارة وضغط مرتفعين، أو لسوائل نشطة كيميائياً، فتتغير معادنها أو بنيتها. يحدث هذا التحول عادة دون انصهار الصخر بالكامل.",
    symbol: "💎",
    emoji: "💎",
    label: "غرفة التحول الصخري",
    caption: "الضغط والحرارة يصنعان عالماً جديداً",
    hint: "اكتشف كيف تتغير الصخور دون أن تنصهر بالكامل",
    cards: [
      ["01", "الحرارة", "تساعد على إعادة تبلور المعادن وتغيير تركيبها."],
      ["02", "الضغط", "قد يؤدي إلى ترتيب المعادن في اتجاهات أو طبقات مميزة."],
      ["03", "أمثلة", "الرخام ينتج من تحول الحجر الجيري، والنايس قد ينتج من تحول صخور مختلفة."]
    ],
    facts: [
      ["♨️", "عوامل التحول", "الحرارة والضغط والسوائل"],
      ["💎", "أمثلة", "الرخام والنايس والكوارتزيت"]
    ]
  },
  {
    theme: "tunnels",
    number: "المرحلة الخامسة · عالم الأنفاق",
    title: "إلى داخل عالم الأنفاق",
    description: "النفق ممر هندسي يمتد داخل الأرض أو خلال جبل أو تحت مسطح مائي. تُستخدم الأنفاق لتسهيل حركة الأشخاص والمركبات والقطارات، ولنقل المياه والخدمات، كما تُنشأ لأغراض التعدين.",
    symbol: "🚇",
    emoji: "🚇",
    label: "شبكة الأنفاق تحت الأرض",
    caption: "الهندسة تفتح طريقاً عبر الصخور",
    hint: "تعرف على أنواع الأنفاق واستخداماتها",
    cards: [
      ["01", "أنفاق النقل", "تُستخدم للطرق والسيارات والقطارات ومترو الأنفاق."],
      ["02", "أنفاق المياه والخدمات", "تُستخدم لنقل المياه والصرف الصحي وبعض شبكات الخدمات."],
      ["03", "أنفاق التعدين", "تُنشأ للوصول إلى الرواسب المعدنية واستخراج الموارد."]
    ],
    facts: [
      ["🏗️", "التصميم", "يعتمد على طبيعة الأرض والصخور"],
      ["🛤️", "الأهمية", "تختصر المسافات وتربط المناطق"]
    ]
  },
  {
    theme: "quiz",
    number: "المرحلة السادسة · التحدي النهائي",
    title: "هل أصبحت مستكشفاً؟",
    description: "لقد أكملت رحلة استكشاف الصخور والأنفاق. حان الوقت لاختبار معلوماتك من خلال مجموعة من الأسئلة القصيرة.",
    symbol: "🏆",
    emoji: "🏆",
    label: "قاعة التحدي",
    caption: "المعرفة هي أعظم كنز",
    hint: "أجب عن الأسئلة لتحصل على نتيجتك",
    cards: [],
    facts: []
  }
];

const questions = [
  {
    question: "كيف تتكون الصخور النارية؟",
    options: [
      "من تبريد الصهارة أو الحمم وتصلبها",
      "من تراكم الرمال فقط",
      "من بقايا النباتات فقط"
    ],
    answer: 0,
    explanation: "أحسنت! الصخور النارية تتكون من تبريد المواد المنصهرة وتصلبها."
  },
  {
    question: "أي من هذه الصخور يُعد مثالاً على الصخور الرسوبية؟",
    options: [
      "الجرانيت",
      "الحجر الرملي",
      "الرخام"
    ],
    answer: 1,
    explanation: "صحيح! الحجر الرملي صخر رسوبي يتكون من حبيبات رمل متماسكة."
  },
  {
    question: "ما العاملان الأساسيان في تحول الصخور؟",
    options: [
      "الرياح والضوء",
      "المطر والثلج فقط",
      "الحرارة والضغط"
    ],
    answer: 2,
    explanation: "رائع! الحرارة والضغط من أهم عوامل التحول الصخري."
  },
  {
    question: "من أي صخر يمكن أن يتكون الرخام؟",
    options: [
      "الحجر الجيري",
      "البازلت",
      "الجرانيت"
    ],
    answer: 0,
    explanation: "صحيح! الرخام ينتج من تحول الحجر الجيري."
  },
  {
    question: "ما أحد الاستخدامات الرئيسية للأنفاق؟",
    options: [
      "تكوين الحمم البركانية",
      "تسهيل حركة النقل",
      "تغيير نوع المعادن"
    ],
    answer: 1,
    explanation: "أحسنت! تُستخدم الأنفاق لتسهيل النقل وربط المناطق."
  }
];

let currentStage = 0;
let currentQuestion = 0;
let score = 0;
let answered = false;

const scene = document.getElementById("scene");
const stageCounter = document.getElementById("stageCounter");
const sceneLabel = document.getElementById("sceneLabel");
const sceneEmoji = document.getElementById("sceneEmoji");
const captionText = document.getElementById("captionText");
const sceneHint = document.getElementById("sceneHint");

const sectionEyebrow = document.getElementById("sectionEyebrow");
const sectionTitle = document.getElementById("sectionTitle");
const sectionDescription = document.getElementById("sectionDescription");
const sectionSymbol = document.getElementById("sectionSymbol");
const infoGrid = document.getElementById("infoGrid");
const facts = document.getElementById("facts");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const navigationTip = document.getElementById("navigationTip");

const stageButtons = document.querySelectorAll(".stage-link");

function renderStage(index) {
  currentStage = index;

  const stage = stages[index];

  scene.dataset.theme = stage.theme;
  stageCounter.textContent = `${String(index + 1).padStart(2, "0")} / 06`;

  sceneLabel.textContent = stage.label;
  sceneEmoji.textContent = stage.emoji;
  captionText.textContent = stage.caption;
  sceneHint.textContent = stage.hint;

  sectionEyebrow.textContent = stage.number;
  sectionTitle.textContent = stage.title;
  sectionDescription.textContent = stage.description;
  sectionSymbol.textContent = stage.symbol;

  infoGrid.innerHTML = stage.cards.map(card => `
    <div class="info-card">
      <span>${card[0]}</span>
      <h3>${card[1]}</h3>
      <p>${card[2]}</p>
    </div>
  `).join("");

  facts.innerHTML = stage.facts.map(fact => `
    <div class="fact">
      <span class="fact-icon">${fact[0]}</span>
      <div>
        <strong>${fact[1]}</strong>
        <small>${fact[2]}</small>
      </div>
    </div>
  `).join("");

  stageButtons.forEach((button, buttonIndex) => {
    button.classList.toggle("active", buttonIndex === index);
    button.setAttribute("aria-current", buttonIndex === index ? "step" : "false");
  });

  prevBtn.disabled = index === 0;
  nextBtn.textContent = index === stages.length - 1
    ? "العودة للبداية ↻"
    : index === 0
      ? "ابدأ الرحلة ←"
      : "المرحلة التالية ←";

  navigationTip.textContent = index === stages.length - 1
    ? "أكملت جميع مراحل الاستكشاف!"
    : "تابع رحلتك لاكتشاف المزيد";

  if (index === 5) {
    renderQuiz();
  }

  document.querySelector(".experience").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

function renderQuiz() {
  currentQuestion = 0;
  score = 0;
  answered = false;
  showQuestion();
}

function showQuestion() {
  const quiz = questions[currentQuestion];

  infoGrid.innerHTML = `
    <div class="quiz-question">
      <p class="eyebrow">السؤال ${currentQuestion + 1} من ${questions.length}</p>
      <h3>${quiz.question}</h3>
      <div class="quiz-options">
        ${quiz.options.map((option, index) => `
          <button class="quiz-option" data-answer="${index}">
            ${String.fromCharCode(1571 + index)}. ${option}
          </button>
        `).join("")}
      </div>
      <p class="quiz-feedback" id="quizFeedback" aria-live="polite">
        اختر الإجابة الصحيحة.
      </p>
    </div>
  `;

  facts.innerHTML = `
    <div class="fact">
      <span class="fact-icon">🧠</span>
      <div>
        <strong>اختبر معلوماتك</strong>
        <small>فكر جيداً قبل اختيار الإجابة</small>
      </div>
    </div>
    <div class="fact">
      <span class="fact-icon">⭐</span>
      <div>
        <strong>النتيجة الحالية</strong>
        <small>${score} من ${questions.length}</small>
      </div>
    </div>
  `;

  document.querySelectorAll(".quiz-option").forEach(button => {
    button.addEventListener("click", () => {
      chooseAnswer(Number(button.dataset.answer));
    });
  });

  nextBtn.disabled = true;
  nextBtn.textContent = "اختر إجابة أولاً";
}

function chooseAnswer(selectedIndex) {
  if (answered) return;

  answered = true;

  const quiz = questions[currentQuestion];
  const options = document.querySelectorAll(".quiz-option");
  const feedback = document.getElementById("quizFeedback");

  options.forEach((button, index) => {
    button.disabled = true;

    if (index === quiz.answer) {
      button.classList.add("correct");
    }

    if (index === selectedIndex && selectedIndex !== quiz.answer) {
      button.classList.add("wrong");
    }
  });

  if (selectedIndex === quiz.answer) {
    score++;
    feedback.textContent = "✓ إجابة صحيحة! " + quiz.explanation;
  } else {
    feedback.textContent = "✕ ليست الإجابة الصحيحة. " + quiz.explanation;
  }

  facts.innerHTML = `
    <div class="fact">
      <span class="fact-icon">⭐</span>
      <div>
        <strong>النتيجة الحالية</strong>
        <small>${score} من ${questions.length}</small>
      </div>
    </div>
  `;

  nextBtn.disabled = false;
  nextBtn.textContent = currentQuestion === questions.length - 1
    ? "عرض النتيجة ←"
    : "السؤال التالي ←";
}

function showQuizResult() {
  const percentage = Math.round((score / questions.length) * 100);

  let message = "بداية رائعة! استمر في التعلم والاستكشاف.";
  if (score === questions.length) {
    message = "مذهل! لقد أصبحت خبيراً في رحلة الصخور والأنفاق!";
  } else if (score >= 3) {
    message = "عمل رائع! لديك معرفة جيدة بعالم الصخور والأنفاق.";
  }

  infoGrid.innerHTML = `
    <div class="quiz-result">
      <p class="eyebrow">انتهى التحدي</p>
      <strong>${score} / ${questions.length}</strong>
      <h3>${percentage}%</h3>
      <p>${message}</p>
      <button class="restart-quiz" id="restartQuiz">إعادة الاختبار ↻</button>
    </div>
  `;

  facts.innerHTML = `
    <div class="fact">
      <span class="fact-icon">🏆</span>
      <div>
        <strong>إنجاز جديد</strong>
        <small>لقد أنهيت رحلة GeoTunnel</small>
      </div>
    </div>
  `;

  nextBtn.disabled = false;
  nextBtn.textContent = "العودة للبداية ↻";

  document.getElementById("restartQuiz").addEventListener("click", renderQuiz);
}

nextBtn.addEventListener("click", () => {
  if (currentStage === 5) {
    if (currentQuestion < questions.length) {
      if (!answered) return;

      if (currentQuestion === questions.length - 1) {
        currentQuestion++;
        showQuizResult();
      } else {
        currentQuestion++;
        answered = false;
        showQuestion();
      }
    } else {
      renderStage(0);
    }
    return;
  }

  renderStage(currentStage + 1);
});

prevBtn.addEventListener("click", () => {
  if (currentStage > 0) {
    renderStage(currentStage - 1);
  }
});

stageButtons.forEach(button => {
  button.addEventListener("click", () => {
    renderStage(Number(button.dataset.stage));
  });
});

renderStage(0);
