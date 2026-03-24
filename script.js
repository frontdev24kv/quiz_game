// DOM Elements

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startButton = document.getElementById('start-btn');
const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers-container');
const scoreSpan = document.getElementById('score');
const currentQuestionSpan = document.getElementById('current-question');
const totalQuestionsSpan = document.getElementById('total-questions');
const finalScoreSpan = document.getElementById('final-score');
const maxScoreSpan = document.getElementById('max-score');
const resultMessage = document.getElementById('result-message');
const restartButton = document.getElementById('restart-btn');
const progressBar = document.getElementById('progress');

const quizQuestions = [
  {
    question: 'What is the capital of France?',
    answers: [
      { text: 'Berlin', correct: false },
      { text: 'Madrid', correct: false },
      { text: 'Paris', correct: true },
      { text: 'Rome', correct: false }
    ]
  },
  {
    question: 'Which planet is known as the Red Planet?',
    answers: [
      { text: 'Earth', correct: false },
      { text: 'Mars', correct: true },
      { text: 'Jupiter', correct: false },
      { text: 'Venus', correct: false }
    ]
  },
  {
    question: 'What is the largest ocean on Earth?',
    answers: [
      { text: 'Atlantic Ocean', correct: false },
      { text: 'Indian Ocean', correct: false },
      { text: 'Arctic Ocean', correct: false },
      { text: 'Pacific Ocean', correct: true }
    ]
  },
  {
    question: 'Who wrote "Romeo and Juliet"?',
    answers: [
      { text: 'Charles Dickens', correct: false },
      { text: 'William Shakespeare', correct: true },
      { text: 'Mark Twain', correct: false },
      { text: 'Leo Tolstoy', correct: false }
    ]
  },
  {
    question: 'What is the chemical symbol for water?',
    answers: [
      { text: 'O2', correct: false },
      { text: 'H2O', correct: true },
      { text: 'CO2', correct: false },
      { text: 'NaCl', correct: false }
    ]
  },
  {
    question: 'Which country hosted the 2016 Summer Olympics?',
    answers: [
      { text: 'China', correct: false },
      { text: 'Brazil', correct: true },
      { text: 'UK', correct: false },
      { text: 'Russia', correct: false }
    ]
  },
  {
    question: 'What is the fastest land animal?',
    answers: [
      { text: 'Lion', correct: false },
      { text: 'Cheetah', correct: true },
      { text: 'Tiger', correct: false },
      { text: 'Horse', correct: false }
    ]
  },
  {
    question: 'Which language is primarily used for styling web pages?',
    answers: [
      { text: 'HTML', correct: false },
      { text: 'Python', correct: false },
      { text: 'CSS', correct: true },
      { text: 'Java', correct: false }
    ]
  },
  {
    question: 'What is the square root of 64?',
    answers: [
      { text: '6', correct: false },
      { text: '7', correct: false },
      { text: '8', correct: true },
      { text: '9', correct: false }
    ]
  },
  {
    question: 'Which continent is the Sahara Desert located in?',
    answers: [
      { text: 'Asia', correct: false },
      { text: 'Australia', correct: false },
      { text: 'Africa', correct: true },
      { text: 'South America', correct: false }
    ]
  }
];

// QUIZ STATE VARS
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

function startQuiz() {
  startScreen.classList.remove('active');
  resultScreen.classList.remove('active');
  quizScreen.classList.add('active');
  score = 0;
  scoreSpan.textContent = score;
  currentQuestionIndex = 0;
  progressBar.style.width = '';
  showQuestion();
}

function showQuestion() {
  // Reset state
  answersDisabled = false;

  const currentQuestion = quizQuestions[currentQuestionIndex];
  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  progressBar.style.width =
    (currentQuestionIndex / quizQuestions.length) * 100 + '%';
  questionText.textContent = currentQuestion.question;

  answersContainer.innerHTML = '';
  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement('button');
    button.textContent = answer.text;
    button.classList.add('answer-btn');
    button.dataset.correct = answer.correct;
    button.addEventListener('click', selectAnswer);
    answersContainer.append(button);
  });
}

function selectAnswer(event) {
  if (answersDisabled) return;
  answersDisabled = true;
  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === 'true';

  selectedButton.classList.add(isCorrect ? 'correct' : 'incorrect');
  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }
  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1000);
}

function showResults() {
  quizScreen.classList.remove('active');
  resultScreen.classList.add('active');
  finalScoreSpan.textContent = score;
  getMessage();
}

function getMessage() {
  const finalPersentage = (score / quizQuestions.length) * 100;

  let message;

  switch (true) {
    case finalPersentage === 100:
      message = "Perfect! You're a genius!";
      break;
    case finalPersentage >= 60:
      message = 'Good efford! Keep learning!';
      break;
    case finalPersentage >= 40:
      message = 'Not bad! Try again to improve!';
      break;

    default:
      message = "Keep studing! You'll get better!";
      break;
  }

  resultMessage.textContent = message;
}

startButton.addEventListener('click', startQuiz);
restartButton.addEventListener('click', startQuiz);
