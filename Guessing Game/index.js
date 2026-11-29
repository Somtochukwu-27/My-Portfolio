const guessInput = document.getElementById("guessInput");
const submit = document.getElementById("submit");
const response = document.getElementById("response");
const frequency = document.getElementById("frequency");
const playAgain = document.getElementById("playAgain");

const maxTries = 7;
let secret = Math.floor(Math.random() * 100) + 1;
let tries = 0;
let gameOver = false;
console.log(secret);

function check() {
    if (gameOver) {
        return;
    }

    const text = guessInput.value.trim();
    const value = Number(text);

    if (text === "" || isNaN(value)) {
        response.textContent = "Please put a number";
        return;
    }
    if (value < 1 || value > 100) {
        response.textContent = "Enter a number from 1 to 100";
        return;
    }

    tries++;
    frequency.textContent = "Tries: " + tries + " of " + maxTries;

    if (value === secret) {
        response.textContent = "Congratulations, you won!";
        gameOver = true;
    }
    else if (tries === maxTries) {
        response.textContent = "Game over! The number was " + secret;
        gameOver = true;
    }
    else if (value > secret) {
        response.textContent = "Too high";
    }
    else {
        response.textContent = "Too low";
    }

    guessInput.value = "";
    guessInput.focus();
}

function restart() {
    secret = Math.floor(Math.random() * 100) + 1;
    console.log(secret);
    tries = 0;
    gameOver = false;
    response.textContent = "";
    frequency.textContent = "";
    guessInput.value = "";
    guessInput.focus();
}

submit.onclick = check;
playAgain.onclick = restart;

guessInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        check();
    }
});