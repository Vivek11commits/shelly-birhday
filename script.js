
const startBtn = document.getElementById("startBtn");
const cutBtn = document.getElementById("cutBtn");

const timer = document.getElementById("timer");
const cake = document.getElementById("cake");

const birthdaySong = document.getElementById("birthdaySong");

// Music settings
birthdaySong.volume = 0.7;

// Screen change
function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");
}

// Floating hearts
function createHearts() {
    const container = document.getElementById("hearts");

    setInterval(() => {
        const heart = document.createElement("div");

        heart.className = "heart";

        heart.innerHTML = ["💗", "💕", "🌸", "✨", "💖"][
            Math.floor(Math.random() * 5)
        ];

        heart.style.left = Math.random() * 100 + "%";
        heart.style.animationDuration =
            (6 + Math.random() * 5) + "s";

        container.appendChild(heart);

        setTimeout(() => heart.remove(), 11000);

    }, 700);
}

// Confetti
function createConfetti() {
    const container = document.getElementById("confetti");

    const colors = [
        "#ff4d94",
        "#e8b44a",
        "#ffffff",
        "#ffb6d5"
    ];

    for (let i = 0; i < 100; i++) {
        const piece = document.createElement("div");

        piece.className = "confetti";

        piece.style.left = Math.random() * 100 + "%";

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDelay =
            Math.random() * 2 + "s";

        piece.style.animationDuration =
            (3 + Math.random() * 3) + "s";

        container.appendChild(piece);

        setTimeout(() => piece.remove(), 6500);
    }
}

// Start surprise and birthday song
startBtn.addEventListener("click", async () => {

    startBtn.disabled = true;
    startBtn.textContent = "Starting Surprise... 💗";

    try {
        birthdaySong.currentTime = 0;
        await birthdaySong.play();

        startCountdown();

    } catch (error) {

        console.error("Music playback error:", error);

        alert("Music could not play. Please check your MP3 file.");

        startBtn.disabled = false;
        startBtn.textContent = "Open Your Surprise 💗";
    }
});

// Countdown
function startCountdown() {

    showScreen("countdownScreen");

    let count = 10;

    timer.textContent = count;

    const countdown = setInterval(() => {

        count--;

        timer.textContent = count;

        if (count <= 0) {

            clearInterval(countdown);

            showBirthdayWish();
        }

    }, 1000);
}

// Birthday wish
function showBirthdayWish() {

    showScreen("wishScreen");

    createConfetti();

    setTimeout(() => {
        showCake();
    }, 5000);
}

// Cake screen
function showCake() {

    showScreen("cakeScreen");

    createConfetti();
}

// Cake cutting
cutBtn.addEventListener("click", () => {

    if (cake.classList.contains("cut")) return;

    cake.classList.add("cut");

    document.getElementById("cakeText").textContent =
        "Yay! The cake is cut! Happy Birthday Shelly! 🎉";

    cutBtn.disabled = true;

    cutBtn.textContent = "Cake Cut! 💗";

    createConfetti();

    setTimeout(() => {
        showFinalMessage();
    }, 3000);
});

// Final message
function showFinalMessage() {

    showScreen("finalScreen");

    createConfetti();
}

// Background effects
createHearts();
