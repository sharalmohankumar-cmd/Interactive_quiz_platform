const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Transfer Markup Language",
            "Home Tool Markup Language"
        ],
        answer: 0
    },

    {
        question: "Which language is used to style web pages?",
        options: [
            "HTML",
            "Python",
            "CSS",
            "Java"
        ],
        answer: 2
    },

    {
        question: "Which language makes websites interactive?",
        options: [
            "CSS",
            "JavaScript",
            "HTML",
            "SQL"
        ],
        answer: 1
    },

    {
        question: "Which HTML tag is used to create a link?",
        options: [
            "<p>",
            "<h1>",
            "<link>",
            "<a>"
        ],
        answer: 3
    },

    {
        question: "Which symbol is used for a single-line comment in JavaScript?",
        options: [
            "//",
            "##",
            "<!--",
            "**"
        ],
        answer: 0
    },

    {
        question: "Which HTML tag is used to insert an image?",
        options: [
            "<picture>",
            "<img>",
            "<image>",
            "<src>"
        ],
        answer: 1
    },

    {
        question: "Which CSS property changes text colour?",
        options: [
            "font-style",
            "background",
            "color",
            "text-size"
        ],
        answer: 2
    },

    {
        question: "Which keyword declares a variable in JavaScript?",
        options: [
            "let",
            "int",
            "define",
            "variable"
        ],
        answer: 0
    },

    {
        question: "Which HTML tag creates a button?",
        options: [
            "<btn>",
            "<button>",
            "<click>",
            "<inputbutton>"
        ],
        answer: 1
    },

    {
        question: "Which CSS property changes the background colour?",
        options: [
            "text-color",
            "font-color",
            "background-color",
            "color"
        ],
        answer: 2
    }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let timeLeft = 60;
let timer;
let username = "";

function showScreen(screenId) {

    document.querySelectorAll(".box")
        .forEach(box => {
            box.classList.add("hidden");
        });

    document.getElementById(screenId)
        .classList.remove("hidden");
}

function startQuiz() {

    username = document.getElementById(
        "username"
    ).value.trim();

    if (username === "") {
        alert("Please enter your name");
        return;
    }

    currentQuestion = 0;
    score = 0;
    timeLeft = 60;

    showScreen("quiz-screen");
    loadQuestion();

    clearInterval(timer);

    timer = setInterval(function () {

        timeLeft--;

        document.getElementById("timer")
            .textContent = "Time: " + timeLeft + "s";

        if (timeLeft <= 0) {
            finishQuiz();
        }

    }, 1000);
}

function loadQuestion() {

    selectedAnswer = null;

    let q = questions[currentQuestion];

    document.getElementById("question")
        .textContent = q.question;

    document.getElementById("question-number")
        .textContent =
        "Question " + (currentQuestion + 1)
        + " of " + questions.length;

    document.getElementById("progress-bar")
        .style.width =
        ((currentQuestion + 1) / questions.length * 100)
        + "%";

    let optionsContainer =
        document.getElementById("options");

    optionsContainer.innerHTML = "";

    q.options.forEach(function (option, index) {

        let button = document.createElement("button");

        button.textContent = option;
        button.classList.add("option");

        button.onclick = function () {

            selectedAnswer = index;

            document.querySelectorAll(".option")
                .forEach(btn => {
                    btn.classList.remove("selected");
                });

            button.classList.add("selected");
        };

        optionsContainer.appendChild(button);
    });
}

function nextQuestion() {

    if (selectedAnswer === null) {
        alert("Please select an answer");
        return;
    }

    if (
        selectedAnswer ===
        questions[currentQuestion].answer
    ) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        finishQuiz();
    }
}

function finishQuiz() {

    clearInterval(timer);

    showScreen("result-screen");

    let percentage =
        (score / questions.length) * 100;

    document.getElementById("result-name")
        .textContent = "Well done, " + username + "!";

    document.getElementById("score")
        .textContent =
        "Your Score: " + score + " / " + questions.length;

    document.getElementById("percentage")
        .textContent =
        "Percentage: " + percentage + "%";

    let message = "";

    if (percentage >= 80) {
        message = "Excellent performance!";
    } else if (percentage >= 50) {
        message = "Good job! Keep learning.";
    } else {
        message = "Keep practising. You can improve!";
    }

    document.getElementById("feedback")
        .textContent = message;
}

function restartQuiz() {

    clearInterval(timer);

    document.getElementById("username").value = "";

    showScreen("start-screen");
}

function quitQuiz() {

    let confirmQuit = confirm(
        "Are you sure you want to quit?"
    );

    if (confirmQuit) {
        clearInterval(timer);
        goHome();
    }
}

function showDocumentation() {

    clearInterval(timer);

    showScreen("documentation-screen");
}

function goHome() {

    clearInterval(timer);

    showScreen("start-screen");
}