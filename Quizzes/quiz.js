let currentQuestion = 0;
let score = 0;
let selectedQuestions = [];

function startQuiz(language) {
    selectedQuestions = questions[language];

    currentQuestion = 0;
    score = 0;

    showQuestion();
}

function showQuestion() {
    const quiz = document.getElementById("quiz");

    if (currentQuestion >= selectedQuestions.length) {
        showResult();
        return;
    }

    const q = selectedQuestions[currentQuestion];

    let html = `
        <div class="progress">
            Question ${currentQuestion + 1} / ${selectedQuestions.length}
        </div>

        <h3>${q.question}</h3>

        <div class="answers">
    `;

    q.answers.forEach((answer, index) => {
        html += `
            <button class="answer-btn" onclick="checkAnswer(${index})">
                ${answer}
            </button>
        `;
    });

    html += `</div>`;

    quiz.innerHTML = html;
}

function checkAnswer(index) {
    const q = selectedQuestions[currentQuestion];
    const buttons = document.querySelectorAll(".answer-btn");

    buttons.forEach(button => {
        button.disabled = true;
    });

    if (index === q.correct) {
        score++;
        buttons[index].classList.add("correct");
    } else {
        buttons[index].classList.add("wrong");
        buttons[q.correct].classList.add("correct");
    }

    const quiz = document.getElementById("quiz");

    const nextButton = document.createElement("button");
    nextButton.textContent = "Question suivante";
    nextButton.className = "next-btn";

    nextButton.addEventListener("click", function () {
        currentQuestion++;
        showQuestion();
    });

    quiz.appendChild(nextButton);
}

function showResult() {
    const quiz = document.getElementById("quiz");

    const percentage = Math.round(
        (score / selectedQuestions.length) * 100
    );

    quiz.innerHTML = `
        <div class="result">
            <h2>Quiz terminé !</h2>

            <p>Ton score : ${score} / ${selectedQuestions.length}</p>

            <h3>${percentage}%</h3>

            <button class="next-btn" onclick="restartQuiz()">
                Recommencer
            </button>

            <a href="../index.html" class="home-btn">
                Retour à l'accueil
            </a>
        </div>
    `;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    showQuestion();
}