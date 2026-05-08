// ====== BASIC SFS ENGINE STARTER ======

// Get the canvas
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

// Resize canvas to full screen
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Simple physics
let ship = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    vx: 0,
    vy: 0,
    thrust: 0.05,
    size: 20
};

// Keyboard input
let keys = {};

document.addEventListener("keydown", e => keys[e.key] = true);
document.addEventListener("keyup", e => keys[e.key] = false);

// Game loop
function update() {

    // Thrust (W key)
    if (keys["w"]) {
        ship.vy -= ship.thrust;
    }

    // Rotate left/right (A/D keys)
    if (keys["a"]) {
        ship.vx -= ship.thrust;
    }
    if (keys["d"]) {
        ship.vx += ship.thrust;
    }

    // Apply velocity
    ship.x += ship.vx;
    ship.y += ship.vy;

    // Wrap around screen
    if (ship.x < 0) ship.x = canvas.width;
    if (ship.x > canvas.width) ship.x = 0;
    if (ship.y < 0) ship.y = canvas.height;
    if (ship.y > canvas.height) ship.y = 0;

    draw();
    requestAnimationFrame(update);
}

// Draw ship
function draw() {
    ctx