//dom element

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

//quiz data

const quizQuestions = [
    {
        question: "which planet in our solar system is known as the 'Red planet'? ",
        answers: [
           { text: "Venus", correct: false },
           { text: "Jupiter", correct: false },
           {text: "Mars", correct: true},
           {text: "Earth", correct: false}
        ]
    },
    {
        question: "who wrote the famous novel 'War and Peace'?",
        answers: [
            { text: "AntonyChekhov", correct: false },
           { text: "FyodorDostoevsky", correct: false },
           {text: "LeoTolstoy", correct: true},
           {text: "IvanTurgenev", correct: false}

        ]
    },
    {
        question: "which is the longest river in the world?",
        answers: [
            { text: "Amazon", correct: false },
           { text: "Mississippi", correct: false },
           {text: "Nile", correct: true},
           {text: "Yangtze", correct: false}

        ]

    },
    {
         question: "In what year was the first international modern olympiad held?",
        answers: [
            { text: 1896, correct: true },
           { text: 1900, correct: false },
           {text: 1912, correct: false},
           {text: 1924, correct: false}

        ]

    },
    {
         question: "what is the capital city of Japan?",
        answers: [
            { text: "Beijing", correct: false },
           { text: "Tokyo", correct: true },
           {text: "Seoul", correct: false},
           {text: "Bangkok", correct: false}

        ]
    },
];


//quiz state vars



let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent =quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

//event listerners

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz(){
    //reset vars
    currentQuestionIndex = 0;
    score = 0;
    scoreSpan.textContent = 0;

    startScreen.classList.remove("active");
    quizScreen.classList.add("active");

    showQuestion();
}

function showQuestion(){
    answersDisabled = false;

    const currentQuestion = quizQuestions[currentQuestionIndex]

    currentQuestionSpan.textContent = currentQuestionIndex + 1

    if (progressBar){
        progressBar.style.width = (currentQuestionIndex/quizQuestions.length * 100) + "%";
    }

    questionText.textContent = currentQuestion.question

    answersContainer.innerHTML = "";

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button")
        button.textContent = answer.text
        button.classList.add("answer-btn")


        button.dataset.correct = answer.correct

        button.addEventListener("click",selectAnswer)

        answersContainer.appendChild(button);
    });

}

function selectAnswer(event){
    if(answersDisabled) return

    answersDisabled = true

    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct ==="true"

    Array.from(answersContainer.children).forEach((button) => {
        if(button.dataset.correct === "true") {
            button.classList.add("correct");
        } else if(button === selectedButton){
            button.classList.add("incorrect");
        }
        
    });

    if(isCorrect) {
        score++;
        scoreSpan.textContent = score
    };

    setTimeout (() => {
        currentQuestionIndex++;

        if(currentQuestionIndex < quizQuestions.length){
            showQuestion()
        } else {
            showResult()
        }

    },1000)


}
   

function showResult() {
    quizScreen.classList.remove("active")
    resultScreen.classList.add("active")

    finalScoreSpan.textContent = score;

    const percentage = (score/quizQuestions.length) * 100

    if(percentage === 100) {
        resultMessage.textContent = "Perfect! you're a genius!";
    }else if(percentage >= 80) {
        resultMessage.textContent = "Great job! you know your stuff!";
    }else if(percentage >= 60) {
        resultMessage.textContent = "Good effort! keep learning!";
    }else if(percentage >= 40) {
        resultMessage.textContent = "Not bad! try again to improve!";
    }else{
        resultMessage.textContent = "Keep studying! you'll get better!";
    };
    

}


function restartQuiz() {
    resultScreen.classList.remove("active");
    

    startQuiz();
}