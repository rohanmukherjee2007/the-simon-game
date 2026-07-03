let generatedSequence = [];
let playerSequence = [];
let levelCount;
let glowSequenceActive = false;
const levelDisplay = document.querySelector(".level");

const button1 = document.querySelector(".one");
button1.addEventListener("click", () => {
    if (glowSequenceActive === true) {
        return;
    }
    glowButton("red");
    playerSequence.push("red");
    if (playerSequence.length === generatedSequence.length) {
        if (compareSequence(generatedSequence, playerSequence)) {
            nextRound();
        } else {
            levelDisplay.innerText = "Game over!";
        }
    }
});

const button2 = document.querySelector(".two");
button2.addEventListener("click", () => {
    if (glowSequenceActive === true) {
        return;
    }
    glowButton("green");
    playerSequence.push("green");
    if (playerSequence.length === generatedSequence.length) {
        if (compareSequence(generatedSequence, playerSequence)) {
            nextRound();
        } else {
            levelDisplay.innerText = "Game over!";
        }
    }
});

const button3 = document.querySelector(".three");
button3.addEventListener("click", () => {
    if (glowSequenceActive === true) {
        return;
    }
    glowButton("blue");
    playerSequence.push("blue");
    if (playerSequence.length === generatedSequence.length) {
        if (compareSequence(generatedSequence, playerSequence)) {
            nextRound();
        } else {
            levelDisplay.innerText = "Game over!";
        }
    }
});

const button4 = document.querySelector(".four");
button4.addEventListener("click", () => {
    if (glowSequenceActive === true) {
        return;
    }
    glowButton("orange");
    playerSequence.push("orange");
    if (playerSequence.length === generatedSequence.length) {
        if (compareSequence(generatedSequence, playerSequence)) {
            nextRound();
        } else {
            levelDisplay.innerText = "Game over!";
        }
    }
});

document.addEventListener("keypress", () => {
    startGame();
});

function generateRandomColor() {
    const colorNumber = Math.floor(Math.random() * 4) + 1;
    switch (colorNumber) {
        case 1:
            return "red";
        case 2:
            return "green";
        case 3:
            return "blue";
        case 4:
            return "orange";
    }
}

function glowButton(color) {
    let button;
    let originalColor;
    if (color == "red") {
        button = document.querySelector(".one");
        originalColor = "#D55075";
        button.style.backgroundColor = "#FF7EA5";
    } else if (color == "green") {
        button = document.querySelector(".two");
        originalColor = "#54b090";
        button.style.backgroundColor = "#7FE8BE";
    } else if (color == "blue") {
        button = document.querySelector(".three");
        originalColor = "#7694F3";
        button.style.backgroundColor = "#9FB8FF";
    } else {
        button = document.querySelector(".four");
        originalColor = "#FA9141";
        button.style.backgroundColor = "#FFB16A";
    }
    setTimeout(() => {
        button.style.backgroundColor = originalColor;
    }, 750);
}

function glowSequence(colors) {
    glowSequenceActive = true;
    const currentlyGlowing = new Promise((resolve) => {
        colors.forEach((color, index) => {
            setTimeout(() => {
                glowButton(color);
                if (index === colors.length - 1) {
                    resolve("End of glow sequence reached");
                }
            }, 1500 * (index + 1));
        });
    }).then(() => {
        glowSequenceActive = false;
    });
}

function compareSequence(generatedSequence, playerSequence) {
    for (let i = 0, j = 0; i < generatedSequence.length; i++, j++) {
        if (generatedSequence[i] != playerSequence[i]) {
            return false;
        }
    }
    return true;
}

function startGame() {
    generatedSequence = [];
    levelCount = 0;
    nextRound();
}

function nextRound() {
    levelCount++;
    levelDisplay.innerText = "Level " + levelCount;
    generatedSequence.push(generateRandomColor());
    playerSequence = [];
    glowSequence(generatedSequence);
}
