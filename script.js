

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

// Store our page elements in variables

const questionDisplay = document.getElementById('question');
const counter = document.getElementById('counter');

const btn1 = document.getElementById('button1');
const btn2 = document.getElementById('button2');
const btn3 = document.getElementById('button3');
const btn4 = document.getElementById('button4');

const feedbackTag = document.getElementById('feedback');

const nextBtn = document.getElementById('nextQuestion');

let currentQuestionIndex = -1;
const questionArr = [

    {   
        question: "What is HTML?",
        options: [
            "Hypertransfer Management Language",
            "High-Tech Machine Learning",
            "Hypertext Markup Language",
            "Home Tool Markup Library",
        ],
        correctIndex: 2
    },

    {   
        question: "What is CSS?",
        options: [
            "Computer Style System",
            "Creative Sheet Structure",
            "Cascading Script Syntax",
            "Cascading Style Sheets",
        ],
        correctIndex: 3
    },

    {   
        question: "What is JS?",
        options: [
            "JavaScript",
            "JavaSource",
            "JointScript",
            "JavaSystem",
        ],
        correctIndex: 0
    },

    {   
        question: "What is DOM?",
        options: [
            "Digital Online Media",
            "Document Object Model",
            "Dynamic Object Manager",
            "Document Organization Method",
        ],
        correctIndex: 1
    },

    {   
        question: "What is API?",
        options: [
            "Automated Program Integration",
            "Application Process Input",
            "Application Programming Interface",
            "Advanced Programming Interaction",
        ],
        correctIndex: 2
    }

];

nextBtn.addEventListener('click', nextQuestion);
btn1.addEventListener('click', () => checkAnswer(0));
btn2.addEventListener('click', () => checkAnswer(1));
btn3.addEventListener('click', () => checkAnswer(2));
btn4.addEventListener('click', () => checkAnswer(3));


function nextQuestion() {

    currentQuestionIndex++;

    feedbackTag.style.visibility = "hidden";

    nextBtn.innerHTML = "Next Question";

    loadQuestion();

    nextBtn.disabled = true;

    btn1.disabled = false;
    btn2.disabled = false;
    btn3.disabled = false;
    btn4.disabled = false;

}

function loadQuestion() {

    let currentQuestion = questionArr[currentQuestionIndex];
    questionDisplay.textContent = currentQuestion["question"];

    let op1 = currentQuestion["options"][0];
    btn1.innerHTML = op1;

    let op2 = currentQuestion["options"][1];
    btn2.innerHTML = op2;

    let op3 = currentQuestion["options"][2];
    btn3.innerHTML = op3;

    let op4 = currentQuestion["options"][3];
    btn4.innerHTML = op4;

}

function checkAnswer(btnValue) {

    let currentQuestion = questionArr[currentQuestionIndex];
    let correctAnswer =  currentQuestion["correctIndex"];

    feedbackTag.style.visibility = "visible";

    if(btnValue === correctAnswer) {
        feedbackTag.innerHTML = "Correct!";
    } else {
        feedbackTag.innerHTML = "Incorrect!";
    }

    nextBtn.disabled = false;

    btn1.disabled = true;
    btn2.disabled = true;
    btn3.disabled = true;
    btn4.disabled = true;

}