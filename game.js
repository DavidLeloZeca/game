"use strict";

const canvas = document.getElementById("canvas");
const context = canvas.getContext("2d");
const tileSize = 20;
const wallColor = "#243cff";
const directions = {
    up: { x: 0, y: -1 },
    down: { x: 0, y: 1 },
    left: { x: -1, y: 0 },
    right: { x: 1, y: 0 },
    none: { x: 0, y: 0 }
};
const keyboardDirections = {
    ArrowUp: "up", w: "up", W: "up",
    ArrowDown: "down", s: "down", S: "down",
    ArrowLeft: "left", a: "left", A: "left",
    ArrowRight: "right", d: "right", D: "right"
};

const originalMap = [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 3, 2, 2, 2, 2, 2, 1, 2, 2, 1, 2, 2, 2, 2, 2, 2, 2, 2, 3, 1],
    [1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1],
    [1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1],
    [1, 3, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 1],
    [1, 2, 1, 1, 1, 2, 1, 2, 1, 1, 1, 1, 1, 2, 1, 2, 1, 1, 1, 2, 1],
    [1, 2, 2, 2, 2, 2, 1, 2, 2, 2, 1, 2, 2, 2, 1, 2, 2, 2, 2, 2, 1],
    [1, 1, 1, 1, 1, 2, 1, 1, 1, 2, 1, 2, 1, 1, 1, 2, 1, 1, 1, 1, 1],
    [0, 0, 0, 0, 1, 2, 1, 2, 2, 2, 2, 2, 2, 2, 1, 2, 1, 0, 0, 0, 0],
    [1, 1, 1, 1, 1, 2, 1, 2, 1, 1, 2, 1, 1, 2, 1, 2, 1, 1, 1, 1, 1],
    [2, 2, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 2, 1],
    [1, 1, 1, 1, 1, 2, 1, 2, 1, 2, 2, 2, 1, 2, 1, 2, 1, 1, 1, 1, 1],
    [0, 0, 0, 0, 1, 2, 1, 2, 1, 1, 1, 1, 1, 2, 1, 2, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 2, 1, 2, 2, 2, 2, 2, 2, 2, 1, 2, 1, 0, 0, 0, 0],
    [1, 1, 1, 1, 1, 2, 2, 2, 1, 1, 1, 1, 1, 2, 2, 2, 1, 1, 1, 1, 1],
    [1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1],
    [1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1],
    [1, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 1],
    [1, 1, 2, 2, 1, 2, 1, 2, 1, 1, 1, 1, 1, 2, 1, 2, 1, 2, 2, 1, 1],
    [1, 2, 2, 2, 2, 2, 1, 2, 2, 2, 1, 2, 2, 2, 1, 2, 2, 2, 2, 2, 1],
    [1, 2, 1, 1, 1, 1, 1, 1, 1, 2, 1, 2, 1, 1, 1, 1, 1, 1, 1, 2, 1],
    [1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
];

const pacmanStart = { x: 9, y: 15 };
const ghostStarts = [
    { x: 9, y: 10, color: "#ff4564" },
    { x: 11, y: 10, color: "#ff9de1" },
    { x: 9, y: 11, color: "#48e4ed" },
    { x: 11, y: 11, color: "#ffad46" }
];

let map;
let pacman;
let ghosts;
let score = 0;
let lives = 3;
let best = 0;
let powerTime = 0;
let paused = false;
let finished = false;
let lastFrame = 0;
let activePointerId = null;
let activeKey = null;

const scoreElement = document.getElementById("score");
const livesElement = document.getElementById("lives");
const bestElement = document.getElementById("best");
const messageElement = document.getElementById("message");
const pauseButton = document.getElementById("pause");

try {
    best = Number(localStorage.getItem("pacman-best")) || 0;
} catch (error) {
    console.warn("O recorde não pode ser guardado neste navegador.", error);
}
bestElement.textContent = String(best);

function isWall(x, y) {
    const tileX = Math.round(x);
    const tileY = Math.round(y);
    return tileY < 0 || tileY >= map.length ||
        tileX < 0 || tileX >= map[tileY].length || map[tileY][tileX] === 1;
}

function atTileCenter(actor) {
    return Math.abs(actor.x - Math.round(actor.x)) < 0.0001 &&
        Math.abs(actor.y - Math.round(actor.y)) < 0.0001;
}

function canMove(actor, direction) {
    if (direction.x === 0 && direction.y === 0) return false;
    return !isWall(actor.x + direction.x, actor.y + direction.y);
}

function advanceToNextTile(actor, direction, distance) {
    const horizontal = direction.x !== 0;
    const position = horizontal ? actor.x : actor.y;
    const movement = horizontal ? direction.x : direction.y;
    const target = movement > 0 ? Math.floor(position) + 1 : Math.ceil(position) - 1;
    const distanceToTile = Math.abs(target - position);
    const step = Math.min(distance, distanceToTile);

    if (horizontal) {
        actor.x += movement * step;
        if (step === distanceToTile) actor.x = target;
    } else {
        actor.y += movement * step;
        if (step === distanceToTile) actor.y = target;
    }
}

function newGame() {
    clearActiveInput();
    map = originalMap.map((row) => row.map((tile) => tile === 0 ? 1 : tile));
    score = 0;
    lives = 3;
    powerTime = 0;
    paused = false;
    finished = false;
    pacman = {
        x: pacmanStart.x, y: pacmanStart.y,
        direction: directions.none, queuedDirection: directions.none,
        facing: directions.left, mouth: 0, stopAtNextTile: false
    };
    resetGhosts();
    messageElement.textContent = "";
    pauseButton.textContent = "Pausar";
    updateHud();
}

function resetGhosts() {
    ghosts = ghostStarts.map((start, index) => ({
        x: start.x, y: start.y,
        startX: start.x, startY: start.y,
        color: start.color, direction: directions.none,
        scatter: index % 2 === 0
    }));
}

function updateHud() {
    scoreElement.textContent = String(score);
    livesElement.textContent = String(lives);
    bestElement.textContent = String(best);
}

function addScore(points) {
    score += points;
    if (score > best) {
        best = score;
        try {
            localStorage.setItem("pacman-best", String(best));
        } catch (error) {
            console.warn("O recorde não pode ser guardado neste navegador.", error);
        }
    }
    updateHud();
}

function setDirection(name) {
    if (finished || paused) return;
    const direction = directions[name];
    if (direction) {
        pacman.stopAtNextTile = false;
        pacman.queuedDirection = direction;
    }
}

function clearActiveInput() {
    activePointerId = null;
    activeKey = null;
}

function stopMovement() {
    clearActiveInput();
    if (pacman) {
        pacman.queuedDirection = directions.none;
        if (atTileCenter(pacman)) {
            pacman.direction = directions.none;
            pacman.stopAtNextTile = false;
        } else {
            pacman.stopAtNextTile = true;
        }
    }
}

function stopPointerDirection(event) {
    if (event.pointerId !== activePointerId) return;
    stopMovement();
}

function startPointerDirection(event, button) {
    event.preventDefault();
    if (event.button !== 0 || finished || paused) return;
    clearActiveInput();
    activePointerId = event.pointerId;
    setDirection(button.dataset.direction);
    button.setPointerCapture(event.pointerId);
}

function readInput(event) {
    if (keyboardDirections[event.key]) {
        event.preventDefault();
        if (finished || paused || activeKey === event.key) return;
        clearActiveInput();
        activeKey = event.key;
        setDirection(keyboardDirections[event.key]);
    } else if (event.code === "Space") {
        event.preventDefault();
        togglePause();
    } else if (event.key === "Enter" && finished) {
        newGame();
    }
}

function releaseInput(event) {
    if (!keyboardDirections[event.key]) return;
    event.preventDefault();
    if (event.key === activeKey) stopMovement();
}

function togglePause() {
    if (finished) return;
    paused = !paused;
    if (paused) stopMovement();
    pauseButton.textContent = paused ? "Continuar" : "Pausar";
    messageElement.textContent = paused ? "Jogo em pausa" : "";
}

function movePlayer(delta) {
    if (atTileCenter(pacman)) {
        pacman.x = Math.round(pacman.x);
        pacman.y = Math.round(pacman.y);
        if (pacman.stopAtNextTile) {
            pacman.direction = directions.none;
            pacman.stopAtNextTile = false;
        } else {
            if (canMove(pacman, pacman.queuedDirection)) {
                pacman.direction = pacman.queuedDirection;
            }
            if (!canMove(pacman, pacman.direction)) {
                pacman.direction = directions.none;
            }
        }
        const tile = map[pacman.y][pacman.x];
        if (tile === 2) {
            map[pacman.y][pacman.x] = 0;
            addScore(10);
        } else if (tile === 3) {
            map[pacman.y][pacman.x] = 0;
            powerTime = 8;
            addScore(50);
        }
    }

    if (pacman.direction.x || pacman.direction.y) {
        pacman.facing = pacman.direction;
        pacman.mouth += delta * 12;
        const speed = 5;
        advanceToNextTile(pacman, pacman.direction, speed * delta);
    }
}

function distancesFrom(targetX, targetY) {
    const distances = Array.from({ length: map.length }, () => Array(map[0].length).fill(Infinity));
    const queue = [{ x: targetX, y: targetY }];
    distances[targetY][targetX] = 0;

    for (let index = 0; index < queue.length; index++) {
        const tile = queue[index];
        for (const direction of [directions.up, directions.down, directions.left, directions.right]) {
            const x = tile.x + direction.x;
            const y = tile.y + direction.y;
            if (y < 0 || y >= map.length || x < 0 || x >= map[0].length ||
                map[y][x] === 1 || distances[y][x] !== Infinity) continue;
            distances[y][x] = distances[tile.y][tile.x] + 1;
            queue.push({ x, y });
        }
    }
    return distances;
}

function chooseGhostDirection(ghost) {
    const targetX = Math.round(pacman.x);
    const targetY = Math.round(pacman.y);
    const distances = distancesFrom(targetX, targetY);
    const options = [directions.up, directions.down, directions.left, directions.right]
        .filter((direction) => canMove(ghost, direction));

    if (options.length > 1) {
        const reverse = { x: -ghost.direction.x, y: -ghost.direction.y };
        const withoutReverse = options.filter((direction) =>
            direction.x !== reverse.x || direction.y !== reverse.y
        );
        if (withoutReverse.length) options.splice(0, options.length, ...withoutReverse);
    }
    if (!options.length) {
        ghost.direction = directions.none;
        return;
    }

    const fleeing = powerTime > 0;
    const ranked = options.map((direction) => {
        const x = Math.round(ghost.x) + direction.x;
        const y = Math.round(ghost.y) + direction.y;
        return { direction, distance: distances[y][x] };
    }).sort((a, b) => fleeing ? b.distance - a.distance : a.distance - b.distance);

    const bestDistance = ranked[0].distance;
    const choices = ranked.filter((option) => option.distance === bestDistance);
    ghost.direction = choices[Math.floor(Math.random() * choices.length)].direction;
}

function moveGhosts(delta) {
    for (const ghost of ghosts) {
        if (atTileCenter(ghost)) {
            ghost.x = Math.round(ghost.x);
            ghost.y = Math.round(ghost.y);
            chooseGhostDirection(ghost);
        }
        if (ghost.direction.x || ghost.direction.y) {
            const speed = powerTime > 0 ? 2.2 : 3.25;
            advanceToNextTile(ghost, ghost.direction, speed * delta);
        }
    }
}

function checkCollisions() {
    for (const ghost of ghosts) {
        if (Math.hypot(pacman.x - ghost.x, pacman.y - ghost.y) >= 0.55) continue;
        if (powerTime > 0) {
            addScore(200);
            ghost.x = ghost.startX;
            ghost.y = ghost.startY;
            ghost.direction = directions.none;
        } else {
            stopMovement();
            lives--;
            updateHud();
            if (lives <= 0) {
                finished = true;
                messageElement.textContent = "Fim do jogo! Carrega em Enter ou Recomeçar.";
            } else {
                pacman.x = pacmanStart.x;
                pacman.y = pacmanStart.y;
                pacman.direction = directions.none;
                pacman.queuedDirection = directions.none;
                pacman.stopAtNextTile = false;
                resetGhosts();
                messageElement.textContent = "Apanhado! Ainda tens " + lives + " vida(s).";
            }
            return;
        }
    }
}

function update(delta) {
    if (paused || finished) return;
    if (powerTime > 0) powerTime = Math.max(0, powerTime - delta);
    movePlayer(delta);
    moveGhosts(delta);
    checkCollisions();

    if (!finished && !map.some((row) => row.some((tile) => tile === 2 || tile === 3))) {
        finished = true;
        messageElement.textContent = "Vitória! Apanhaste todos os pontos. Carrega em Enter para jogar outra vez.";
    }
}

function drawWall(x, y) {
    const inset = 1;
    context.fillStyle = wallColor;
    context.fillRect(x * tileSize + inset, y * tileSize + inset, tileSize - inset * 2, tileSize - inset * 2);
    context.strokeStyle = "#8290ff";
    context.lineWidth = 1;
    context.strokeRect(x * tileSize + 3, y * tileSize + 3, tileSize - 6, tileSize - 6);
}

function drawMap() {
    context.fillStyle = "#05060c";
    context.fillRect(0, 0, canvas.width, canvas.height);
    for (let y = 0; y < map.length; y++) {
        for (let x = 0; x < map[y].length; x++) {
            const tile = map[y][x];
            if (tile === 1) drawWall(x, y);
            if (tile === 2 || tile === 3) {
                context.beginPath();
                context.fillStyle = "#ffe5aa";
                const radius = tile === 3 ? 5 : 2;
                context.arc((x + 0.5) * tileSize, (y + 0.5) * tileSize, radius, 0, Math.PI * 2);
                context.fill();
            }
        }
    }
}

function drawPacman() {
    const x = (pacman.x + 0.5) * tileSize;
    const y = (pacman.y + 0.5) * tileSize;
    const angle = Math.atan2(pacman.facing.y, pacman.facing.x);
    const mouth = Math.abs(Math.sin(pacman.mouth)) * 0.32;
    context.beginPath();
    context.fillStyle = "#ffdf2b";
    context.moveTo(x, y);
    context.arc(x, y, tileSize * 0.43, angle + mouth, angle + Math.PI * 2 - mouth);
    context.closePath();
    context.fill();
}

function drawGhost(ghost) {
    const x = (ghost.x + 0.5) * tileSize;
    const y = (ghost.y + 0.5) * tileSize;
    const radius = tileSize * 0.42;
    context.fillStyle = powerTime > 0 ? (powerTime < 2 && Math.floor(powerTime * 8) % 2 ? "#f4f4ff" : "#3555ef") : ghost.color;
    context.beginPath();
    context.arc(x, y - 1, radius, Math.PI, 0);
    context.lineTo(x + radius, y + radius);
    context.lineTo(x + radius * 0.5, y + radius * 0.66);
    context.lineTo(x, y + radius);
    context.lineTo(x - radius * 0.5, y + radius * 0.66);
    context.lineTo(x - radius, y + radius);
    context.closePath();
    context.fill();

    if (powerTime <= 0) {
        context.fillStyle = "#fff";
        context.beginPath();
        context.arc(x - 4, y - 2, 3, 0, Math.PI * 2);
        context.arc(x + 4, y - 2, 3, 0, Math.PI * 2);
        context.fill();
        context.fillStyle = "#18213b";
        context.beginPath();
        context.arc(x - 3, y - 2, 1.4, 0, Math.PI * 2);
        context.arc(x + 5, y - 2, 1.4, 0, Math.PI * 2);
        context.fill();
    }
}

function draw() {
    drawMap();
    drawPacman();
    for (const ghost of ghosts) drawGhost(ghost);
}

function gameLoop(timestamp) {
    const delta = Math.min((timestamp - lastFrame) / 1000 || 0, 0.05);
    lastFrame = timestamp;
    update(delta);
    draw();
    requestAnimationFrame(gameLoop);
}

document.addEventListener("keydown", readInput);
document.addEventListener("keyup", releaseInput);
document.getElementById("restart").addEventListener("click", newGame);
pauseButton.addEventListener("click", togglePause);
document.querySelectorAll("[data-direction]").forEach((button) => {
    button.addEventListener("pointerdown", (event) => startPointerDirection(event, button));
    button.addEventListener("pointerup", stopPointerDirection);
    button.addEventListener("pointercancel", stopPointerDirection);
    button.addEventListener("lostpointercapture", stopPointerDirection);
});
window.addEventListener("blur", stopMovement);

newGame();
requestAnimationFrame(gameLoop);
