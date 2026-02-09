const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");
const heartsContainer = document.getElementById("hearts");

let scale = 1;

if (noBtn && yesBtn) {
  // Make Yes bigger when No is clicked or moves
  const increaseScale = () => {
    scale += 0.18;
    yesBtn.style.transform = `scale(${scale})`;
  };

  noBtn.addEventListener("click", increaseScale);

  // Make No button run away (desktop + mobile)
  function moveNoButton() {
    const maxX = window.innerWidth - noBtn.offsetWidth - 20;
    const maxY = window.innerHeight - noBtn.offsetHeight - 20;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.position = "fixed";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
    
    // Make Yes bigger each time No changes location
    increaseScale();
  }

  noBtn.addEventListener("mouseenter", moveNoButton);
  noBtn.addEventListener("touchstart", moveNoButton);
}

if (yesBtn) {
  // Show message when Yes is clicked
  yesBtn.addEventListener("click", () => {
    if (noBtn) noBtn.style.display = "none";
    window.location.href = "success.html";
  });
}

// Floating hearts generator
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "💖";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = 5 + Math.random() * 3 + "s";
  heart.style.fontSize = 18 + Math.random() * 20 + "px";

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 7000);
}

setInterval(createHeart, 600);
