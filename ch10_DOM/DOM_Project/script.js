// --- Data: quotes and color palette ---
const QUOTES = [
  { text: "Do small things with great love.", author: "Mother Teresa" },
  { text: "Simplicity is the glory of expression.", author: "Walt Whitman" },
  {
    text: "Code is like humor. When you have to explain it, it’s bad.",
    author: "Cory House",
  },
  {
    text: "The shorter way to do many things is to only do one thing at a time.",
    author: "Samuel Smiles",
  },
  {
    text: "Curiosity is the wick in the candle of learning.",
    author: "William Arthur Ward",
  },
  {
    text: "First, solve the problem. Then, write the code.",
    author: "John Johnson",
  },
  {
    text: "A little progress each day adds up to big results.",
    author: "Satya N.",
  },
  { text: "Design is intelligence made visible.", author: "Alina Wheeler" },
];

// palette of colors used to generate gradients
const COLORS = [
  "#FF6B6B",
  "#4ECDC4",
  "#556270",
  "#C7F464",
  "#FF9F1C",
  "#6A82FB",
  "#FBD786",
  "#2BC0E4",
];

// --- DOM references ---
const quoteEl = document.getElementById("quote");
const authorEl = document.getElementById("author");
const newQuoteBtn = document.getElementById("newQuoteBtn");
const copyBtn = document.getElementById("copyBtn");

// helper: random integer [0, max)
function rand(max) {
  return Math.floor(Math.random() * max);
}

// fade out, update, then fade back in
function animateTextUpdate(newText, newAuthor) {
  quoteEl.classList.remove("fade-in");
  quoteEl.classList.add("fade-out");
  authorEl.classList.remove("fade-in");
  authorEl.classList.add("fade-out");

  setTimeout(() => {
    quoteEl.textContent = newText;
    authorEl.textContent = newAuthor ? `— ${newAuthor}` : "";
    quoteEl.classList.remove("fade-out");
    quoteEl.classList.add("fade-in");
    authorEl.classList.remove("fade-out");
    authorEl.classList.add("fade-in");
  }, 220);
}

// set a random gradient background
function applyRandomBackground() {
  const c1 = COLORS[rand(COLORS.length)];
  let c2 = COLORS[rand(COLORS.length)];
  while (c2 === c1) c2 = COLORS[rand(COLORS.length)];
  document.body.style.background = `linear-gradient(135deg, ${c1}, ${c2})`;
}

// show a new random quote
function showNewQuote() {
  const q = QUOTES[rand(QUOTES.length)];
  applyRandomBackground();
  animateTextUpdate(q.text, q.author);
}

// copy current quote to clipboard
async function copyCurrentQuote() {
  const text = `${quoteEl.textContent} ${authorEl.textContent}`.trim();
  try {
    await navigator.clipboard.writeText(text);
    copyBtn.textContent = "Copied!";
    setTimeout(() => (copyBtn.textContent = "Copy"), 1200);
  } catch (err) {
    window.prompt("Copy the quote below (Ctrl+C / Cmd+C):", text);
  }
}

// --- event listeners ---
newQuoteBtn.addEventListener("click", showNewQuote);
copyBtn.addEventListener("click", copyCurrentQuote);
window.addEventListener("keydown", (e) => {
  if (e.key.toLowerCase() === "n") showNewQuote();
});

// initial load
document.addEventListener("DOMContentLoaded", showNewQuote);
