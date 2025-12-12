let noOfROUNDS= document.querySelector(".rounds");
let result = document.querySelector(".result");
let i = 5;
noOfROUNDS.innerText = `No. of rounds: ${i}`;
let humanSCORE = document.querySelector(".humanScore");
let computerSCORE = document.querySelector(".computerScore");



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


function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    function playRound(humanChoce, computerChoice) {
        if (humanChoce === "rock") {
            if (computerChoice === "rock") {
                result.innerText = "Draw";
            }
            else if (computerChoice === "paper") {
                computerScore++;
                result.innerText = "You lose! Paper beats Rock";
            }
            else {
                humanScore++;
                result.innerText = "You win! Rock beats Scissors";
            }
        }
        else if (humanChoce === "paper") {
            if (computerChoice === "rock") {
                result.innerText = "You win! Paper beats rock";
                humanScore++;
            }
            else if (computerChoice === "paper") {
                result.innerText = "Draw";
            }
            else {
                result.innerText = "You lose! Scissor beats paper";
                computerScore++;
            }
        }
        else if (humanChoce === "scissors") {
            if (computerChoice === "rock") {
                result.innerText = "You lose! Rock beats scissors";
                computerScore++;
            }
            else if (computerChoice === "paper") {
                result.innerText = "You win! Scissors beats paper";
                humanScore++;
            }
            else {
                result.innerText = "Draw";
            }
        }
        humanSCORE.innerText = `Human Score: ${humanScore}`
        computerSCORE.innerText = `Computer Score: ${computerScore}`
    }
    
    let game;
    let humanSelection;
    let computerSelection;
    let choice = document.querySelector(".choice");
    let rock = choice.children[0];
    let paper = choice.children[1];
    let scissors = choice.children[2];
    choice.addEventListener("click", game = (e) => {
        if (e.target.tagName === "BUTTON") {
            if (e.target === rock) {
                humanSelection = "rock";
                console.log(humanSelection)
                i--;
            }
            else if (e.target === paper) {
                humanSelection = "paper";
                console.log(humanSelection)
                i--;
            }
            else if (e.target === scissors) {
                humanSelection = "scissors";
                console.log(humanSelection)
                i--;
            }
            noOfROUNDS.innerText = `No. of rounds: ${i}`;
            computerSelection = getComputerChoice();
            playRound(humanSelection, computerSelection);
            if (i === 0) {
                if (computerScore > humanScore) {
                    console.log("Computer Wins this game with a score of", computerScore);
                }
                else if (humanScore > computerScore) {
                    console.log("You Win this game with a score of", humanScore);
                }
                else {
                    console.log("Match Draw");
                }
                choice.removeEventListener("click",game);
            }
        }
    })
}
playGame()