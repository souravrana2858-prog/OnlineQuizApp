

// Stores questions according to different subjects
const quizQuestions = {

    // Computer questions
    computer: [
        {
            question: "Which language is used to create webpages?",
            answers: ["Python", "HTML", "Java", "C++"],
            correct: "HTML"
        },
        {
            question: "Which language is used for webpage styling?",
            answers: ["CSS", "C", "Python", "Java"],
            correct: "CSS"
        },
        {
            question: "What does CPU stand for?",
            answers: [
                "Central Processing Unit",
                "Computer Personal Unit",
                "Central Program Utility",
                "Control Processing User"
            ],
            correct: "Central Processing Unit"
        },
        {
            question: "Which of these is a database?",
            answers: ["HTML", "MySQL", "CSS", "JavaScript"],
            correct: "MySQL"
        },
        {
            question: "What does RAM stand for?",
            answers: [
                "Read Access Memory",
                "Random Access Memory",
                "Run Access Machine",
                "Random Active Machine"
            ],
            correct: "Random Access Memory"
        }
    ],

    // Science questions
    science: [
        {
            question: "Which planet is known as the Red Planet?",
            answers: ["Earth", "Mars", "Venus", "Jupiter"],
            correct: "Mars"
        },
        {
            question: "What is the chemical formula of water?",
            answers: ["CO2", "O2", "H2O", "NaCl"],
            correct: "H2O"
        },
        {
            question: "Which gas do plants absorb?",
            answers: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
            correct: "Carbon Dioxide"
        },
        {
            question: "What is the center of an atom called?",
            answers: ["Electron", "Nucleus", "Proton", "Cell"],
            correct: "Nucleus"
        },
        {
            question: "Which organ pumps blood in the human body?",
            answers: ["Brain", "Lungs", "Heart", "Kidney"],
            correct: "Heart"
        }
    ],

    // General Knowledge questions
    gk: [
        {
            question: "What is the capital of India?",
            answers: ["Mumbai", "New Delhi", "Chennai", "Kolkata"],
            correct: "New Delhi"
        },
        {
            question: "Who is known as the Father of the Nation in India?",
            answers: [
                "Jawaharlal Nehru",
                "Mahatma Gandhi",
                "Subhash Chandra Bose",
                "Bhagat Singh"
            ],
            correct: "Mahatma Gandhi"
        },
        {
            question: "Which is the largest ocean?",
            answers: [
                "Indian Ocean",
                "Atlantic Ocean",
                "Pacific Ocean",
                "Arctic Ocean"
            ],
            correct: "Pacific Ocean"
        },
        {
            question: "What is the national animal of India?",
            answers: ["Lion", "Tiger", "Elephant", "Leopard"],
            correct: "Tiger"
        },
        {
            question: "Which is the national bird of India?",
            answers: ["Parrot", "Peacock", "Eagle", "Sparrow"],
            correct: "Peacock"
        }
    ]

};


// Gets HTML elements using their IDs
const homeScreen = document.getElementById("home-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const nameInput = document.getElementById("student-name");
const subjectSelect = document.getElementById("subject");

const startButton = document.getElementById("start-button");
const nextButton = document.getElementById("next-button");
const homeButton = document.getElementById("home-button");

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const questionNumber = document.getElementById("question-number");
const timerElement = document.getElementById("timer");

const studentInfo = document.getElementById("student-info");
const resultName = document.getElementById("result-name");
const scoreElement = document.getElementById("score");
const percentageElement = document.getElementById("percentage");

const historyList = document.getElementById("history-list");
const errorMessage = document.getElementById("error-message");


// Stores quiz information
let studentName = "";
let selectedSubject = "";
let questions = [];

let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 30;
let timer;
let hasAnswered = false;


// This function starts the quiz after checking the name
function startQuiz() {

    // Gets the student's name
    studentName = nameInput.value.trim();

    // Shows an error if the name is empty
    if (studentName === "") {
        errorMessage.innerText = "Please enter your name!";
        return;
    }

    // Gets the selected subject
    selectedSubject = subjectSelect.value;

    // Loads questions of the selected subject
    questions = quizQuestions[selectedSubject];

    // Resets quiz values
    currentQuestionIndex = 0;
    score = 0;

    // Displays student information
    studentInfo.innerText =
        "Student: " + studentName +
        " | Subject: " + subjectSelect.options[subjectSelect.selectedIndex].text;

    // Hides homepage and displays quiz page
    homeScreen.classList.add("hide");
    resultScreen.classList.add("hide");
    quizScreen.classList.remove("hide");

    // Displays the first question
    showQuestion();
}


// This function displays the current question
function showQuestion() {

    // Stops the previous timer
    clearInterval(timer);

    // Resets timer and answer status
    timeLeft = 30;
    hasAnswered = false;

    // Disables next button until an answer is selected or time runs out
    nextButton.disabled = true;

    // Gets the current question
    let currentQuestion = questions[currentQuestionIndex];

    // Displays question number and text
    questionNumber.innerText =
        "Question " + (currentQuestionIndex + 1) +
        " of " + questions.length;

    questionElement.innerText = currentQuestion.question;

    // Removes old answer buttons
    answerButtons.innerHTML = "";

    // Displays timer
    timerElement.innerText = "Time: " + timeLeft + " seconds";

    // Creates a button for every answer
    currentQuestion.answers.forEach(function(answer) {

        let button = document.createElement("button");

        button.innerText = answer;

        // Checks the answer when the button is clicked
        button.addEventListener("click", function() {
            selectAnswer(button, answer);
        });

        // Adds button to the webpage
        answerButtons.appendChild(button);

    });

    // Starts countdown
    startTimer();
}


// This function checks the selected answer
function selectAnswer(selectedButton, answer) {

    // Prevents selecting more than one answer
    if (hasAnswered) {
        return;
    }

    hasAnswered = true;

    // Stops countdown after answer selection
    clearInterval(timer);

    // Gets the correct answer
    let correctAnswer = questions[currentQuestionIndex].correct;

    // Gets all answer buttons
    let buttons = answerButtons.children;

    // Disables all answer buttons
    for (let button of buttons) {
        button.disabled = true;
    }

    // Checks whether the answer is correct
    if (answer === correctAnswer) {

        selectedButton.classList.add("correct");

        // Adds one point
        score++;

    } else {

        // Marks wrong answer in red
        selectedButton.classList.add("wrong");

        // Highlights correct answer in green
        for (let button of buttons) {
            if (button.innerText === correctAnswer) {
                button.classList.add("correct");
            }
        }
    }

    // Enables next button
    nextButton.disabled = false;
}


// This function starts the countdown timer
function startTimer() {

    timer = setInterval(function() {

        // Decreases time by one second
        timeLeft--;

        timerElement.innerText =
            "Time: " + timeLeft + " seconds";

        // Runs when time becomes zero
        if (timeLeft <= 0) {

            clearInterval(timer);

            // Prevents answering after time expires
            hasAnswered = true;

            // Disables answer buttons
            for (let button of answerButtons.children) {
                button.disabled = true;
            }

            // Allows moving to the next question
            nextButton.disabled = false;
        }

    }, 1000);
}


// Moves to the next question
function nextQuestion() {

    currentQuestionIndex++;

    // Checks whether more questions are available
    if (currentQuestionIndex < questions.length) {

        showQuestion();

    } else {

        // Shows result after the last question
        showResult();
    }
}


// This function displays the final result
function showResult() {

    clearInterval(timer);

    // Hides quiz page and displays result page
    quizScreen.classList.add("hide");
    resultScreen.classList.remove("hide");

    // Calculates percentage
    let percentage = (score / questions.length) * 100;

    // Displays student's name and score
    resultName.innerText = "Well done, " + studentName + "!";

    scoreElement.innerText =
        "Your Score: " + score + " / " + questions.length;

    percentageElement.innerText =
        "Percentage: " + percentage + "%";

    // Saves the result in browser storage
    saveScore();
}


// This function saves quiz scores in Local Storage
function saveScore() {

    // Gets previously saved scores
    let history = JSON.parse(
        localStorage.getItem("quizHistory")
    ) || [];

    // Creates a new result record
    let result = {
        name: studentName,
        subject: selectedSubject,
        score: score,
        total: questions.length,
        date: new Date().toLocaleDateString()
    };

    // Adds the new result
    history.push(result);

    // Sorts scores from highest to lowest
    history.sort(function(a, b) {
        return (b.score / b.total) - (a.score / a.total);
    });

    // Keeps only the five best results
    history = history.slice(0, 5);

    // Saves results in browser storage
    localStorage.setItem("quizHistory", JSON.stringify(history));

    // Updates the history on homepage
    showHistory();
}


// This function displays high-score history
function showHistory() {

    // Gets saved scores
    let history = JSON.parse(
        localStorage.getItem("quizHistory")
    ) || [];

    // Clears old history
    historyList.innerHTML = "";

    // Shows a message if no scores are saved
    if (history.length === 0) {

        historyList.innerHTML = "<li>No scores available yet.</li>";
        return;
    }

    // Displays each saved result
    history.forEach(function(item) {

        let listItem = document.createElement("li");

        listItem.innerText =
            item.name + " - " +
            item.subject.toUpperCase() + " - " +
            item.score + "/" + item.total +
            " (" + item.date + ")";

        historyList.appendChild(listItem);
    });
}


// Returns the user to the homepage
function goHome() {

    // Stops any running timer
    clearInterval(timer);

    // Hides other pages
    quizScreen.classList.add("hide");
    resultScreen.classList.add("hide");

    // Displays homepage
    homeScreen.classList.remove("hide");

    // Updates saved history
    showHistory();
}


// Connects buttons to their functions
startButton.addEventListener("click", startQuiz);

nextButton.addEventListener("click", nextQuestion);

homeButton.addEventListener("click", goHome);


// Displays saved history when website opens
showHistory();
