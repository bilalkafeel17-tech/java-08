// Simple Number Guessing Game
let randomNumber = Math.floor(Math.random() * 10) + 1;
let attempts = 0;
let maxAttempts = 3;

while (attempts < maxAttempts) {
    let userGuess = parseInt(prompt("Guess a number between 1 and 10:"));
    attempts++;

    if (userGuess === randomNumber) {
        alert(" Congratulations! You guessed the correct number.");
        break;
    } else {
        alert(" Wrong guess. Try again.");
    }

    if (attempts === maxAttempts) {
        alert(" Game Over! The correct number was " + randomNumber);
    }
}
