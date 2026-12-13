
// DRAWING STATION

const canvas = document.getElementById("drawingCanvas");
const ctx = canvas.getContext("2d");

let drawing = false;
let currentColor = "#ff6699";
let erasing = false;

function setColor(color) {
    currentColor = color;
    erasing = false;
}

function getPosition(event) {
    const rect = canvas.getBoundingClientRect();

    return {
        x: (event.clientX - rect.left) * canvas.width / rect.width,
        y: (event.clientY - rect.top) * canvas.height / rect.height
    };
}

canvas.addEventListener("pointerdown", function(event) {
    drawing = true;
    canvas.setPointerCapture(event.pointerId);

    const position = getPosition(event);

    ctx.beginPath();
    ctx.moveTo(position.x, position.y);
    ctx.lineTo(position.x + 0.1, position.y + 0.1);

    applyBrush();
});

function applyBrush() {
    ctx.lineWidth = document.getElementById("brushSize").value;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = currentColor;

    ctx.globalCompositeOperation = erasing
        ? "destination-out"
        : "source-over";

    ctx.stroke();
}

canvas.addEventListener("pointermove", function(event) {
    if (!drawing) return;

    const position = getPosition(event);

    ctx.lineTo(position.x, position.y);
    applyBrush();

    ctx.beginPath();
    ctx.moveTo(position.x, position.y);
});

canvas.addEventListener("pointerup", stopDrawing);
canvas.addEventListener("pointercancel", stopDrawing);

function stopDrawing() {
    drawing = false;
    ctx.beginPath();
}

function erase() {
    erasing = true;
}

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}


// MAGIC COLOR LAB

function mixColors() {
    const first = document.getElementById("colorOne").value;
    const second = document.getElementById("colorTwo").value;

    const r = Math.round(
        (parseInt(first.slice(1, 3), 16) +
         parseInt(second.slice(1, 3), 16)) / 2
    );

    const g = Math.round(
        (parseInt(first.slice(3, 5), 16) +
         parseInt(second.slice(3, 5), 16)) / 2
    );

    const b = Math.round(
        (parseInt(first.slice(5, 7), 16) +
         parseInt(second.slice(5, 7), 16)) / 2
    );

    document.getElementById("mixedColor").style.background =
        `rgb(${r}, ${g}, ${b})`;
}


// MONSTER CREATOR

const colors = [
    "#ffb5c2",
    "#ffe58a",
    "#b9a5ed",
    "#a8dfc0",
    "#a9d9f8",
    "#ffad70"
];

const eyes = ["👀", "● ●", "★ ★", "♥ ♥", "◉ ◉"];
const mouths = ["◡", "O", "ᴗ", "▽", "ω"];

let bodyIndex = 0;
let eyeIndex = 0;
let mouthIndex = 0;

function changeBody() {
    document.getElementById("monsterBody").style.background =
        colors[bodyIndex];

    bodyIndex = (bodyIndex + 1) % colors.length;
}

function changeEyes() {
    eyeIndex = (eyeIndex + 1) % eyes.length;

    document.getElementById("monsterEyes").textContent =
        eyes[eyeIndex];
}

function changeMouth() {
    mouthIndex = (mouthIndex + 1) % mouths.length;

    document.getElementById("monsterMouth").textContent =
        mouths[mouthIndex];
}


// MAGIC STAR CURSOR

let lastStar = 0;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

document.addEventListener("pointermove", function(event) {
    if (reducedMotion.matches) return;
    if (event.pointerType !== "mouse") return;
    if (event.target === canvas) return;
    if (Date.now() - lastStar < 70) return;

    lastStar = Date.now();

    const star = document.createElement("span");

    star.className = "star";
    star.textContent = "✦";
    star.style.left = event.clientX + "px";
    star.style.top = event.clientY + "px";
    star.style.color =
        colors[Math.floor(Math.random() * colors.length)];

    document.body.appendChild(star);

    setTimeout(() => star.remove(), 800);
});


// SURPRISE BUTTON AND CONFETTI

const messages = [
    "Your imagination is amazing!",
    "Mistakes make beautiful art!",
    "Keep creating, little artist!",
    "Be yourself and color outside the lines!",
    "The world needs your creativity!",
    "You make the world more colorful!"
];

function surprise() {
    const randomMessage =
        messages[Math.floor(Math.random() * messages.length)];

    document.getElementById("message").textContent =
        randomMessage;

    if (reducedMotion.matches) return;

    for (let i = 0; i < 80; i++) {
        const confetti = document.createElement("div");

        confetti.className = "confetti";

        confetti.style.left = Math.random() * 100 + "vw";

        confetti.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.animationDelay =
            Math.random() * 0.8 + "s";

        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 4000);
    }
}
