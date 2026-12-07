
// Quiz Questions and Answers using Arrays

const quizData = {

    gk: [
        {
            question: "What is the capital of India?",
            options: ["Mumbai", "Chennai", "New Delhi", "Kolkata"],
            answer: "New Delhi"
        },
        {
            question: "Who is known as the Father of the Nation in India?",
            options: ["Jawaharlal Nehru", "Mahatma Gandhi", "Subhash Chandra Bose", "B. R. Ambedkar"],
            answer: "Mahatma Gandhi"
        },
        {
            question: "Which is the largest ocean in the world?",
            options: ["Indian Ocean", "Atlantic Ocean", "Pacific Ocean", "Arctic Ocean"],
            answer: "Pacific Ocean"
        },
        {
            question: "How many days are there in a leap year?",
            options: ["365", "366", "364", "360"],
            answer: "366"
        },
        {
            question: "Which planet is known as the Red Planet?",
            options: ["Earth", "Mars", "Venus", "Jupiter"],
            answer: "Mars"
        }
    ],

    science: [
        {
            question: "What is the chemical symbol of water?",
            options: ["CO2", "H2O", "O2", "NaCl"],
            answer: "H2O"
        },
        {
            question: "Which organ pumps blood in the human body?",
            options: ["Brain", "Lungs", "Heart", "Kidney"],
            answer: "Heart"
        },
        {
            question: "What is the center of an atom called?",
            options: ["Electron", "Nucleus", "Proton", "Neutron"],
            answer: "Nucleus"
        },
        {
            question: "Which gas do plants absorb?",
            options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
            answer: "Carbon Dioxide"
        },
        {
            question: "What is the boiling point of water?",
            options: ["50°C", "100°C", "150°C", "200°C"],
            answer: "100°C"
        }
    ],

    technology: [
        {
            question: "What does CPU stand for?",
            options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Processing Unit"],
            answer: "Central Processing Unit"
        },
        {
            question: "Which language is used to create web pages?",
            options: ["HTML", "Python", "C", "Java"],
            answer: "HTML"
        },
        {
            question: "What does HTML stand for?",
            options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Tool Multi Language", "Home Text Markup Language"],
            answer: "Hyper Text Markup Language"
        },
        {
            question: "Which device is used to type text?",
            options: ["Monitor", "Mouse", "Keyboard", "Printer"],
            answer: "Keyboard"
        },
        {
            question: "Which company developed JavaScript?",
            options: ["Microsoft", "Netscape", "Google", "Apple"],
            answer: "Netscape"
        }
    ]
};


// Variables
let questions = [];
let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;


// Start Quiz
function startQuiz() {

    const topic = document.getElementById("topic").value;

    if (topic === "") {
        alert("Please select a topic!");
        return;
    }

    questions = quizData[topic];

    currentQuestion = 0;
    score = 0;

    document.getElementById("topic-section").classList.add("hide");
    document.getElementById("quiz-section").classList.remove("hide");

    showQuestion();
}


// Display One Question
function showQuestion() {

    selectedAnswer = null;

    const question = questions[currentQuestion];

    document.getElementById("question-number").innerText =
        "Question " + (currentQuestion + 1) + " of " + questions.length;

    document.getElementById("question").innerText =
        question.question;

    const optionsDiv = document.getElementById("options");

    optionsDiv.innerHTML = "";

    question.options.forEach(option => {

        const button = document.createElement("div");

        button.innerText = option;
        button.classList.add("option");

        button.onclick = function() {
            selectAnswer(button, option);
        };

        optionsDiv.appendChild(button);

    });

    document.getElementById("next-btn").innerText =
        currentQuestion === questions.length - 1
        ? "Finish Quiz"
        : "Next Question";
}


// Select Answer
function selectAnswer(button, option) {

    selectedAnswer = option;

    const allOptions = document.querySelectorAll(".option");

    allOptions.forEach(item => {
        item.classList.remove("selected");
    });

    button.classList.add("selected");
}


// Move to Next Question
function nextQuestion() {

    if (selectedAnswer === null) {
        alert("Please select an answer!");
        return;
    }

    if (selectedAnswer === questions[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}


// Display Final Score
function showResult() {

    document.getElementById("quiz-section").classList.add("hide");
    document.getElementById("result-section").classList.remove("hide");

    document.getElementById("score").innerText =
        "Your Score: " + score + " / " + questions.length;

    let message = "";

    if (score === questions.length) {
        message = "Excellent! You got all answers correct!";
    } else if (score >= 3) {
        message = "Great job! Keep learning!";
    } else {
        message = "Good try! Practice and improve your knowledge!";
    }

    document.getElementById("message").innerText = message;
}


// Restart Quiz
function restartQuiz() {

    document.getElementById("result-section").classList.add("hide");
    document.getElementById("topic-section").classList.remove("hide");

    document.getElementById("topic").value = "";

    currentQuestion = 0;
    score = 0;
    selectedAnswer = null;
}
