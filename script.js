// ==================================
// SABEEHA'S BIRTHDAY SURPRISE
// ==================================

// PASSWORD
const SECRET_PASSWORD = "pagal";

// PASSWORD CHECK
function checkPassword() {
    const enteredPassword =
        document.getElementById("passwordInput").value
        .trim()
        .toLowerCase();

    const error = document.getElementById("passwordError");

    if (enteredPassword === SECRET_PASSWORD) {
        error.textContent = "";
        showScreen("welcomeScreen");
        createConfetti();
    } else {
        error.textContent =
            "Oops! That's not the secret nickname. Try again! 💗";

        document.getElementById("passwordInput").value = "";
    }
}

// ENTER KEY SUPPORT
document.getElementById("passwordInput")
    .addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            checkPassword();
        }
    });


// SCREEN NAVIGATION
function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// GIFT BOXES
function openGift(number) {
    const message = document.getElementById("giftMessage");

    const gifts = {
        1: "💌 A little reminder: Tum khushiyan, mohabbat, izzat aur zindagi ki har khoobsurat cheez deserve karti ho Pagal. Keep shining, Sabeeha!",
        2: "🧸 Tumhara birthday mission hai: Aaj kam az kam 100 baar muskurana, har chhoti se chhoti khushi ko enjoy karna, aur haan, cake khana bilkul mat bhoolna! 🎂❤️",
        3: "🌸 Tumhari zindagi ka har naya safar khoobsurat mauqay, pur-sukoon din aur hamesha yaad rehne wali khushiyon se bhara ho. Janam din bohat bohat mubarak! ❤️"
    };

    message.innerHTML = gifts[number];
    message.classList.remove("hidden");

    createConfetti();
}


// MINI GAME
let gameAnswered = false;

function answerQuestion(isCorrect) {
    const result = document.getElementById("gameResult");

    if (gameAnswered) {
        result.textContent =
            "Arey Ap na sahi jawab dia ha Ab aga jawo aur b bhut kuch ha aga! 💗";
        return;
    }

    if (isCorrect) {
        result.textContent =
            "Exactly! The people who care about us make every moment special. You deserve so much love! 💕";

        gameAnswered = true;
        createConfetti();
    } else {
        result.textContent =
            "ya bhi khoobsurat hai! Lekin ek aur cheez hai jo is se bhi zyada khaas hai. Chalo, ek aur jawab select kro! 🌸";
    }
}


// MUSIC CONTROL
const music = document.getElementById("birthdayMusic");
const musicBtn = document.getElementById("musicBtn");

async function toggleMusic() {
    if (music.paused) {
        try {
            await music.play();
            musicBtn.textContent = "⏸ Pause Music";
        } catch (error) {
            musicBtn.textContent = "🎵 Music unavailable";
        }
    } else {
        music.pause();
        musicBtn.textContent = "🎵 Play Music";
    }
}


// FLOATING HEARTS
function createHeart() {
    const container = document.getElementById("floatingHearts");
    const heart = document.createElement("span");

    heart.className = "heart";
    heart.textContent = ["💗", "💕", "🌸", "♡", "✨"][
        Math.floor(Math.random() * 5)
    ];

    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (12 + Math.random() * 18) + "px";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    container.appendChild(heart);

    setTimeout(() => heart.remove(), 10000);
}

setInterval(createHeart, 900);


// CONFETTI EFFECT
function createConfetti() {
    const symbols = ["💗", "✨", "🌸", "🎉", "💕"];

    for (let i = 0; i < 35; i++) {
        const piece = document.createElement("span");

        piece.className = "confetti-piece";
        piece.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        piece.style.left = Math.random() * 100 + "vw";
        piece.style.fontSize = (12 + Math.random() * 18) + "px";
        piece.style.animationDuration =
            (2 + Math.random() * 2) + "s";

        document.body.appendChild(piece);

        setTimeout(() => piece.remove(), 4500);
    }
}


// GRAND FINALE
function celebrate() {
    createConfetti();

    const cake = document.querySelector(".cake");
    cake.style.transform = "scale(1.2)";

    setTimeout(() => {
        cake.style.transform = "";
    }, 500);
}

let cakeHasBeenCut = false;

function cutCake() {

    if (cakeHasBeenCut) return;

    cakeHasBeenCut = true;

    const cake = document.getElementById("cakeWrapper");
    const knife = document.getElementById("cakeKnife");
    const flame = document.getElementById("candleFlame");

    const message = document.getElementById("cakeMessage");
    const cutButton = document.getElementById("cutCakeBtn");
    const celebrateButton = document.getElementById("celebrateBtn");

    // Animate knife
    knife.classList.add("cutting");

    message.textContent = "Cutting your special cake... 🎂";

    setTimeout(() => {

        // Split cake into two pieces
        cake.classList.add("cut");

        // Blow out candle
        flame.style.opacity = "0";

        message.textContent =
            "Hayyee Lewaanay! You cut your beautiful birthday cake! 💗";

        cutButton.classList.add("hidden");
        celebrateButton.classList.remove("hidden");

        createConfetti();

    }, 900);
}

function celebrate() {

    createConfetti();

    document.getElementById("finalBirthdayMessage")
        .classList.remove("hidden");

    document.getElementById("cakeMessage")
        .textContent =
        "Happy Birthday, Sabeeha Umar! 🎂💕";

    document.getElementById("celebrateBtn")
        .textContent = "🎉 More Celebration!";
}