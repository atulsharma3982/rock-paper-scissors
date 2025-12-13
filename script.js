function getComputerChoice() {
    const randNo = Math.floor(Math.random() * 10);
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

function createGame() {
    
}

function getHumanChoice(e) {
    const choice = document.querySelector(".choice");
    if (e.target.tagName === "BUTTON") {
        if (e.target === choice.children[0]) {
            return "rock";
        }
        else if (e.target === choice.children[1]) {
            return "paper";
        }
        else if (e.target === choice.children[2]) {
            return "scissors";
        }
    }
}



// function gameStart() {
//     playGame()
// }

let humanScore = 0;
let computerScore = 0;
function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        return "draw";
    }
    else {
        if (humanChoice === "rock") {
            if (computerChoice === "paper") {
                return "lose";
            }
            else {
                return "win";
            }
        }
        else if (humanChoice === "paper") {
            if (computerChoice === "rock") {
                return "win";
            }
            else {
                return "lose";
            }
        }
        else if (humanChoice === "scissors") {
            if (computerChoice === "rock") {
                return "lose";
            }
            else if (computerChoice === "paper") {
                return "win";
            }
        }
    }
    // humanSCORE.textContent = `Human Score: ${humanScore}`
    // computerSCORE.textContent = `Computer Score: ${computerScore}`
}

function playGame() {
    const choice = document.querySelector(".choice");
    choice.addEventListener("click", (e) => {
        const humanChoice = getHumanChoice(e);
        // console.log(res)
        console.log(playRound(humanChoice, getComputerChoice()));
    });
}

playGame()

    // function playGame() {
        //     let noOfROUNDS= document.querySelector(".rounds");
        // let result = document.querySelector(".result");
        //     let i = 5;
        //     noOfROUNDS.textContent = `No. of rounds: ${i}`;
        //     let humanSCORE = document.querySelector(".humanScore");
        //     let computerSCORE = document.querySelector(".computerScore");
        
        //     let game;
        //     let humanSelection;
        //     let computerSelection;
//     let choice = document.querySelector(".choice");
//     let rock = choice.children[0];
//     let paper = choice.children[1];
//     let scissors = choice.children[2];
//     choice.addEventListener("click", game = (e) => {
//         if (e.target.tagName === "BUTTON") {
//             if (e.target === rock) {
//                 humanSelection = "rock";
//                 console.log(humanSelection)
//                 i--;
//             }
//             else if (e.target === paper) {
//                 humanSelection = "paper";
//                 console.log(humanSelection)
//                 i--;
//             }
//             else if (e.target === scissors) {
//                 humanSelection = "scissors";
//                 console.log(humanSelection)
//                 i--;
//             }
//             noOfROUNDS.textContent = `No. of rounds left: ${i}`;
//             computerSelection = getComputerChoice();
//             playRound(humanSelection, computerSelection);
//             if (i === 0) {
//                 if (computerScore > humanScore) {
//                     console.log("Computer Wins this game with a score of", computerScore);
//                 }
//                 else if (humanScore > computerScore) {
//                     console.log("You Win this game with a score of", humanScore);
//                 }
//                 else {
//                     console.log("Match Draw");
//                 }
//                 choice.removeEventListener("click",game);
//             }
//         }
//     })
// }

