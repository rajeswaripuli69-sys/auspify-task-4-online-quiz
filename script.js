const questionBank = {
  gk: [
    ["What is the capital of India?", ["Mumbai", "New Delhi", "Chennai", "Kolkata"], 1],
    ["Which planet is known as the Red Planet?", ["Earth", "Mars", "Venus", "Jupiter"], 1],
    ["Who wrote the Indian national anthem?", ["Tagore", "Gandhi", "Nehru", "Bose"], 0],
    ["How many days are in a leap year?", ["365", "366", "364", "360"], 1],
    ["Which is the largest ocean?", ["Atlantic", "Indian", "Pacific", "Arctic"], 2],
    ["What is the currency of Japan?", ["Dollar", "Yen", "Euro", "Pound"], 1],
    ["Which animal is known as the Ship of the Desert?", ["Horse", "Camel", "Elephant", "Lion"], 1],
    ["How many continents are there?", ["5", "6", "7", "8"], 2],
    ["Which gas do plants absorb?", ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], 2],
    ["Which is the national animal of India?", ["Lion", "Tiger", "Elephant", "Leopard"], 1]
  ],

  cs: [
    ["What does CPU stand for?", ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Processing User"], 0],
    ["Which data structure uses FIFO?", ["Stack", "Tree", "Queue", "Graph"], 2],
    ["Which is an operating system?", ["Python", "Linux", "HTML", "SQL"], 1],
    ["What is the brain of a computer?", ["Monitor", "Keyboard", "CPU", "Mouse"], 2],
    ["Which language is used for database queries?", ["SQL", "CSS", "HTML", "XML"], 0],
    ["What is RAM?", ["Permanent memory", "Volatile memory", "Optical disk", "Processor"], 1],
    ["Which number system uses 0 and 1?", ["Decimal", "Binary", "Octal", "Hexadecimal"], 1],
    ["What does HTTP stand for?", ["HyperText Transfer Protocol", "HighText Transfer Program", "HyperTool Transfer Protocol", "Home Transfer Text Program"], 0],
    ["Which device is used for input?", ["Monitor", "Printer", "Keyboard", "Speaker"], 2],
    ["What is an algorithm?", ["A programming language", "A step-by-step procedure", "A computer part", "An operating system"], 1]
  ],

  web: [
    ["Which language structures web pages?", ["Python", "HTML", "Java", "C++"], 1],
    ["What does CSS stand for?", ["Computer Style System", "Creative Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets"], 2],
    ["Which tag creates a hyperlink?", ["<link>", "<a>", "<href>", "<url>"], 1],
    ["Which HTML tag creates a paragraph?", ["<p>", "<h1>", "<div>", "<br>"], 0],
    ["Which CSS property changes text color?", ["font-style", "background", "color", "text-size"], 2],
    ["Which HTML tag inserts an image?", ["<image>", "<img>", "<picture-text>", "<src>"], 1],
    ["Which CSS property controls spacing inside an element?", ["margin", "padding", "border", "display"], 1],
    ["What does HTML stand for?", ["HyperText Markup Language", "HighText Machine Language", "HyperTool Markup Language", "HomeText Markup Language"], 0],
    ["Which CSS property makes a layout flexible?", ["float", "flex", "font", "color"], 1],
    ["Which tag creates the largest heading?", ["<h6>", "<head>", "<h1>", "<heading>"], 2]
  ],

  js: [
    ["Which language adds interactivity to websites?", ["HTML", "CSS", "JavaScript", "SQL"], 2],
    ["Which keyword declares a block-scoped variable?", ["var", "let", "define", "int"], 1],
    ["Which symbol is used for a single-line comment?", ["<!-- -->", "//", "##", "**"], 1],
    ["Which method prints to the console?", ["print()", "echo()", "console.log()", "display()"], 2],
    ["Which value represents no intentional value?", ["undefined", "null", "false", "zero"], 1],
    ["Which operator checks strict equality?", ["=", "==", "===", "!="], 2],
    ["Which method adds an item to an array's end?", ["pop()", "push()", "shift()", "join()"], 1],
    ["Which keyword defines a function?", ["function", "method", "funclet", "define"], 0],
    ["Which data type represents true or false?", ["String", "Number", "Boolean", "Object"], 2],
    ["Which method selects an element by ID?", ["getElementById()", "queryAll()", "getClass()", "selectId()"], 0]
  ],

  aiml: [
    ["What does AI stand for?", ["Automatic Internet", "Artificial Intelligence", "Advanced Information", "Applied Interface"], 1],
    ["What does ML stand for?", ["Machine Learning", "Modern Language", "Memory Logic", "Machine Linking"], 0],
    ["Which is a supervised learning task?", ["Clustering", "Classification", "Dimensionality reduction", "Association"], 1],
    ["What is a dataset?", ["A collection of data", "A programming language", "A processor", "A network cable"], 0],
    ["Which is a popular Python ML library?", ["NumPy", "HTML", "CSS", "Bootstrap"], 0],
    ["What is a neural network inspired by?", ["The human brain", "A keyboard", "A database", "A printer"], 0],
    ["Which task groups similar data points?", ["Classification", "Clustering", "Translation", "Compilation"], 1],
    ["What is training data used for?", ["Teaching a model", "Turning off a computer", "Designing a website", "Printing documents"], 0],
    ["What does NLP stand for?", ["Natural Language Processing", "Network Learning Program", "New Logic Process", "Natural Link Protocol"], 0],
    ["Which is an example of generative AI?", ["Text generation", "File deletion", "Disk formatting", "Screen brightness"], 0]
  ]
};

const categoryNames = {
  gk: "General Knowledge",
  cs: "Computer Science",
  web: "HTML & CSS",
  js: "JavaScript",
  aiml: "Artificial Intelligence & Machine Learning",
  random: "Random Quiz"
};

let questions = [];
let currentQuestion = 0;
let userAnswers = [];

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const categoryGrid = document.getElementById("categoryGrid");

const questionNumber = document.getElementById("questionNumber");
const scoreDisplay = document.getElementById("scoreDisplay");
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const progress = document.getElementById("progress");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");
const homeBtn = document.getElementById("homeBtn");

function calculateScore() {
  return userAnswers.reduce((score, answer, index) => {
    return score + (answer === questions[index].answer ? 1 : 0);
  }, 0);
}

function startQuiz(category) {
  let selectedQuestions;

  if (category === "random") {
    selectedQuestions = Object.values(questionBank).flat();
    selectedQuestions = [...selectedQuestions]
      .sort(() => Math.random() - 0.5)
      .slice(0, 10);
  } else {
    selectedQuestions = [...questionBank[category]];
  }

  questions = selectedQuestions.map(q => ({
    question: q[0],
    options: q[1],
    answer: q[2]
  }));

  currentQuestion = 0;
  userAnswers = new Array(questions.length).fill(null);

  document.getElementById("categoryTitle").textContent =
    categoryNames[category];

  startScreen.hidden = true;
  resultScreen.hidden = true;
  quizScreen.hidden = false;

  showQuestion();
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
  nextBtn.textContent =
    currentQuestion === questions.length - 1 ? "Submit Quiz" : "Next";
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

  document.getElementById("resultMessage").textContent =
    percentage >= 80
      ? "Excellent! Outstanding performance! 🏆"
      : percentage >= 50
      ? "Good job! Keep learning and improving! 👏"
      : "Keep practicing. You can do better! 💪";
}

categoryGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  startQuiz(button.dataset.category);
});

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

restartBtn.addEventListener("click", () => {
  resultScreen.hidden = true;
  startScreen.hidden = false;
});

homeBtn.addEventListener("click", () => {
  resultScreen.hidden = true;
  startScreen.hidden = false;
});
