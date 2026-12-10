
// Quiz Questions
const questions = [
    {
        question: "1. What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "2. Which language is used for web styling?",
        options: [
            "Python",
            "CSS",
            "Java",
            "C++"
        ],
        answer: "CSS"
    },
    {
        question: "3. What does JS stand for?",
        options: [
            "Java System",
            "Java Source",
            "JavaScript",
            "Just Script"
        ],
        answer: "JavaScript"
    },
    {
        question: "4. Which symbol is used for comments in JavaScript?",
        options: [
            "<!-- -->",
            "//",
            "**",
            "##"
        ],
        answer: "//"
    },
    {
        question: "5. Which keyword declares a variable in JavaScript?",
        options: [
            "var",
            "int",
            "string",
            "define"
        ],
        answer: "var"
    },
    {
        question: "6. Which method displays a message in the console?",
        options: [
            "print()",
            "display()",
            "console.log()",
            "show()"
        ],
        answer: "console.log()"
    },
    {
        question: "7. Which HTML tag is used for a paragraph?",
        options: [
            "<h1>",
            "<p>",
            "<div>",
            "<br>"
        ],
        answer: "<p>"
    },
    {
        question: "8. Which method selects an element by ID?",
        options: [
            "getElementById()",
            "getElement()",
            "selectById()",
            "findId()"
        ],
        answer: "getElementById()"
    }
];

// Variables
let currentQuestion = 0;
let score = 0;
let answered = false;

// HTML Elements
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const feedbackElement = document.getElementById("feedback");
const nextButton = document.getElementById("next-btn");
const quizBox = document.getElementById("quiz-box");
const resultBox = document.getElementById("result-box");
const finalScore = document.getElementById("final-score");
const messageElement = document.getElementById("message");
const restartButton = document.getElementById("restart-btn");

// Display Question
function showQuestion() {
    answered = false;

    const current = questions[currentQuestion];

    questionElement.textContent = current.question;
    optionsElement.innerHTML = "";
    feedbackElement.textContent = "";

    nextButton.disabled = true;

    current.options.forEach(option => {
        const button = document.createElement("button");

        button.textContent = option;
        button.classList.add("option-btn");

        button.addEventListener("click", () => {
            selectAnswer(button, option);
        });

        optionsElement.appendChild(button);
    });
}

// Check Answer
function selectAnswer(selectedButton, selectedOption) {
    if (answered) return;

    answered = true;

    const correctAnswer = questions[currentQuestion].answer;
    const allButtons = optionsElement.querySelectorAll("button");

    allButtons.forEach(button => {
        button.disabled = true;

        if (button.textContent === correctAnswer) {
            button.classList.add("correct");
        }
    });

    if (selectedOption === correctAnswer) {
        score++;
        feedbackElement.textContent = "Correct Answer! Well Done!";
        feedbackElement.style.color = "green";
    } else {
        selectedButton.classList.add("wrong");

        feedbackElement.textContent =
            "Wrong Answer! Correct Answer: " + correctAnswer;

        feedbackElement.style.color = "red";
    }

    nextButton.disabled = false;
}

// Next Question
nextButton.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

// Show Final Score
function showResult() {
    quizBox.style.display = "none";
    resultBox.style.display = "block";

    finalScore.textContent =
        "You scored " + score + " out of " + questions.length;

    if (score === 8) {
        messageElement.textContent = "Excellent! Perfect Score!";
    } else if (score >= 5) {
        messageElement.textContent = "Great Job! Keep Practicing!";
    } else {
        messageElement.textContent = "Good Try! Practice More!";
    }
}

// Restart Quiz
restartButton.addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;
    answered = false;

    resultBox.style.display = "none";
    quizBox.style.display = "block";

    showQuestion();
});

// Start Quiz
showQuestion();
