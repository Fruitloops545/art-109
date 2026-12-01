
const haunted = document.getElementById("haunted");
const message = document.getElementById("message");

let scareTimer;
let hideTimer;

// Change the lighting
function lights(toggle) {
    document.body.style.backgroundColor =
        toggle.checked ? "#333333" : "#090909";

    message.innerText = "Something moved...";
}

// Make eyes appear everywhere
function showEyes(toggle) {
    if (!toggle.checked) {
        document.querySelectorAll(".eyes")
            .forEach(img => img.remove());
        return;
    }

    message.innerText = "They are watching you.";

    for (let i = 0; i < 10; i++) {
        let img = document.createElement("img");

        img.src = "images/eyes.png";
        img.className = "spooky-image eyes";

        img.style.left = Math.random() * 80 + "vw";
        img.style.top = Math.random() * 80 + "vh";

        haunted.appendChild(img);
    }
}

// Make a ghost appear
function showGhost(toggle) {
    if (!toggle.checked) {
        document.querySelectorAll(".ghost")
            .forEach(img => img.remove());
        return;
    }

    message.innerText = "You are not alone.";

    let ghost = document.createElement("img");

    ghost.src = "images/ghost.png";
    ghost.className = "spooky-image ghost";

    ghost.style.right = "20px";
    ghost.style.bottom = "20px";

    haunted.appendChild(ghost);
}

// Trigger a jump scare
function jumpScare(toggle) {
    clearTimeout(scareTimer);
    clearTimeout(hideTimer);

    document.querySelectorAll(".scare")
        .forEach(img => img.remove());

    if (!toggle.checked) return;

    message.innerText = "You shouldn't have done that.";

    scareTimer = setTimeout(function() {

        let scary = document.createElement("img");

        scary.src = "images/scary.png";
        scary.className = "scare";

        haunted.appendChild(scary);

        hideTimer = setTimeout(function() {
            scary.remove();
            message.innerText = "I FOUND YOU.";
        }, 2000);

    }, 1500);
}

// Reset everything
function resetPage() {
    clearTimeout(scareTimer);
    clearTimeout(hideTimer);

    haunted.innerHTML = "";

    document.body.style.backgroundColor = "#090909";

    message.innerText = "You're alone... for now.";

    document.querySelectorAll("input").forEach(toggle => {
        toggle.checked = false;
    });
}
