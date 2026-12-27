const questions = [
  {
    question: "Which language is used to structure web pages?",
    options: ["Python", "HTML", "Java", "C++"],
    answer: 1
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Computer Style System",
      "Creative Style Sheets",
      "Cascading Style Sheets",
      "Colorful Style Sheets"
    ],
    answer: 2
  },
  {
    question: "Which language adds interactivity to websites?",
    options: ["HTML", "CSS", "JavaScript", "SQL"],
    answer: 2
  },
  {
    question: "Which company developed Java?",
    options: ["Microsoft", "Sun Microsystems", "Google", "Apple"],
    answer: 1
  },
  {
    question: "What does CPU stand for?",
    options: [
      "Central Processing Unit",
      "Computer Personal Unit",
      "Central Program Utility",
      "Control Processing User"
    ],
    answer: 0
  },
  {
    question: "Which symbol is used for comments in JavaScript (single line)?",
    options: ["<!-- -->", "//", "##", "**"],
    answer: 1
  },
  {
    question: "Which one is a JavaScript framework?",
    options: ["React", "HTML", "CSS", "MySQL"],
    answer: 0
  },
  {
    question: "What does URL stand for?",
    options: [
      "Universal Resource Link",
      "Uniform Resource Locator",
      "United Reference Location",
      "Uniform Reading Link"
    ],
    answer: 1
  },
  {
    question: "Which data structure uses FIFO?",
    options: ["Stack", "Tree", "Queue", "Graph"],
    answer: 2
  },
  {
    question: "Which HTML tag creates a hyperlink?",
    options: ["<link>", "<a>", "<href>", "<url>"],
    answer: 1
  }
];

let currentQuestion = 0;
let userAnswers = new Array(questions.length).fill(null);

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

const startBtn = document.getElementById("startBtn");
const questionNumber = document.getElementById("questionNumber");
const scoreDisplay = document.getElementById("scoreDisplay");
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const progress = document.getElementById("progress");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");

function calculateScore() {
  return userAnswers.reduce((score, answer, index) => {
    return score + (answer === questions[index].answer ? 1 : 0);
  }, 0);
}

function showQuestion() {
  const current = questions[currentQuestion];

  questionNumber.textContent =
    `Question ${currentQuestion + 1} of ${questions.length}`;

  scoreDisplay.textContent = `Score: ${calculateScore()}`;

  questionElement.textContent = current.question;

  progress.style.width =
    `${((currentQuestion + 1) / questions.length) * 100}%`;

  optionsElement.innerHTML = "";

  current.options.forEach((option, index) => {
    const button = document.createElement("button");

    button.textContent = option;
    button.className = "option";

    if (userAnswers[currentQuestion] === index) {
      button.classList.add("selected");
    }

    button.addEventListener("click", () => {
      userAnswers[currentQuestion] = index;
      showQuestion();
    });

    optionsElement.appendChild(button);
  });

  prevBtn.disabled = currentQuestion === 0;
  prevBtn.style.opacity = currentQuestion === 0 ? "0.5" : "1";

  nextBtn.textContent =
    currentQuestion === questions.length - 1 ? "Submit Quiz" : "Next";
}

function startQuiz() {
  currentQuestion = 0;
  userAnswers = new Array(questions.length).fill(null);

  startScreen.hidden = true;
  resultScreen.hidden = true;
  quizScreen.hidden = false;

  showQuestion();
}

function showResults() {
  const score = calculateScore();
  const percentage = Math.round((score / questions.length) * 100);

  quizScreen.hidden = true;
  resultScreen.hidden = false;

  document.getElementById("finalScore").textContent =
    `${score} / ${questions.length}`;

  document.getElementById("percentage").textContent =
    `${percentage}%`;

  let message = "";

  if (percentage >= 80) {
    message = "Excellent! Outstanding performance! 🏆";
  } else if (percentage >= 50) {
    message = "Good job! Keep learning and improving! 👏";
  } else {
    message = "Keep practicing. You can do better! 💪";
  }

  document.getElementById("resultMessage").textContent = message;
}

startBtn.addEventListener("click", startQuiz);

prevBtn.addEventListener("click", () => {
  if (currentQuestion > 0) {
    currentQuestion--;
    showQuestion();
  }
});

nextBtn.addEventListener("click", () => {
  if (userAnswers[currentQuestion] === null) {
    alert("Please select an answer before continuing!");
    return;
  }

  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    showQuestion();
  } else {
    showResults();
  }
});

restartBtn.addEventListener("click", startQuiz);
