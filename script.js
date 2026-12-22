const music = new Audio("music/Ragheb – Pedar.mp3");
const giftBox = document.querySelector(".gift-box");
const gift = document.querySelector(".gift");

let count = 0;

giftBox.addEventListener("click", () => {
  count++;

  if (count === 1) {
    giftBox.classList.add("open");
  }

  if (count === 2) {
    music.play();

    gift.classList.add("show");
    for (let i = 0; i < 200; i++) {
      const s = document.createElement("span");
      s.style.left = Math.random() * 110 + "vw";
      s.style.animationDelay = Math.random() * 5 + "s";
      s.style.background = colors[i % colors.length];
      confetti.appendChild(s);
    }
  }
});

const card = document.getElementById("card");
const flipBtn = document.getElementById("flipBtn");
const front = document.querySelector(".card .front");
const back = document.querySelector(".card .back");
const confetti = document.getElementById("confetti");
const colors = [
  "#d4af37",
  "#ffffff",
  "#2d67e2",
  "#ca1a1a",
  "#83ce0c",
  "#ce0c94",
];
let number = 0;
flipBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  card.classList.add("flip");
});
