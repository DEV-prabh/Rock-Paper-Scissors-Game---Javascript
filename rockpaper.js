const rockBtn = document.querySelector("#rock");
const paperBtn = document.querySelector("#paper");
const scissorsBtn = document.querySelector("#scissors");

const resultDiv = document.querySelector("#result");
const scoreDiv = document.querySelector("#score");

const restartBtn = document.querySelector("#restart");

let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {

    let randomNumber = Math.floor(Math.random() * 3);

    if (randomNumber === 0) {
        return "rock";
    }

    else if (randomNumber === 1) {
        return "paper";
    }

    else {
        return "scissors";
    }
}

function playRound(humanChoice) {

    // Stop game if already finished
    if (humanScore === 5 || computerScore === 5) {
        return;
    }

    const computerChoice = getComputerChoice();

    // Tie
    if (humanChoice === computerChoice) {

        resultDiv.textContent =
            `Tie! Both chose ${humanChoice}`;
    }

    // Human wins
    else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {

        humanScore++;

        resultDiv.textContent =
            `You Win! ${humanChoice} beats ${computerChoice}`;
    }

    // Computer wins
    else {

        computerScore++;

        resultDiv.textContent =
            `You Lose! ${computerChoice} beats ${humanChoice}`;
    }

    // Update score
    scoreDiv.textContent =
        `Human: ${humanScore} | Computer: ${computerScore}`;

    // Check winner
    if (humanScore === 5) {

        resultDiv.textContent =
            "🎉 You won the game!";

        disableButtons();
    }

    if (computerScore === 5) {

        resultDiv.textContent =
            "💀 Computer won the game!";

        disableButtons();
    }
}

function disableButtons() {

    rockBtn.disabled = true;
    paperBtn.disabled = true;
    scissorsBtn.disabled = true;
}

function restartGame() {

    humanScore = 0;
    computerScore = 0;

    resultDiv.textContent =
        "Choose your move!";

    scoreDiv.textContent =
        "Human: 0 | Computer: 0";

    rockBtn.disabled = false;
    paperBtn.disabled = false;
    scissorsBtn.disabled = false;
}

// Button event listeners

rockBtn.addEventListener("click", () => {
    playRound("rock");
});

paperBtn.addEventListener("click", () => {
    playRound("paper");
});

scissorsBtn.addEventListener("click", () => {
    playRound("scissors");
});

// Restart button

restartBtn.addEventListener("click", restartGame);