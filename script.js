const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const questionText = document.getElementById('question-text');
const currentQuestionSpan = document.getElementById('current-question');
const totalQuestionSpan = document.getElementById('total-question');
const scoreSpan = document.getElementById('score');
const answerContainer = document.getElementById('answer-container');
const progress = document.getElementById('progress');
const finalScoreSpan = document.getElementById('final-score');
const maxScoreSpan = document.getElementById('max-score');
const resultMessage = document.getElementById('result-message');
const restartBtn = document.getElementById('restart-btn');

const quizQuestion = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
];

 // Vars
let currentQuestionIndex = 0;
let score = 0;
let answerDisabled = false;


totalQuestionSpan.textContent = quizQuestion.length; 
maxScoreSpan.textContent = quizQuestion.length;


//Add eventListener
startBtn.addEventListener('click', startQuiz)
 
function startQuiz(){
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = 0;

  startScreen.classList.remove('active')
  quizScreen.classList.add('active');

  showQuestion();
}

function showQuestion(){
  answerDisabled = false;
  const currentQuestion = quizQuestion[currentQuestionIndex];
  currentQuestionSpan.textContent = currentQuestionIndex + 1

  const progressPercent = (currentQuestionIndex / quizQuestion.length) * 100;
  progress.style.width = progressPercent + "%";

  questionText.textContent = currentQuestion.question;
  answerContainer.innerHTML = "";

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement('button');
    button.textContent = answer.text;
    button.classList.add('answer-btn');

    button.dataset.correct = answer.correct;

    button.addEventListener('click', selectAnswer);
    answerContainer.appendChild(button);
  });
}

function selectAnswer(e){
  if (answerDisabled) return

  answerDisabled = true
  const selectedButton = e.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  Array.from(answerContainer.children).forEach((button) => {
    if(button.dataset.correct === "true"){
      button.classList.add('correct')
    }else if(button === selectedButton) {
      button.classList.add('incorrect')
    }
  })

  if(isCorrect){
    score++
    scoreSpan.textContent = score
  }

  setTimeout(() =>{
    currentQuestionIndex++;
    if(currentQuestionIndex < quizQuestion.length){
      showQuestion()
    }else{
      showResult()
    }
  }, 1000)
}

function showResult(){
 quizScreen.classList.remove('active');
 resultScreen.classList.add('active');

 finalScoreSpan.textContent = score;
 
 const percentage = (score / quizQuestion.length) * 100;
 maxScoreSpan.textContent = quizQuestion.length;

 if (percentage === 100){
  resultMessage.textContent = "Perfecto, Bravo! Keep smashing it";
 } else if(percentage >= 80){
  resultMessage.textContent = "Great Job! You know your stuff";
 } else if(percentage >= 60){
  resultMessage.textContent = "Good effort! Keep learning";
 } else if(percentage >= 40){
  resultMessage.textContent = "Not bad, Keep trying"
 } else{
  resultMessage.textContent = "Keep studying, You will get better";
 }
}


function restartQuiz(){
  resultScreen.classList.remove('active');

  startQuiz()
}
restartBtn.addEventListener('click', restartQuiz);







