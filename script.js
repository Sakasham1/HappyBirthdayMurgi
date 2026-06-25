/* ==============================
   FLOATING BALLOONS
============================== */

const balloonContainer = document.getElementById("balloons");

const balloonColors = [
    "red",
    "blue",
    "green",
    "yellow",
    "pink",
    "purple"
];

function createBalloon() {

    if (!balloonContainer) return;

    const balloon = document.createElement("div");

    balloon.className = "balloon " +
        balloonColors[Math.floor(Math.random() * balloonColors.length)];

    balloon.style.left = Math.random() * 100 + "%";

    balloon.style.animationDuration =
        (8 + Math.random() * 8) + "s";

    balloon.style.transform =
        `scale(${0.6 + Math.random()})`;

    balloonContainer.appendChild(balloon);

    setTimeout(() => {

        balloon.remove();

    }, 16000);

}

setInterval(createBalloon, 300);



/* ==============================
   FLOATING HEARTS
============================== */

const heartContainer = document.getElementById("hearts");

function createHeart() {

    if (!heartContainer) return;

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.animationDuration =
        (5 + Math.random() * 4) + "s";

    heart.style.fontSize =
        (18 + Math.random() * 25) + "px";

    heartContainer.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 9000);

}

setInterval(createHeart, 600);



/* ==============================
   SPARKLES
============================== */

function createSparkle() {

    const sparkle = document.createElement("div");

    sparkle.className = "sparkle";

    sparkle.style.left = Math.random() * 100 + "%";

    sparkle.style.top = Math.random() * 100 + "%";

    sparkle.style.animationDuration =
        (1 + Math.random() * 2) + "s";

    document.body.appendChild(sparkle);

    setTimeout(() => {

        sparkle.remove();

    }, 2500);

}

setInterval(createSparkle, 250);


/* ==============================
   CAKE REDIRECT
============================== */

const cakeImage = document.getElementById("cake");

const cakeMusic = document.getElementById("music");

if (cakeImage) {

    cakeImage.addEventListener("click", () => {

        cakeImage.classList.add("cut");

        if (cakeMusic) {

            cakeMusic.play().catch(() => {});

        }

        setTimeout(() => {

            window.location.href = "surprise.html";

        }, 3500);

    });

}



/* ==============================
   CONFETTI
============================== */

const confettiCanvas = document.getElementById("confetti");

if (confettiCanvas) {

    const ctx = confettiCanvas.getContext("2d");

    function resizeCanvas() {

        confettiCanvas.width = window.innerWidth;

        confettiCanvas.height = window.innerHeight;

    }

    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    let confetti = [];

    for (let i = 0; i < 180; i++) {

        confetti.push({

            x: Math.random() * confettiCanvas.width,

            y: Math.random() * confettiCanvas.height,

            r: Math.random() * 6 + 2,

            dx: Math.random() * 2 - 1,

            dy: Math.random() * 4 + 2,

            color: `hsl(${Math.random() * 360},100%,60%)`

        });

    }

    function drawConfetti() {

        ctx.clearRect(0, 0,
            confettiCanvas.width,
            confettiCanvas.height);

        confetti.forEach(c => {

            ctx.fillStyle = c.color;

            ctx.beginPath();

            ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);

            ctx.fill();

            c.y += c.dy;

            c.x += c.dx;

            if (c.y > confettiCanvas.height) {

                c.y = -10;

                c.x = Math.random() * confettiCanvas.width;

            }

        });

        requestAnimationFrame(drawConfetti);

    }

    drawConfetti();

}



/* ==============================
   FIREWORKS
============================== */

const fireCanvas = document.getElementById("fireworks");

if (fireCanvas) {

    const ctx2 = fireCanvas.getContext("2d");

    function resizeFire() {

        fireCanvas.width = window.innerWidth;

        fireCanvas.height = window.innerHeight;

    }

    resizeFire();

    window.addEventListener("resize", resizeFire);

    function firework() {

        let x = Math.random() * fireCanvas.width;

        let y = Math.random() * fireCanvas.height / 2;

        let radius = 2;

        let max = 70;

        let hue = Math.random() * 360;

        function explode() {

            ctx2.clearRect(0,0,
                fireCanvas.width,
                fireCanvas.height);

            for (let i = 0; i < 100; i++) {

                let angle =
                    Math.random() * Math.PI * 2;

                let dist =
                    Math.random() * max;

                ctx2.beginPath();

                ctx2.arc(

                    x + Math.cos(angle) * dist,

                    y + Math.sin(angle) * dist,

                    radius,

                    0,

                    Math.PI * 2

                );

                ctx2.fillStyle =
                    `hsl(${hue},100%,60%)`;

                ctx2.fill();

            }

        }

        explode();

    }

    setInterval(firework, 2200);

}



/* ==============================
   MUSIC
============================== */

const music = document.getElementById("birthdayMusic");

if (music) {

    document.body.addEventListener("click", () => {

        music.play().catch(() => {});

    }, { once: true });

}



/* ==============================
   GIFT MESSAGE
============================== */

const gift = document.getElementById("giftBox");

const msg = document.getElementById("giftMessage");

if (gift && msg) {

    gift.addEventListener("click", () => {

        msg.style.display = "block";

        msg.scrollIntoView({

            behavior: "smooth"

        });

    });

}
