// CANVAS SETUP
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// LOAD IMAGES
const modiImg = new Image();
modiImg.src = "modi.png";

const pillarImg = new Image();
pillarImg.src = "pillar.png";

const bgImg = new Image();
bgImg.src = "background.png";

// LOAD SOUND
const jumpSound = new Audio("babsa.mp3");

// PLAYER (MODI)
let modi = {
    x: 70,
    y: 150,
    width: 60,
    height: 60,
    velocity: 0,
    gravity: 0.5,
    jumpPower: -8
};

// PIPES
let pipes = [];
let pipeWidth = 60;
let gap = 180; // space between pillars

function spawnPipe() {
    let topHeight = Math.random() * 150 + 50;
    let bottomHeight = canvas.height - topHeight - gap;

    pipes.push({
        x: canvas.width,
        top: topHeight,
        bottom: bottomHeight
    });
}

setInterval(spawnPipe, 1700);

// KEYBOARD CONTROLS
document.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
        modi.velocity = modi.jumpPower;
        jumpSound.currentTime = 0;
        jumpSound.play();
    }
});

;

// GAME LOOP
function update() {
    // GRAVITY
    modi.velocity += modi.gravity;
    modi.y += modi.velocity;

    // PIPE MOVEMENT
    pipes.forEach(pipe => {
        pipe.x -= 3;
    });

    // COLLISION DETECTION
    pipes.forEach(pipe => {
        // hit top pillar
        if (
            modi.x < pipe.x + pipeWidth &&
            modi.x + modi.width > pipe.x &&
            modi.y < pipe.top
        ) {
            location.reload();
        }

        // hit bottom pillar
        if (
            modi.x < pipe.x + pipeWidth &&
            modi.x + modi.width > pipe.x &&
            modi.y + modi.height > canvas.height - pipe.bottom
        ) {
            location.reload();
        }
    });

    // FLOOR / CEILING
    if (modi.y + modi.height > canvas.height || modi.y < 0) {
        location.reload();
    }

    draw();
    requestAnimationFrame(update);
}

// DRAW EVERYTHING
function draw() {
    // BACKGROUND
    ctx.drawImage(bgImg, 0, 0, canvas.width, canvas.height);

    // MODI
    ctx.drawImage(modiImg, modi.x, modi.y, modi.width, modi.height);

    // PIPES
    pipes.forEach(pipe => {
        // top pillar
        ctx.drawImage(pillarImg, pipe.x, 0, pipeWidth, pipe.top);
        // bottom pillar
        ctx.drawImage(pillarImg, pipe.x, canvas.height - pipe.bottom, pipeWidth, pipe.bottom);
    });
}

// START GAME
update();

