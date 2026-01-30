// Minimal sample list — expand this with the full CompTIA A+ acronym list.
const acronyms = [
  {
    acronym: "AAA",
    words: ["Authentication", "Authorization", "Accounting"],
  },
  {
    acronym: "AC",
    words: ["Alternating", "Current"],
  },
  {
    acronym: "ACL",
    words: ["Access", "Control", "List"],
  },
  {
    acronym: "APIPA",
    words: ["Automatic", "Private", "Internet", "Protocol", "Addressing"],
  },
  {
    acronym: "BIOS",
    words: ["Basic", "Input", "Output", "System"],
  },
  {
    acronym: "BYOD",
    words: ["Bring", "Your", "Own", "Device"],
  },
  // ...add the rest here
];

let current = null;
let missingIndex = null;
let score = { correct: 0, total: 0 };

const acronymEl = document.getElementById("acronym");
const defPrefixEl = document.getElementById("definition-prefix");
const defSuffixEl = document.getElementById("definition-suffix");
const inputEl = document.getElementById("missing-word");
const feedbackEl = document.getElementById("feedback");
const scoreEl = document.getElementById("score");
const checkBtn = document.getElementById("check-btn");
const nextBtn = document.getElementById("next-btn");

function pickRandomAcronym() {
  const idx = Math.floor(Math.random() * acronyms.length);
  return acronyms[idx];
}

function pickMissingIndex(words) {
  if (words.length === 1) return 0;
  return Math.floor(Math.random() * words.length);
}

function renderNewCard() {
  current = pickRandomAcronym();
  missingIndex = pickMissingIndex(current.words);

  acronymEl.textContent = current.acronym;

  const before = current.words.slice(0, missingIndex).join(", ");
  const after = current.words.slice(missingIndex + 1).join(", ");

  defPrefixEl.textContent = before ? before + ", " : "";
  defSuffixEl.textContent = after ? ", " + after : "";

  inputEl.value = "";
  inputEl.focus();

  feedbackEl.textContent = "";
  feedbackEl.className = "";
  updateScore();
}

function normalize(str) {
  return str.trim().toLowerCase();
}

function checkAnswer() {
  if (!current) return;

  const user = normalize(inputEl.value);
  const correctWord = current.words[missingIndex];
  const correctNorm = normalize(correctWord);

  score.total++;

  if (user && user === correctNorm) {
    score.correct++;
    feedbackEl.textContent = `Correct! "${correctWord}" is the missing word.`;
    feedbackEl.className = "correct";
  } else {
    feedbackEl.textContent = `Not quite. The correct word was "${correctWord}".`;
    feedbackEl.className = "incorrect";
  }

  updateScore();
}

function updateScore() {
  if (score.total === 0) {
    scoreEl.textContent = "Score: 0 / 0";
    return;
  }
  const pct = ((score.correct / score.total) * 100).toFixed(1);
  scoreEl.textContent = `Score: ${score.correct} / ${score.total} (${pct}%)`;
}

// Event wiring
checkBtn.addEventListener("click", checkAnswer);
nextBtn.addEventListener("click", renderNewCard);

inputEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    checkAnswer();
  }
});

// Initial render
renderNewCard();
