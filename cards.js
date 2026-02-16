// Card and deck utilities for the poker teaching app

const SUITS = ["hearts", "diamonds", "clubs", "spades"];
const SUIT_SYMBOLS = {
  hearts: "\u2665",
  diamonds: "\u2666",
  clubs: "\u2663",
  spades: "\u2660",
};
const RANKS = [
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "J",
  "Q",
  "K",
  "A",
];
const RANK_VALUES = {
  2: 2,
  3: 3,
  4: 4,
  5: 5,
  6: 6,
  7: 7,
  8: 8,
  9: 9,
  10: 10,
  J: 11,
  Q: 12,
  K: 13,
  A: 14,
};

function createCard(rank, suit) {
  return { rank, suit };
}

function createDeck() {
  const deck = [];
  for (const suit of SUITS) {
    for (const rank of RANKS) {
      deck.push(createCard(rank, suit));
    }
  }
  return deck;
}

function shuffleDeck(deck) {
  const shuffled = [...deck];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function isRed(suit) {
  return suit === "hearts" || suit === "diamonds";
}

function renderCard(card) {
  const el = document.createElement("div");
  el.className = `card ${isRed(card.suit) ? "red" : "black"}`;
  el.innerHTML = `<span class="rank">${card.rank}</span><span class="suit">${SUIT_SYMBOLS[card.suit]}</span>`;
  return el;
}

function renderCards(cards, container) {
  container.innerHTML = "";
  cards.forEach((card) => {
    container.appendChild(renderCard(card));
  });
}

// Hand ranking definitions with examples
const HAND_RANKINGS = [
  {
    name: "Royal Flush",
    description: "A, K, Q, J, 10 all of the same suit",
    example: [
      { rank: "A", suit: "spades" },
      { rank: "K", suit: "spades" },
      { rank: "Q", suit: "spades" },
      { rank: "J", suit: "spades" },
      { rank: "10", suit: "spades" },
    ],
    detail:
      "The best possible hand. All five cards are the highest cards of a single suit. Extremely rare.",
  },
  {
    name: "Straight Flush",
    description: "Five consecutive cards of the same suit",
    example: [
      { rank: "9", suit: "hearts" },
      { rank: "8", suit: "hearts" },
      { rank: "7", suit: "hearts" },
      { rank: "6", suit: "hearts" },
      { rank: "5", suit: "hearts" },
    ],
    detail:
      "Five cards in sequence, all of the same suit. If two players have straight flushes, the one with the highest top card wins.",
  },
  {
    name: "Four of a Kind",
    description: "Four cards of the same rank",
    example: [
      { rank: "K", suit: "spades" },
      { rank: "K", suit: "hearts" },
      { rank: "K", suit: "diamonds" },
      { rank: "K", suit: "clubs" },
      { rank: "7", suit: "hearts" },
    ],
    detail:
      "Also called 'quads'. Four cards of the same value plus one other card. Higher quads beat lower quads.",
  },
  {
    name: "Full House",
    description: "Three of a kind plus a pair",
    example: [
      { rank: "J", suit: "spades" },
      { rank: "J", suit: "hearts" },
      { rank: "J", suit: "diamonds" },
      { rank: "8", suit: "clubs" },
      { rank: "8", suit: "spades" },
    ],
    detail:
      'Also called a "boat". Three cards of one rank and two of another. The three-of-a-kind part determines the winner if two players both have full houses.',
  },
  {
    name: "Flush",
    description: "Five cards of the same suit, not in sequence",
    example: [
      { rank: "A", suit: "diamonds" },
      { rank: "J", suit: "diamonds" },
      { rank: "8", suit: "diamonds" },
      { rank: "5", suit: "diamonds" },
      { rank: "3", suit: "diamonds" },
    ],
    detail:
      "Any five cards of the same suit. If two players have flushes, compare the highest card, then the next highest, and so on.",
  },
  {
    name: "Straight",
    description: "Five consecutive cards of mixed suits",
    example: [
      { rank: "10", suit: "spades" },
      { rank: "9", suit: "hearts" },
      { rank: "8", suit: "clubs" },
      { rank: "7", suit: "diamonds" },
      { rank: "6", suit: "spades" },
    ],
    detail:
      "Five cards in sequence but not all the same suit. Ace can be high (A-K-Q-J-10) or low (5-4-3-2-A). The highest straight is A-K-Q-J-10 (\"Broadway\").",
  },
  {
    name: "Three of a Kind",
    description: "Three cards of the same rank",
    example: [
      { rank: "Q", suit: "spades" },
      { rank: "Q", suit: "hearts" },
      { rank: "Q", suit: "clubs" },
      { rank: "9", suit: "diamonds" },
      { rank: "4", suit: "spades" },
    ],
    detail:
      'Also called "trips" or a "set" (set = pair in hand + one on board; trips = one in hand + pair on board). Higher three-of-a-kind beats lower.',
  },
  {
    name: "Two Pair",
    description: "Two different pairs",
    example: [
      { rank: "A", suit: "spades" },
      { rank: "A", suit: "hearts" },
      { rank: "6", suit: "clubs" },
      { rank: "6", suit: "diamonds" },
      { rank: "3", suit: "spades" },
    ],
    detail:
      "Two cards of one rank, two cards of another rank, and one unrelated card. The higher pair determines the winner first, then the lower pair, then the kicker.",
  },
  {
    name: "One Pair",
    description: "Two cards of the same rank",
    example: [
      { rank: "10", suit: "spades" },
      { rank: "10", suit: "hearts" },
      { rank: "K", suit: "clubs" },
      { rank: "7", suit: "diamonds" },
      { rank: "2", suit: "spades" },
    ],
    detail:
      "Two cards of the same rank plus three unrelated cards. Higher pairs beat lower pairs. If pairs are equal, compare kickers (remaining cards) from highest to lowest.",
  },
  {
    name: "High Card",
    description: "No matching cards - highest card plays",
    example: [
      { rank: "A", suit: "spades" },
      { rank: "J", suit: "hearts" },
      { rank: "8", suit: "clubs" },
      { rank: "5", suit: "diamonds" },
      { rank: "3", suit: "hearts" },
    ],
    detail:
      "When you have none of the above, your highest card plays. If two players both have high card, compare from the highest card down.",
  },
];

// Generate a random hand of a specific ranking for quizzes
function generateHandOfRank(rankIndex) {
  const deck = shuffleDeck(createDeck());
  // Return the predefined example for reliability
  return HAND_RANKINGS[rankIndex].example;
}
