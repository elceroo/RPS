const choices = ["rock", "paper", "scissors"];
const emojiList = {
    rock: "👊",
    paper: "🖐️",
    scissors: "✌️"
};

const playerDisplay = document.getElementById("playerDisplay");
const computerDisplay = document.getElementById("computerDisplay");
const resultDisplay = document.getElementById("resultDisplay");
const playerScoreDisplay = document.getElementById("playerScoreDisplay");
const computerScoreDisplay = document.getElementById("computerScoreDisplay");
const playButton = document.getElementById("playButton");
const gameArea = document.getElementById("gameArea");
const playerBtn = document.getElementById("playerBtn");
const computerBtn = document.getElementById("computerBtn");

let playerScore = 0;
let computerScore = 0;

let playerRolling = null;

let currentPlayerChoice = "";

function getRandomChoice() {
    return choices[Math.floor(Math.random() * choices.length)];
}

playerScoreDisplay.textContent = playerScore;
computerScoreDisplay.textContent = computerScore;

playButton.addEventListener("click", () => {
    document.getElementById("menu").style.display = "none";
    gameArea.style.display = "block";
    startRolling();
});

function startRolling(){
    let i = 0;

    playerBtn.disabled = false;

    playerRolling = setInterval(() => {
        currentPlayerChoice = choices[i % 3];
        playerBtn.textContent = `${emojiList[currentPlayerChoice]} ${currentPlayerChoice}`;
        i++;
    }, 100);

    computerBtn.textContent = "🤖 ?";
}

playerBtn.addEventListener("click", () => {
    clearInterval(playerRolling);

    playerBtn.disabled = true;

    const currentComputerChoice = getRandomChoice();
    computerBtn.textContent = `${emojiList[currentComputerChoice]} ${currentComputerChoice}`;

    playerBtn.textContent = `${emojiList[currentPlayerChoice]} ${currentPlayerChoice}`;

    playGame(currentPlayerChoice, currentComputerChoice);
});

function playGame(playerChoice, computerChoice){
    let result = "";

    if(playerChoice === computerChoice){
        result = "IT'S A TIE!";
    }
    else{
        switch(playerChoice){
            case "rock":
                result = (computerChoice === "scissors") ? "YOU WIN!" : "YOU LOSE!";
                break;

            case "paper":
                result = (computerChoice === "rock") ? "YOU WIN!" : "YOU LOSE!";
                break;

            case "scissors":
                result = (computerChoice === "paper") ? "YOU WIN!" : "YOU LOSE!";
                break;
        }
    }

    playerDisplay.textContent = `PLAYER: ${playerChoice} ${emojiList[playerChoice]}`;
    computerDisplay.textContent = `COMPUTER: ${computerChoice} ${emojiList[computerChoice]}`;
    resultDisplay.textContent = result;

    resultDisplay.classList.remove("greenText", "redText");

    switch(result){
        case "YOU WIN!":
            resultDisplay.classList.add("greenText");
            playerScore++;
            playerScoreDisplay.textContent = playerScore;
            break;
        case "YOU LOSE!":
            resultDisplay.classList.add("redText");
            computerScore++;
            computerScoreDisplay.textContent = computerScore;
            break;
    }

    setTimeout(() => {
        gameArea.style.display = "none";
        document.getElementById("menu").style.display = "block";

        playerDisplay.textContent = "PLAYER:";
        computerDisplay.textContent = "COMPUTER:";
        resultDisplay.textContent = "";

        playerBtn.textContent = "Click to Roll";
        computerBtn.textContent = "🤖 ?";

        playerBtn.disabled = false;
    }, 2000);
}