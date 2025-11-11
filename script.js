const questions = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Lisbon"],
    answer: 2,
  },
  {
    question: "Which language is used for web apps?",
    options: ["Python", "JavaScript", "C++", "Swift"],
    answer: 1,
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Creative Style System",
      "Cascading Style Sheets",
      "Computer Style Syntax",
      "Colorful Style Sheet",
    ],
    answer: 1,
  },
  {
    question: "Which HTML tag is used for the largest heading?",
    options: ["h6", "h3", "h1", "head"],
    answer: 2,
  },
  {
    question: "Which company developed the Windows OS?",
    options: ["Google", "Apple", "Microsoft", "IBM"],
    answer: 2,
  },
  {
    question: "What symbol is used for comments in JavaScript?",
    options: ["//", "#", "/* */", "<!-- -->"],
    answer: 0,
  },
  {
    question: "Which of the following is a database language?",
    options: ["HTML", "C++", "SQL", "CSS"],
    answer: 2,
  },
  {
    question: "Inside which HTML element do we put JavaScript?",
    options: ["js", "javascript", "script", "code"],
    answer: 2,
  },
  {
    question: "What does JSON stand for?",
    options: [
      "JavaScript Object Notation",
      "Java Source Object Notation",
      "Java Syntax Oriented Notation",
      "JavaScript Output Name",
    ],
    answer: 0,
  },
  {
    question: "Which protocol is used to load web pages?",
    options: ["SMTP", "FTP", "HTTP", "SNMP"],
    answer: 2,
  },
];

let currentIndex = 0;
let userAnswers = Array(questions.length).fill(null);
let timer = 300;
let timerInterval;

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startBtn = document.getElementById("start-btn");
const questionBox = document.getElementById("question-box");
const qNo = document.getElementById("q-no");
const timerDisplay = document.getElementById("timer");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const submitBtn = document.getElementById("submit-btn");
const scoreText = document.getElementById("score-text");
const restartBtn = document.getElementById("restart-btn");
const usernameInput = document.getElementById("username");

function startQuiz() {
  const username = usernameInput.value.trim();
  if (username === "") {
    alert("Please enter your name!");
    return;
  }

  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  renderQuestion();
  startTimer();
}

function renderQuestion() {
  const q = questions[currentIndex];
  qNo.textContent = currentIndex + 1;

  questionBox.innerHTML = `
    <h3>${q.question}</h3>
    <div class="options">
      ${q.options
        .map(
          (opt, i) => `
        <label class="option">
          <input type="radio" name="q${currentIndex}" value="${i}" ${
            userAnswers[currentIndex] === i ? "checked" : ""
          }>
          ${opt}
        </label>`
        )
        .join("")}
    </div>
  `;

  document
    .querySelectorAll(`input[name="q${currentIndex}"]`)
    .forEach((input) => {
      input.addEventListener("change", (e) => {
        userAnswers[currentIndex] = parseInt(e.target.value);
      });
    });

  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === questions.length - 1;
}

function startTimer() {
  updateTimer();
  timerInterval = setInterval(() => {
    timer--;
    updateTimer();
    if (timer <= 0) {
      clearInterval(timerInterval);
      submitQuiz();
    }
  }, 1000);
}

function updateTimer() {
  const minutes = Math.floor(timer / 60);
  const seconds = timer % 60;
  timerDisplay.textContent = `⏱️ ${String(minutes).padStart(2, "0")}:${String(
    seconds
  ).padStart(2, "0")}`;
}

function submitQuiz() {
  clearInterval(timerInterval);
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  const score = userAnswers.reduce(
    (acc, ans, i) => acc + (ans === questions[i].answer ? 1 : 0),
    0
  );
  scoreText.textContent = `${usernameInput.value}, your score is ${score} / ${questions.length}`;
}

nextBtn.addEventListener("click", () => {
  if (currentIndex < questions.length - 1) {
    currentIndex++;
    renderQuestion();
  }
});

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestion();
  }
});

submitBtn.addEventListener("click", () => {
  if (confirm("Submit your quiz?")) {
    submitQuiz();
  }
});

restartBtn.addEventListener("click", () => {
  currentIndex = 0;
  userAnswers = Array(questions.length).fill(null);
  timer = 300;
  resultScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
});

startBtn.addEventListener("click", startQuiz);
