// === Simple Quiz App ===

// 1. Set up timer variables
let timeLeft = 20;
let countdown;
let timeDisplay = document.querySelector(".timer");

// 2. Define all quiz questions
const questions = [
  {
    question: "Which is the largest animal in the world?",
    answers: [
      { text: "Shark", correct: false },
      { text: "Blue whale", correct: true },
      { text: "Elephant", correct: false },
      { text: "Giraffe", correct: false },
    ],
  },
  {
    question: "What is the capital of France?",
    answers: [
      { text: "Berlin", correct: false },
      { text: "Madrid", correct: false },
      { text: "Paris", correct: true },
      { text: "Rome", correct: false },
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
    question: "Who wrote 'Romeo and Juliet'?",
    answers: [
      { text: "Charles Dickens", correct: false },
      { text: "William Shakespeare", correct: true },
      { text: "Jane Austen", correct: false },
      { text: "Mark Twain", correct: false },
    ],
  },
  {
    question: "Which gas do plants absorb from the atmosphere?",
    answers: [
      { text: "Oxygen", correct: false },
      { text: "Nitrogen", correct: false },
      { text: "Carbon dioxide", correct: true },
      { text: "Hydrogen", correct: false },
    ],
  },
  {
    question: "What is the smallest prime number?",
    answers: [
      { text: "0", correct: false },
      { text: "1", correct: false },
      { text: "2", correct: true },
      { text: "3", correct: false },
    ],
  },
  {
    question: "In which continent is Egypt located?",
    answers: [
      { text: "Asia", correct: false },
      { text: "Africa", correct: true },
      { text: "Europe", correct: false },
      { text: "South America", correct: false },
    ],
  },
  {
    question: "How many legs does a spider have?",
    answers: [
      { text: "6", correct: false },
      { text: "8", correct: true },
      { text: "10", correct: false },
      { text: "12", correct: false },
    ],
  },
  {
    question: "Which instrument is used to measure temperature?",
    answers: [
      { text: "Barometer", correct: false },
      { text: "Thermometer", correct: true },
      { text: "Compass", correct: false },
      { text: "Microscope", correct: false },
    ],
  },
  {
    question: "Which of the following is a programming language?",
    answers: [
      { text: "HTML", correct: false },
      { text: "CSS", correct: false },
      { text: "JavaScript", correct: true },
      { text: "HTTP", correct: false },
    ],
  },

  // Add more questions as needed...
];

// 3. Select HTML elements
let questionElement = document.querySelector(".question h2");
let answerButtons = document.querySelector(".answers-button");
let nextButton = document.querySelector(".next-button button");

// 4. Set initial values
let currentQuestionIndex = 0;
let score = 0;

// 5. Start the quiz
function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerText = "Next";
  showQuestion();
}

// 6. Show one question
function showQuestion() {
  resetState();
  startTimer();

  let currentQuestion = questions[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerText = `${questionNo}. ${currentQuestion.question}`;

  currentQuestion.answers.forEach((answer) => {
    let button = document.createElement("button");
    button.innerText = answer.text;
    button.classList.add("btn");
    if (answer.correct) button.dataset.correct = true;
    button.addEventListener("click", selectAnswer);
    answerButtons.appendChild(button);
  });
}

// 7. Start the countdown timer
function startTimer() {
  clearInterval(countdown);
  timeLeft = 20;
  timeDisplay.textContent = timeLeft;
  timeDisplay.style.backgroundColor = "";

  countdown = setInterval(() => {
    timeLeft--;
    timeDisplay.textContent = timeLeft < 10 ? "0" + timeLeft : timeLeft;

    if (timeLeft === 0) {
      clearInterval(countdown);
      timeDisplay.textContent = "00";
      timeDisplay.style.backgroundColor = "#d32f2f";
      disableAnswers();
      nextButton.style.display = "block";
    }
  }, 1000);
}

// 8. Clear old answers
function resetState() {
  nextButton.style.display = "none";
  answerButtons.innerHTML = "";
}

// 9. Disable all answer buttons
function disableAnswers() {
  Array.from(answerButtons.children).forEach((button) => {
    if (button.dataset.correct === "true") button.classList.add("correct");
    button.disabled = true;
  });
}

// 10. When user selects an answer
function selectAnswer(e) {
  clearInterval(countdown);

  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";

  if (isCorrect) {
    selectedBtn.classList.add("correct");
    timeDisplay.style.backgroundColor = "#388e3c";
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
    timeDisplay.style.backgroundColor = "#d32f2f";
  }

  disableAnswers();
  nextButton.style.display = "block";
}

// 11. Show the final score
function showScore() {
  resetState();
  clearInterval(countdown);
  questionElement.innerText = `You scored ${score} out of ${questions.length}!`;
  nextButton.innerText = "Play Again";
  nextButton.style.display = "block";
  timeDisplay.textContent = "✔";
  timeDisplay.style.backgroundColor = "#4caf50";
}

// 12. Go to next question
function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

// 13. When next button is clicked
nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});

// 14. Start the quiz when page loads
startQuiz();
