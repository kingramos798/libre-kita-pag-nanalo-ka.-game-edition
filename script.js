
let score = 0;
let attempts = 5;
let secretNumber = Math.floor(Math.random() * 10) + 1;

let numberFinished = false;
let quizFinished = false;
let questionIndex = 0;
let quizScore = 0;

const questions = [
  {
    q: "What does CPU stand for?",
    choices: ["Central Processing Unit", "Computer Power Unit", "Central Program Utility"],
    answer: 0
  },
  {
    q: "Which planet is known as the Red Planet?",
    choices: ["Venus", "Mars", "Jupiter"],
    answer: 1
  },
  {
    q: "How many days are there in a week?",
    choices: ["5", "6", "7"],
    answer: 2
  },
  {
    q: "What is the capital of Japan?",
    choices: ["Seoul", "Tokyo", "Beijing"],
    answer: 1
  },
  {
    q: "Which language is used to style websites?",
    choices: ["CSS", "HTML", "Python"],
    answer: 0
  }
];

function showGame(game) {
  document.querySelectorAll(".panel").forEach(panel => {
    panel.classList.add("hidden");
  });

  document.getElementById(game).classList.remove("hidden");

  if (game === "quiz" && !quizFinished) {
    displayQuestion();
  }
}

function updateScore() {
  document.getElementById("score").textContent = score;
  document.getElementById("progress").style.width =
    Math.min(score / 80 * 100, 100) + "%";

  if (score >= 80) {
    showGame("win");
    celebrate();
  }
}

function checkGuess() {
  if (numberFinished) {
    document.getElementById("numberMessage").textContent =
      "Tapos na ang game na ito!";
    return;
  }

  const input = document.getElementById("guess");
  const guess = Number(input.value);
  const message = document.getElementById("numberMessage");

  if (!input.value || guess < 1 || guess > 10 ||
      !Number.isInteger(guess)) {
    message.textContent = "Enter a number from 1 to 10!";
    return;
  }

  attempts--;

  if (guess === secretNumber) {
    message.textContent = "Correct! You earned 50 points! 🎉";
    score += 50;
    numberFinished = true;
    updateScore();
  } else if (attempts === 0) {
    message.textContent =
      "Game over! The number was " + secretNumber;
    numberFinished = true;
  } else if (guess < secretNumber) {
    message.textContent = "Too low! Try again.";
  } else {
    message.textContent = "Too high! Try again.";
  }

  document.getElementById("attempts").textContent =
    "Attempts: " + attempts;

  input.value = "";
}

function displayQuestion() {
  const q = questions[questionIndex];

  document.getElementById("questionNumber").textContent =
    "Question " + (questionIndex + 1) + "/5";

  document.getElementById("question").textContent = q.q;

  document.getElementById("quizMessage").textContent = "";

  const choices = document.getElementById("choices");
  choices.innerHTML = "";

  q.choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.textContent = choice;
    button.onclick = () => answerQuestion(index);
    choices.appendChild(button);
  });
}

function answerQuestion(selected) {
  const correct = questions[questionIndex].answer;
  const message = document.getElementById("quizMessage");
  const buttons = document.querySelectorAll("#choices button");

  buttons.forEach(button => button.disabled = true);

  if (selected === correct) {
    quizScore += 10;
    message.textContent = "Correct! +10 points! ✅";
  } else {
    message.textContent = "Wrong answer! Better luck next time.";
  }

  questionIndex++;

  const nextButton = document.createElement("button");

  if (questionIndex < questions.length) {
    nextButton.textContent = "NEXT QUESTION";
    nextButton.onclick = displayQuestion;
  } else {
    nextButton.textContent = "FINISH QUIZ";
    nextButton.onclick = finishQuiz;
  }

  document.getElementById("choices").appendChild(nextButton);
}

function finishQuiz() {
  if (quizFinished) return;

  quizFinished = true;
  score += quizScore;

  if (quizScore === 50) {
    score += 20;
  }

  document.getElementById("question").textContent =
    "Quiz completed!";

  document.getElementById("questionNumber").textContent =
    "Your quiz score: " + quizScore + "/50";

  document.getElementById("choices").innerHTML = "";

  document.getElementById("quizMessage").textContent =
    quizScore === 50
      ? "Perfect score! +20 bonus points! 🏆"
      : "Nice try! Keep going!";

  updateScore();
}

function celebrate() {
  for (let i = 0; i < 80; i++) {
    const confetti = document.createElement("div");

    confetti.textContent = ["🎉", "✨", "🎊", "⭐"][
      Math.floor(Math.random() * 4)
    ];

    confetti.style.position = "fixed";
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.top = "-30px";
    confetti.style.fontSize = "22px";
    confetti.style.pointerEvents = "none";
    confetti.style.zIndex = "999";

    document.body.appendChild(confetti);

    const animation = confetti.animate([
      { transform: "translateY(0) rotate(0deg)", opacity: 1 },
      { transform: "translateY(110vh) rotate(720deg)", opacity: 0 }
    ], {
      duration: 2000 + Math.random() * 2000,
      easing: "ease-in"
    });

    animation.onfinish = () => confetti.remove();
  }
}
