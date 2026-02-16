// Main application logic

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initHandRankings();
  initQuiz();
});

// --- Navigation ---
function initNavigation() {
  const navButtons = document.querySelectorAll(".nav-btn");
  const sections = document.querySelectorAll(".section");

  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.section;

      navButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      sections.forEach((s) => {
        s.classList.remove("active");
        if (s.id === target) {
          s.classList.add("active");
        }
      });
    });
  });
}

// --- Hand Rankings ---
function initHandRankings() {
  const container = document.getElementById("hand-rankings-list");

  HAND_RANKINGS.forEach((hand, index) => {
    const item = document.createElement("div");
    item.className = "hand-rank-item";
    item.innerHTML = `
      <div class="hand-rank-header">
        <div class="hand-rank-number">${index + 1}</div>
        <div class="hand-rank-info">
          <h3>${hand.name}</h3>
          <p>${hand.description}</p>
        </div>
        <div class="hand-rank-arrow">&#9654;</div>
      </div>
      <div class="hand-rank-example">
        <p style="color: #8b949e; margin-bottom: 0.5rem;">${hand.detail}</p>
        <div class="example-cards"></div>
      </div>
    `;

    item.addEventListener("click", () => {
      const wasExpanded = item.classList.contains("expanded");

      // Collapse all
      container
        .querySelectorAll(".hand-rank-item")
        .forEach((i) => i.classList.remove("expanded"));

      if (!wasExpanded) {
        item.classList.add("expanded");
        const cardsContainer = item.querySelector(".example-cards");
        renderCards(hand.example, cardsContainer);
      }
    });

    container.appendChild(item);
  });
}

// --- Quiz ---
let currentQuestion = null;

function initQuiz() {
  const modeSelect = document.getElementById("quiz-mode-select");
  const quizArea = document.getElementById("quiz-area");
  const modeBtns = document.querySelectorAll(".quiz-mode-btn");
  const nextBtn = document.getElementById("quiz-next");
  const backBtn = document.getElementById("quiz-back");

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      QuizEngine.mode = btn.dataset.mode;
      QuizEngine.reset();
      modeSelect.classList.add("hidden");
      quizArea.classList.remove("hidden");
      showQuestion();
    });
  });

  nextBtn.addEventListener("click", () => {
    showQuestion();
  });

  backBtn.addEventListener("click", () => {
    quizArea.classList.add("hidden");
    modeSelect.classList.remove("hidden");
    updateScore();
  });
}

function showQuestion() {
  currentQuestion = QuizEngine.generateQuestion();
  QuizEngine.answered = false;

  const questionEl = document.getElementById("quiz-question");
  const cardsEl = document.getElementById("quiz-cards");
  const optionsEl = document.getElementById("quiz-options");
  const feedbackEl = document.getElementById("quiz-feedback");
  const nextBtn = document.getElementById("quiz-next");

  questionEl.textContent = currentQuestion.question;
  feedbackEl.classList.add("hidden");
  nextBtn.classList.add("hidden");
  cardsEl.innerHTML = "";
  optionsEl.innerHTML = "";

  if (currentQuestion.type === "rank") {
    renderCards(currentQuestion.cards, cardsEl);
  } else {
    // Compare mode - show two hands
    const handAGroup = document.createElement("div");
    handAGroup.className = "compare-hand-group";
    handAGroup.innerHTML = '<div class="hand-label">Hand A</div>';
    const handACards = document.createElement("div");
    handACards.className = "cards-row";
    renderCards(currentQuestion.handA.cards, handACards);
    handAGroup.appendChild(handACards);

    const vs = document.createElement("div");
    vs.className = "vs-divider";
    vs.textContent = "VS";

    const handBGroup = document.createElement("div");
    handBGroup.className = "compare-hand-group";
    handBGroup.innerHTML = '<div class="hand-label">Hand B</div>';
    const handBCards = document.createElement("div");
    handBCards.className = "cards-row";
    renderCards(currentQuestion.handB.cards, handBCards);
    handBGroup.appendChild(handBCards);

    cardsEl.appendChild(handAGroup);
    cardsEl.appendChild(vs);
    cardsEl.appendChild(handBGroup);
  }

  // Render options
  currentQuestion.options.forEach((option) => {
    const btn = document.createElement("button");
    btn.className = "quiz-option-btn";
    btn.textContent = option;
    btn.addEventListener("click", () => handleAnswer(option, btn));
    optionsEl.appendChild(btn);
  });

  updateScore();
}

function handleAnswer(selected, btnEl) {
  if (QuizEngine.answered) return;

  const isCorrect = QuizEngine.checkAnswer(
    selected,
    currentQuestion.correctAnswer
  );
  const feedbackEl = document.getElementById("quiz-feedback");
  const nextBtn = document.getElementById("quiz-next");

  // Highlight correct/wrong
  document.querySelectorAll(".quiz-option-btn").forEach((btn) => {
    btn.style.pointerEvents = "none";
    if (btn.textContent === currentQuestion.correctAnswer) {
      btn.classList.add("correct");
    }
  });

  if (!isCorrect) {
    btnEl.classList.add("wrong");
  }

  feedbackEl.classList.remove("hidden", "correct", "wrong");
  if (isCorrect) {
    feedbackEl.classList.add("correct");
    feedbackEl.textContent = `Correct! ${currentQuestion.explanation}`;
  } else {
    feedbackEl.classList.add("wrong");
    feedbackEl.textContent = `Wrong. The answer is ${currentQuestion.correctAnswer}. ${currentQuestion.explanation}`;
  }

  nextBtn.classList.remove("hidden");
  updateScore();
}

function updateScore() {
  document.getElementById("score-correct").textContent =
    QuizEngine.score.correct;
  document.getElementById("score-total").textContent = QuizEngine.score.total;
}
