let randomquotes = [
  "Believe in yourself",
  "Consistency beats talent",
  "Dream big start small",
  "Stay curious",
];

function generatequote() {
  let randomIndex = Math.floor(Math.random() * randomquotes.length);
  document.getElementById("quote").innerHTML = randomquotes[randomIndex];
}
