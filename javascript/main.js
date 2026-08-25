// ==========================================
// GET ELEMENTS
// ==========================================

const startBtn = document.getElementById("startBtn");
const continueBtn = document.getElementById("continueBtn");

const startScreen = document.getElementById("startScreen");
const levelUp = document.getElementById("levelUp");
const mainContent = document.getElementById("mainContent");

const confettiContainer =
    document.getElementById("confettiContainer");


// ==========================================
// START MISSION
// ==========================================

startBtn.addEventListener("click", () => {

    // Hide start screen
    startScreen.classList.add("hidden");

    // Show level-up screen
    levelUp.classList.remove("hidden");

    // Start confetti
    createConfetti();

});


// ==========================================
// CONTINUE TO BIRTHDAY
// ==========================================

continueBtn.addEventListener("click", () => {

    // Hide level-up screen
    levelUp.classList.add("hidden");

    // Show main content
    mainContent.classList.remove("hidden");

    // Scroll to top
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // More confetti
    createConfetti();

});


// ==========================================
// CONFETTI
// ==========================================

function createConfetti() {

    const symbols = [
        "🎉",
        "🔥",
        "⭐",
        "🎮",
        "🏆",
        "🎂"
    ];

    for (let i = 0; i < 70; i++) {

        const piece = document.createElement("div");

        piece.classList.add("confetti");

        piece.innerText =
            symbols[Math.floor(Math.random() * symbols.length)];

        // Random position
        piece.style.left =
            Math.random() * 100 + "vw";

        // Random size
        piece.style.fontSize =
            Math.random() * 15 + 10 + "px";

        // Add to page
        confettiContainer.appendChild(piece);


        // Animation
        const animation = piece.animate(

            [
                {
                    transform:
                        "translateY(0) rotate(0deg)",
                    opacity: 1
                },

                {
                    transform:
                        `translateY(110vh) rotate(720deg)`,
                    opacity: 0
                }
            ],

            {
                duration:
                    Math.random() * 3000 + 3000,

                easing: "linear"
            }

        );


        // Remove after animation
        animation.onfinish = () => {
            piece.remove();
        };

    }

}