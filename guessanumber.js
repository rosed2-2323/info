var randomNumber;
var guessCount;
var maxGuesses = 5;

function startGame() {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    guessCount = 0;

    console.log("Number to guess:", randomNumber);

    document.getElementById("message").innerHTML = "Game started!";

    document.getElementById("startBtn").disabled = true;
    document.getElementById("guessBtn").disabled = false;
    document.getElementById("resetBtn").disabled = false;
}

function makeGuess() {
    var guess = parseInt(document.getElementById("guessInput").value);

    if (isNaN(guess) || guess < 1 || guess > 100) {
        document.getElementById("message").innerHTML =
            "Error: Enter a number between 1 and 100.";
        return;
    }

    guessCount++;

    var guessesLeft = maxGuesses - guessCount;

    if (guess === randomNumber) {
        document.getElementById("message").innerHTML =
            "Correct! You guessed it in " + guessCount + " tries!";
        endGame();
        return;
    }

    if (guessCount < maxGuesses) {
        var hint = guess < randomNumber ? "Too low!" : "Too high!";
        document.getElementById("message").innerHTML =
            hint + " This is guess number " + guessCount +
            ". You have " + guessesLeft + " guesses left.";
    } else {
        document.getElementById("message").innerHTML =
            "You lost! The number was " + randomNumber;
        endGame();
    }
}

function resetGame() {
    document.getElementById("message").innerHTML = "Game reset.";

    document.getElementById("startBtn").disabled = false;
    document.getElementById("guessBtn").disabled = true;
    document.getElementById("resetBtn").disabled = true;

    document.getElementById("guessInput").value = "";
}

function endGame() {
    document.getElementById("guessBtn").disabled = true;
    document.getElementById("resetBtn").disabled = true;
    document.getElementById("startBtn").disabled = false;
}