

/*JavaScript Functionality:
 ● Display Question:
○ Use an array of question objects, each containing:
■ A question string.
■ An array of four answer choices.
■ The index of the correct answer.
● Handle Answer Selection:
○ Add click event listeners to the answer buttons.
○ When a button is clicked, check if the selected answer is correct and
update the feedback element accordingly.
○ Disable all answer buttons after a selection to prevent further clicks.
● Next Question:
○ Attach an event listener to the "Next Question" button.
○ When clicked, load the next question and re-enable the answer
buttons.*/

// STEP 1: Get elements from HTML
const questionDisplay = document.getElementById("question");

const btn1 = document.getElementById("button1");
const btn2 = document.getElementById("button2");
const btn3 = document.getElementById("button3");
const btn4 = document.getElementById("button4");

const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("nextQuestion");

// quizz data (questions in array)
const questions = [
    {
        question: "What is HTML?",
        options: [
            "Hypertransfer Management Language",
            "High-Tech Machine Learning",
            "Hypertext Markup Language",
            "Home Tool Markup Library"
        ],
        correctIndex: 2
    },
    {
        question: "What is CSS?",
        options: [
            "Computer Style System",
            "Creative Sheet Structure",
            "Cascading Script Syntax",
            "Cascading Style Sheets"
        ],
        correctIndex: 3
    }
];

// track the question

let currentQuestionIndex = -1;

//Button click events

nextButton.addEventListener("click", nextQuestion);

btn1.addEventListener("click", () => checkAnswer(0));
btn2.addEventListener("click", () => checkAnswer(1));
btn3.addEventListener("click", () => checkAnswer(2));
btn4.addEventListener("click", () => checkAnswer(3));

// move to next question

function nextQuestion() {

    currentQuestionIndex++;

    // If quiz finished
    currentQuestionIndex >= questions.length
        ? endQuiz()
        : loadQuestion();
}

// Displays questions

function loadQuestion() {

    let q = questions[currentQuestionIndex];

    questionDisplay.textContent = q.question;

    btn1.textContent = q.options[0];
    btn2.textContent = q.options[1];
    btn3.textContent = q.options[2];
    btn4.textContent = q.options[3];

    feedback.textContent = "";

    nextButton.disabled = true;

    btn1.disabled = false;
    btn2.disabled = false;
    btn3.disabled = false;
    btn4.disabled = false;

    nextButton.textContent = "Next Question";
}