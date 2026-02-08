var username = "";
var currentquestion = 0;
var score = 0;

var questionEl = document.getElementById("question");
var option1 = document.getElementById("option1");
var option2 = document.getElementById("option2");
var option3 = document.getElementById("option3");
var option4 = document.getElementById("option4");
var options = document.getElementsByName("option");
var result = document.getElementById("result");

var totalquestion = questions.length;

function startQuiz() {
    var input = document.getElementById("username").value.trim();

    if (!input) {
        alert("Please enter your name");
        return;
    }

    username = input;
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("quizPage").style.display = "block";

    currentquestion = 0;
    score = 0;
    loadQuestion(currentquestion);
}

function loadQuestion(index) {
    var q = questions[index];

    questionEl.textContent = (index + 1) + ". " + q.question;
    option1.textContent = q.option1;
    option2.textContent = q.option2;
    option3.textContent = q.option3;
    option4.textContent = q.option4;

    options.forEach(o => o.checked = false);
}

function loadNextQuestion() {
    var selected = getSelectedOption();
    if (!selected) {
        alert("Select an option!");
        return;
    }

    if (selected === questions[currentquestion].answer) {
        score++;
    }

    currentquestion++;

    if (currentquestion < totalquestion) {
        loadQuestion(currentquestion);
    } else {
        showResult();
    }
}

function getSelectedOption() {
    if (options[0].checked) return "option1";
    if (options[1].checked) return "option2";
    if (options[2].checked) return "option3";
    if (options[3].checked) return "option4";
    return null;
}

function showResult() {
    document.getElementById("quizPage").style.display = "none";
    result.style.display = "block";

    result.innerHTML = `
        <h2>Quiz Completed 🎉</h2>
        <p>Name: <strong>${username}</strong></p>
        <p>Score: <strong>${score} / ${totalquestion}</strong></p>
        <button onclick="location.reload()" class="next_button">New User</button>
    `;
}
