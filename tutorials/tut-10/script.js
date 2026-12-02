
const images = document.querySelectorAll(".project img");
const lightbox = document.getElementById("lightbox");
const largeImage = document.getElementById("large-image");
const caption = document.getElementById("caption");

let currentIndex = 0;

function showImage(index) {
    currentIndex = index;
    largeImage.src = images[index].src;
    largeImage.alt = images[index].alt;
    caption.textContent = images[index].alt;
    lightbox.style.display = "flex";
}

images.forEach((image, index) => {
    image.addEventListener("click", () => {
        showImage(index);
    });
});

document.getElementById("close").onclick = () => {
    lightbox.style.display = "none";
};

document.getElementById("next").onclick = () => {
    currentIndex = (currentIndex + 1) % images.length;
    showImage(currentIndex);
};

document.getElementById("prev").onclick = () => {
    currentIndex =
        (currentIndex - 1 + images.length) % images.length;
    showImage(currentIndex);
};

lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
        lightbox.style.display = "none";
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        lightbox.style.display = "none";
    }
});
