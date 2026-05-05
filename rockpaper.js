function getComputerChoice() {
    let randomNumber=Math.floor(Math.random()* 3);

    if(randomNumber==0){
        return "rock"
    }else if(randomNumber==1){
        return "paper"
    }else if(randomNumber==2){
        return "scissors"
    }
}
console.log(getComputerChoice());

function getHumanChoice(){
    let choice = prompt("enter rock,paper,scrissors :");
    return choice.toLowerCase();
}
console.log(getHumanChoice());

function playGame() {

    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        humanChoice = humanChoice.toLowerCase();

        if (humanChoice === computerChoice) {
            console.log("It's a tie!");
        } 
        else if (
            (humanChoice === "rock" && computerChoice === "scissors") ||
            (humanChoice === "paper" && computerChoice === "rock") ||
            (humanChoice === "scissors" && computerChoice === "paper")
        ) {
            console.log("You win! " + humanChoice + " beats " + computerChoice);
            humanScore++;
        } 
        else {
            console.log("You lose! " + computerChoice + " beats " + humanChoice);
            computerScore++;
        }
    }

    // Play 5 rounds
    for (let i = 0; i < 5; i++) {
        let humanSelection = getHumanChoice();
        let computerSelection = getComputerChoice();

        playRound(humanSelection, computerSelection);
    }

    // Final result
    console.log("Final Score:");
    console.log("Human:", humanScore);
    console.log("Computer:", computerScore);

    if (humanScore > computerScore) {
        console.log("🎉 You won the game!");
    } else if (computerScore > humanScore) {
        console.log("💻 Computer won the game!");
    } else {
        console.log("🤝 It's a tie overall!");
    }
}