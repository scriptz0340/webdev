// DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

const quizQuestions = [
    {
        question: "What is the capitol of the United States?",
        answers: [
            {text: "New York City", correct: false},
            {text: "Miami", correct: false},
            {text: "Washington D.C.", correct: true},
            {text: "Los Angeles", correct: false},
        ],
    },
    {
        question: "Which planet has the closest approach to earth?",
        answers: [
            {text: "Venus", correct: true},
            {text: "Mercury", correct: false},
            {text: "Jupiter", correct: false},
            {text: "Saturn", correct: false},
        ],
    },
    {
        question: "Who was Gottfried Leibniz?",
        answers: [
            {text: "A German Poet", correct: false},
            {text: "A Classical Composer", correct: false},
            {text: "Not a Real Person", correct: false},
            {text: "A German Philosopher and Mathematician", correct: true},
        ],
    },
    {
        question: "Who is the Greatest Soccer Player of All Time?",
        answers: [
            {text: "Cristiano Ronaldo", correct: false},
            {text: "Lionel Messi", correct: true},
            {text: "Neymar", correct: false},
            {text: "Ronaldinho", correct: false},
        ],
    },
    {
        question: "What does the fox say?",
        answers: [
            {text: "Roof", correct: false},
            {text: "Wapapapapapapow", correct: false},
            {text: "Ringdingdingdingdingdingdingaling", correct: true},
            {text: "Meow", correct: false},
        ],
    },
]

// QUIZ STATE VARS
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// Event Listeners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
    // reset vars 
    currentQuestionIndex = 0;
    score = 0
    scoreSpan.textContent = score;
    
    console.log(startScreen.classList, quizScreen.classList);
    startScreen.classList.remove("active");
    startScreen.classList.add("inactive");
    quizScreen.classList.add("active");
    quizScreen.classList.remove("inactive")
    console.log(startScreen.classList, quizScreen.classList);

    showQuestion();
}

function showQuestion() {
    // reset state
    answersDisabled = false;

    const currentQuestion = quizQuestions[currentQuestionIndex];
    currentQuestionSpan.textContent = currentQuestionIndex + 1;
    const progressPercent = (currentQuestion / quizQuestions.length) * 100;
    progressBar.style.width = progressPercent + "%";
    questionText.textContent = currentQuestion.question;

    answersContainer.innerHTML = "";

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.classList.add("answer-btn");
        button.dataset.correct = answer.correct;
        button.addEventListener("click", selectAnswer);
        
        answersContainer.appendChild(button);
    });
}

function selectAnswer(event) {
    if(answersDisabled) return;
    answersDisabled = true;

    const selectedButton = event.target;
    const iscorrect = selectedButton.dataset.correct == "true";

    Array.from(answersContainer.children).forEach(button => {
        if(button.dataset.correct == "true") {
            button.classList.add("correct");
        } else if (button === selectedButton){
            button.classList.add("incorrect");
        }
    });
    
    if(iscorrect) {
        score++;
        scoreSpan.textcontent = score;
    }
    
    setTimeout(() => {
        currentQuestionIndex++;

        // check if there are any questions left. 
        if(currentQuestionIndex < quizQuestions.length) {
            showQuestion();
        } else {
            showResults();
        }
    }, 1000);
}

function showResults() {
    // Disable the quiz screen and enable the results screen
    quizScreen.classList.remove("active");
    quizScreen.classList.add("inactive");
    resultScreen.classList.remove("inactive");
    resultScreen.classList.add("active");

    finalScoreSpan.textContent = score;
    const Percentage = (score / quizQuestions.length) * 100;
    
    if(Percentage == 100) {
        resultMessage.textContent = "Perfect! You're a genius!";
    } else if (Percentage >= 80) {
        resultMessage.textContent = "Great Job! You know your stuff!";
    } else if (Percentage >= 60) {
        resultMessage.textContent = "Good effort! Keep learning!";
    } else if (Percentage >= 40) {
        resultMessage.textContent = "Not too bad! Try again to improve!";
    } else {
        resultMessage.textContent = "You need to study!";
    }
}

function restartQuiz() {
    resultScreen.classList.remove("active");
    resultScreen.classList.add("inactive");
    startQuiz();
}
