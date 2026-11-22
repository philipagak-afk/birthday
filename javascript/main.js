// ============================================
// BIRTHDAY LEVEL-UP — MAIN JS
// ============================================

document.addEventListener("DOMContentLoaded", () => {
    const startScreen = document.getElementById("startScreen");
    const levelUp = document.getElementById("levelUp");
    const mainContent = document.getElementById("mainContent");
    const startBtn = document.getElementById("startBtn");
    const continueBtn = document.getElementById("continueBtn");
    const confettiContainer = document.getElementById("confettiContainer");

    // --------------------------------------------
    // START BUTTON → show Level Up screen
    // --------------------------------------------
    startBtn.addEventListener("click", () => {
        startScreen.classList.add("hidden");
        levelUp.classList.remove("hidden");

        // Small confetti burst when level-up appears
        launchConfetti(40);
    });

    // --------------------------------------------
    // CONTINUE BUTTON → reveal main birthday content
    // --------------------------------------------
    continueBtn.addEventListener("click", () => {
        levelUp.classList.add("hidden");
        mainContent.classList.remove("hidden");

        // Bigger confetti celebration
        launchConfetti(120);

        // Smooth scroll to top of main content
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // --------------------------------------------
    // CONFETTI SYSTEM
    // --------------------------------------------
    function launchConfetti(amount = 80) {
        const colors = ["#ff2b2b", "#ff7a00", "#ffffff", "#ff4d4d", "#ffaa00"];

        for (let i = 0; i < amount; i++) {
            const confetti = document.createElement("div");
            confetti.classList.add("confetti");

            // Random horizontal start position
            confetti.style.left = Math.random() * 100 + "vw";

            // Random size
            const size = Math.random() * 8 + 6;
            confetti.style.width = size + "px";
            confetti.style.height = size + "px";

            // Random color
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

            // Random shape (square or circle)
            confetti.style.borderRadius = Math.random() > 0.5 ? "50%" : "0";

            // Random fall duration & delay
            const duration = Math.random() * 2.5 + 2.5; // 2.5 – 5s
            const delay = Math.random() * 0.8;

            confetti.style.animation = `fall ${duration}s linear ${delay}s forwards`;

            confettiContainer.appendChild(confetti);

            // Clean up after animation ends
            setTimeout(() => {
                confetti.remove();
            }, (duration + delay) * 1000 + 100);
        }
    }

    // Add the falling animation keyframes dynamically
    // (keeps everything self-contained in the JS file)
    const style = document.createElement("style");
    style.textContent = `
        @keyframes fall {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translateY(110vh) rotate(720deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});