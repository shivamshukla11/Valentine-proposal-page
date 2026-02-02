const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

/* No button runs away */
noBtn.addEventListener("mouseenter", () => {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;

  noBtn.style.transition = "transform 0.3s ease";
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

/* Yes button confetti + message */
yesBtn.addEventListener("click", () => {
  confetti({
    particleCount: 180,
    spread: 90,
    origin: { y: 0.6 }
  });

  document.querySelector(".card").innerHTML = `
    <h2>💖 Yayyy! 💖</h2>
    <p>You are all I ever wanted and I’m so glad you are mine.</p>
    <p> Wishing the sweetest, happiest day to my forever Valentine!</p>
    <p>Happy Valentine’s 💘</p>
  `;
});
