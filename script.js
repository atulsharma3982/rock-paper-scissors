//CapsLock for dom element variable
//capsLock for js variables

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
    const Rock = document.createElement("button");
    const Paper = document.createElement("button");
    const Scissors = document.createElement("button");
    const HumanScore = document.createElement("p");
    const ComputerScore = document.createElement("p");
    const Rounds = document.createElement("div");
    const Choice = document.createElement("div");
    const Result = document.createElement("div");
    const Scores = document.createElement("div");
    const Main = document.createElement("section");
    Rock.textContent = "Rock🪨";
    Paper.textContent = "Paper📃";
    Scissors.textContent = "Scissors✂️";
    HumanScore.textContent = "Human Score: ";
    ComputerScore.textContent = "Computer Score: ";
    Rounds.textContent = "Number of rounds left: ";
    HumanScore.className = "humanScore";
    ComputerScore.className = "computerScore";
    Rounds.className = "rounds";
    Choice.className = "choice";
    Result.className = "result";
    Scores.className = "scores";
    Main.className = "main";
    Choice.appendChild(Rock);
    Choice.appendChild(Paper);
    Choice.appendChild(Scissors);
    Scores.appendChild(HumanScore);
    Scores.appendChild(ComputerScore);
    Main.appendChild(Rounds);
    Main.appendChild(Choice);
    Main.appendChild(Result);
    Main.appendChild(Scores);
    document.querySelector("main").appendChild(Main);
}

function getHumanChoice(e) {
    const Choice = document.querySelector(".choice");
    if (e.target.tagName === "BUTTON") {
        if (e.target === Choice.children[0]) {
            return "rock";
        }
        else if (e.target === Choice.children[1]) {
            return "paper";
        }
        else if (e.target === Choice.children[2]) {
            return "scissors";
        }
    }
}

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
}

function getNoOfRounds() {
    try {
        const Rounds = document.querySelector("#rounds");
        return Rounds.value;
    }
    finally {
        rounds.value = "";
    }
}

let humanScore = 0;
let computerScore = 0;

function displayResult(noOfRounds,result, humanChoice, computerChoice) {
    const Result = document.querySelector(".result");
    const HumanScore = document.querySelector(".humanScore");
    const ComputerScore = document.querySelector(".computerScore");
    const Rounds = document.querySelector(".rounds");
    Rounds.textContent = `Number of rounds left: ${noOfRounds}`;
    if (result === "win") {
        Result.textContent = `You ${result}! ${humanChoice} beats ${computerChoice}`;
        humanScore++;
    }
    else if (result === "lose") {
        Result.textContent = `You ${result}! ${computerChoice} beats ${humanChoice}`;
        computerScore++;
    }
    else if (result === "draw") {
        Result.textContent = `Draw! Both chose same ${humanChoice}`;
    }
    HumanScore.textContent = `Human Score: ${humanScore}`;
    ComputerScore.textContent = `Computer Score: ${computerScore}`;
}

function displayFinalResult() {
    const GamePanel = document.querySelector(".main");
    const Main = document.getElementsByTagName("main")[0];
    const Container = document.createElement("div");
    const FinalResult = document.createElement("p");
    const Restart = document.createElement("button");
    const Overlay = document.createElement("div");
    // Container.className = "main";
    Container.className = "finalResult";
    if (humanScore > computerScore) {
        FinalResult.textContent = `YOU WON!🎉 \nWith a score of ${humanScore} to ${computerScore}`
    }
    else if (computerScore > humanScore) {
        FinalResult.textContent = `YOU LOST! \nWith a score of ${humanScore} to ${computerScore}`
    }
    else {
        FinalResult.textContent = `GAME DRAW! \nWith the score of ${humanScore} by both`
    }
    Container.appendChild(FinalResult);
    Container.appendChild(Restart); 
    Restart.textContent = "Play Again";
    Restart.className = "restart";
    Overlay.className = "overlay";
    GamePanel.remove();
    document.body.append(Overlay);
    Main.appendChild(Container);
    Container.addEventListener("click", (e) => {
        if (e.target.tagName === "BUTTON" && e.target.className === "restart") {
            Overlay.remove();
            Container.remove();

        }
    })
}

function playGame(noOfRounds) {
    // let noOfRounds = noOfRounds;
    const Rounds = document.querySelector(".rounds");
    Rounds.textContent = `Number of rounds left: ${noOfRounds}`;
    const Choice = document.querySelector(".choice");
    Choice.addEventListener("click", (e) => {
        if (e.target.tagName === "BUTTON") {
            console.log(noOfRounds)
            noOfRounds--;
            if (noOfRounds > 0) { 
                const computerChoice = getComputerChoice();
                const humanChoice = getHumanChoice(e);
                const result = playRound(humanChoice, computerChoice);
                displayResult(noOfRounds,result, humanChoice, computerChoice);
            }
            else {
                displayFinalResult();
            }
        }
    });
}

const SubmitNoOfRounds = document.querySelector(".start");
SubmitNoOfRounds.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON" & document.querySelector("#rounds").value.trim()!="") {
        let noOfRounds = getNoOfRounds();
        createGame();
        humanScore = 0;
        computerScore = 0;
        playGame(noOfRounds);
    }
})

document.body.addEventListener("keydown", (e) => {
    const GameStart = document.querySelector(".game");
    const Rounds = GameStart?.querySelector("#rounds");
    if (e.key === "Enter" && Rounds.value.trim()!="") {
        e.preventDefault(); // prevents newline in textarea
        SubmitNoOfRounds.click();
    }
});

// function playGame() {
    //     let noOfRounds= document.querySelector(".rounds");
    // let result = document.querySelector(".result");
    //     let i = 5;
    //     noOfRounds.textContent = `No. of rounds: ${i}`;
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
//             noOfRounds.textContent = `No. of rounds left: ${i}`;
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

