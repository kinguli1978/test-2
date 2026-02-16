// Quiz engine for the poker teaching app

const QuizEngine = {
  mode: null, // "rank" or "compare"
  score: { correct: 0, total: 0 },
  currentAnswer: null,
  answered: false,

  reset() {
    this.score = { correct: 0, total: 0 };
    this.answered = false;
    this.currentAnswer = null;
  },

  // Generate a "Name That Hand" question
  generateRankQuestion() {
    const handIndex = Math.floor(Math.random() * HAND_RANKINGS.length);
    const hand = HAND_RANKINGS[handIndex];
    const correctAnswer = hand.name;

    // Pick 3 wrong answers
    const wrongIndices = [];
    while (wrongIndices.length < 3) {
      const idx = Math.floor(Math.random() * HAND_RANKINGS.length);
      if (idx !== handIndex && !wrongIndices.includes(idx)) {
        wrongIndices.push(idx);
      }
    }

    const options = [
      correctAnswer,
      ...wrongIndices.map((i) => HAND_RANKINGS[i].name),
    ];
    // Shuffle options
    for (let i = options.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [options[i], options[j]] = [options[j], options[i]];
    }

    return {
      type: "rank",
      question: "What hand is this?",
      cards: hand.example,
      options: options,
      correctAnswer: correctAnswer,
      explanation: hand.description,
    };
  },

  // Generate a "Which Hand Wins?" question
  generateCompareQuestion() {
    // Pick two different hand rankings
    let idx1 = Math.floor(Math.random() * HAND_RANKINGS.length);
    let idx2;
    do {
      idx2 = Math.floor(Math.random() * HAND_RANKINGS.length);
    } while (idx2 === idx1);

    const hand1 = HAND_RANKINGS[idx1];
    const hand2 = HAND_RANKINGS[idx2];

    // Lower index = better hand
    const winnerName = idx1 < idx2 ? "Hand A" : "Hand B";
    const winnerHand = idx1 < idx2 ? hand1.name : hand2.name;
    const loserHand = idx1 < idx2 ? hand2.name : hand1.name;

    return {
      type: "compare",
      question: "Which hand wins?",
      handA: { cards: hand1.example, name: hand1.name },
      handB: { cards: hand2.example, name: hand2.name },
      options: ["Hand A", "Hand B"],
      correctAnswer: winnerName,
      explanation: `${winnerHand} beats ${loserHand}`,
    };
  },

  generateQuestion() {
    if (this.mode === "rank") {
      return this.generateRankQuestion();
    } else {
      return this.generateCompareQuestion();
    }
  },

  checkAnswer(selected, correct) {
    this.score.total++;
    const isCorrect = selected === correct;
    if (isCorrect) {
      this.score.correct++;
    }
    this.answered = true;
    return isCorrect;
  },
};
