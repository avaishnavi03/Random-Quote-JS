const quotes = [
  "Believe in yourself!",
  "Keep going, you can do it!",
  "Every day is a new chance.",
  "Stay positive and strong.",
  "Dream big, work hard."
];

function showRandomQuote() {
  document.getElementById("finalquote").innerText =
    quotes[Math.floor(Math.random() * quotes.length)];
}

document.getElementById("genquote").addEventListener("click", showRandomQuote);

