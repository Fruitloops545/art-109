alert("JavaScript is working!");

const container = document.getElementById("spam-container");

function randomPosition(element) {
    element.classList.add("spam");

    element.style.left = Math.random() * 75 + "vw";
    element.style.top = Math.random() * 75 + "vh";

    element.style.transform =
        "rotate(" + (Math.random() * 40 - 20) + "deg)";

    container.appendChild(element);

    if (container.children.length > 150) {
        container.firstChild.remove();
    }
}

function spamImages() {
    const images = [
    "images/spam1.png",
    "images/spam2.png",
    "images/spam3.png"
];

    for (let i = 0; i < 5; i++) {
        let img = document.createElement("img");

        img.src = images[
            Math.floor(Math.random() * images.length)
        ];

        img.style.width = 150 + Math.random() * 200 + "px";

        randomPosition(img);
    }
}

function spamText() {
    const messages = [
        "CLICK HERE!",
        "YOU WON!",
        "FREE MONEY!",
        "ERROR 404!",
        "DON'T LEAVE!"
    ];

    for (let i = 0; i < 5; i++) {
        let text = document.createElement("div");

        text.classList.add("spam-text");

        text.innerText = messages[
            Math.floor(Math.random() * messages.length)
        ];

        randomPosition(text);
    }
}

function spamEyes() {
    for (let i = 0; i < 10; i++) {
        let eye = document.createElement("div");

        eye.innerText = "👁️";
        eye.style.fontSize = 50 + Math.random() * 100 + "px";

        randomPosition(eye);
    }
}

function clearSpam() {
    container.innerHTML = "";
}
