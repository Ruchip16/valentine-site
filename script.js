const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");

const messages = [
  "Yay! I knew you'd say yes 💖",
  "Best. Valentine. Ever. 💘",
  "You made my day! 💕",
];

let noMoves = 0;

function moveNoButton() {
  const maxShift = 120 + noMoves * 10;
  const x = Math.round((Math.random() - 0.5) * maxShift);
  const y = Math.round((Math.random() - 0.5) * maxShift);
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
  noMoves += 1;

  if (noMoves >= 6) {
    noBtn.textContent = "Please? 🥺";
  }
}

yesBtn.addEventListener("click", () => {
  const pick = messages[Math.floor(Math.random() * messages.length)];
  message.textContent = pick;
  yesBtn.textContent = "Yes!!";
  noBtn.style.transform = "translate(0, 0)";
});

noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("click", moveNoButton);
