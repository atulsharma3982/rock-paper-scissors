
function getComputerChoice() {
    let randNo = Math.floor(Math.random() * 10);
    if (randNo < 3) {
        return "rock";
    }
    else if (randNo < 6) {
        return "paper";
    }
    else {
        return "scissors";
    }
}

function getHumanChoice() {
    let choice = prompt("Enter your choice: ");
    return choice;
}


function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    function playRound(humanChoce, computerChoice) {
        if (humanChoce === "rock") {
            if (computerChoice === "rock") {
                console.log("Draw");
                return "draw";
            }
            else if (computerChoice === "paper") {
                computerScore++;
                console.log("You lose! Paper beats Rock");
            }
            else {
                humanScore++;
                console.log("You win! Rock beats Scissors");
            }
        }
        else if (humanChoce === "paper") {
            if (computerChoice === "rock") {
                console.log("You win! Paper beats rock");
                humanScore++;
            }
            else if (computerChoice === "paper") {
                console.log("Draw");
            }
            else {
                console.log("You lose! Scissor beats paper");
                computerScore++;
            }
        }
        else if (humanChoce === "scissors") {
            if (computerChoice === "rock") {
                console.log("You lose! Rock beats scissors");
                computerScore++;
            }
            else if (computerChoice === "paper") {
                console.log("You win! Scissors beats paper");
                humanScore++;
            }
            else {
                console.log("Draw");
            }
        }
    }
    
    
    for (let i = 0; i < 5; i++){
        const humanSelection = getHumanChoice().toLowerCase();
        const computerSelection = getComputerChoice();
        
        playRound(humanSelection, computerSelection);
    }

    if (computerScore > humanScore) {
        console.log("Computer Wins this game with a score of", computerScore);
    }
    else if (humanScore > computerScore) {   
        console.log("You Win this game with a score of", humanScore);
    }
    else {
        console.log("Match Draw");
    }
}
playGame()