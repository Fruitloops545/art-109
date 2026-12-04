let particles = [];

function setup() {
    let canvas = createCanvas(windowWidth, windowHeight);

    canvas.id("particle-background");

    for (let i = 0; i < 80; i++) {
        particles.push({
            x: random(width),
            y: random(height),
            size: random(2, 7),
            speed: random(0.2, 0.7),
            phase: random(TWO_PI)
        });
    }
}

function draw() {
    clear();

    noStroke();

    for (let p of particles) {

        // Soft purple particles
        fill(121, 84, 161, 65);

        let x = p.x + sin(frameCount * 0.01 + p.phase) * 15;
        let y = p.y;

        // React to the mouse
        let d = dist(mouseX, mouseY, x, y);

        if (d < 100 && d > 0) {
            let angle = atan2(y - mouseY, x - mouseX);

            x += cos(angle) * (100 - d) * 0.5;
            y += sin(angle) * (100 - d) * 0.5;
        }

        circle(x, y, p.size);

        // Float upward
        p.y -= p.speed;

        // Restart at the bottom
        if (p.y < -10) {
            p.y = height + 10;
            p.x = random(width);
        }
    }
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);

    for (let p of particles) {
        p.x = random(width);
        p.y = random(height);
    }
}