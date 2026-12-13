
// Connect to the WebSocket server

const socket = io("https://art-109-37d9.onrender.com", {
    transports: ["websocket"]
});

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let drawing = false;
let previous = null;
let currentColor = "#17171c";
let neon = false;
let eraser = false;


// CONNECTION STATUS

socket.on("connect", () => {
    document.getElementById("status").textContent = "● Connected";
});

socket.on("disconnect", () => {
    drawing = false;
    previous = null;

    document.getElementById("status").textContent = "Offline";
    document.getElementById("artistCount").textContent = "0";
});

socket.on("artistCount", (count) => {
    document.getElementById("artistCount").textContent = count;
});


// DRAWING TOOLS

function updateTool() {
    document.getElementById("toolStatus").textContent =
        eraser ? "Tool: Eraser" :
        neon ? "Tool: Neon Brush" : "Tool: Brush";

    document.getElementById("neonButton")
        .classList.toggle("active", neon);
}

function setColor(color) {
    currentColor = color;
    eraser = false;
    updateTool();
}

document.getElementById("customColor")
    .addEventListener("input", (event) => {
        setColor(event.target.value);
    });

function useBrush() {
    eraser = false;
    neon = false;
    updateTool();
}

function useEraser() {
    eraser = true;
    neon = false;
    updateTool();
}

function toggleNeon() {
    neon = !neon;
    eraser = false;
    updateTool();
}


// GET THE MOUSE POSITION

function getPosition(event) {

    const rect = canvas.getBoundingClientRect();

    return {
        x: Math.max(0, Math.min(1,
            (event.clientX - rect.left) / rect.width
        )),
        y: Math.max(0, Math.min(1,
            (event.clientY - rect.top) / rect.height
        ))
    };
}


// DRAW A LINE

function drawLine(data) {

    ctx.save();

    ctx.beginPath();

    ctx.lineWidth = data.size;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = data.color;

    if (data.eraser) {
        ctx.globalCompositeOperation = "destination-out";
    }

    if (data.neon && !data.eraser) {
        ctx.shadowBlur = 20;
        ctx.shadowColor = data.color;
    }

    ctx.moveTo(
        data.x0 * canvas.width,
        data.y0 * canvas.height
    );

    ctx.lineTo(
        data.x1 * canvas.width,
        data.y1 * canvas.height
    );

    ctx.stroke();

    ctx.restore();
}


// SEND DRAWING TO SERVER

function sendStroke(start, end) {

    if (!socket.connected) return;

    const data = {
        x0: start.x,
        y0: start.y,
        x1: end.x,
        y1: end.y,
        color: currentColor,
        size: Number(document.getElementById("brushSize").value),
        neon: neon,
        eraser: eraser
    };

    socket.emit("draw", data);
}


// MOUSE AND TOUCH CONTROLS

canvas.addEventListener("pointerdown", (event) => {

    if (!socket.connected) return;

    drawing = true;

    canvas.setPointerCapture(event.pointerId);

    previous = getPosition(event);

    sendStroke(previous, {
        x: Math.min(1, previous.x + 0.0001),
        y: previous.y
    });
});

canvas.addEventListener("pointermove", (event) => {

    if (!drawing || !previous) return;

    const current = getPosition(event);

    sendStroke(previous, current);

    previous = current;
});

function stopDrawing() {
    drawing = false;
    previous = null;
}

canvas.addEventListener("pointerup", stopDrawing);
canvas.addEventListener("pointercancel", stopDrawing);
canvas.addEventListener("lostpointercapture", stopDrawing);


// RECEIVE DRAWINGS FROM OTHER ARTISTS

socket.on("draw", (data) => {
    drawLine(data);
});


// LOAD EXISTING ARTWORK

socket.on("history", (history) => {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    history.forEach(drawLine);
});


// CLEAR SHARED CANVAS

function clearCanvas() {

    if (!socket.connected) return;

    const confirmed = confirm(
        "Clear the artwork for everyone in the room?"
    );

    if (confirmed) {
        socket.emit("clear");
    }
}

socket.on("clear", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});


// SAVE ARTWORK AS PNG

function saveArtwork() {

    const exportCanvas = document.createElement("canvas");

    exportCanvas.width = canvas.width;
    exportCanvas.height = canvas.height;

    const exportCtx = exportCanvas.getContext("2d");

    exportCtx.fillStyle = "#f5f1e8";

    exportCtx.fillRect(
        0, 0, exportCanvas.width, exportCanvas.height
    );

    exportCtx.drawImage(canvas, 0, 0);

    const link = document.createElement("a");

    link.download = "doodle-room-artwork.png";

    link.href = exportCanvas.toDataURL("image/png");

    link.click();
}


// RANDOM CREATIVE CHALLENGES

const prompts = [
    "Draw what your mood looks like today.",
    "Design your own album cover.",
    "Draw your dream bedroom.",
    "Create a character from another planet.",
    "Draw your favorite song without using words.",
    "Turn a random shape into a character.",
    "Draw something that makes you feel safe.",
    "Create a world where gravity doesn't exist.",
    "Design your own graffiti tag.",
    "Draw a memory using only three colors.",
    "Create a monster that represents school stress.",
    "Draw what happiness looks like to you."
];

let promptIndex = 0;

function newPrompt() {

    const offset =
        1 + Math.floor(Math.random() * (prompts.length - 1));

    promptIndex = (promptIndex + offset) % prompts.length;

    document.getElementById("prompt").textContent =
        prompts[promptIndex];
}
