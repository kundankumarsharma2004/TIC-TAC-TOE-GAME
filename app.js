let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGamebtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let playerXName = "Player X";
let playerOName = "Player O";

let startBtn = document.querySelector("#start-btn");
let playerXInput = document.querySelector("#playerX");
let playerOInput = document.querySelector("#playerO");

let mode = "pvp"; // default

let turnO=true; // playerX, playerO

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];


let modeSelect = document.querySelector("#mode");

startBtn.addEventListener("click", () => {
    mode = modeSelect.value;

    if (playerXInput.value.trim() !== "") {
        playerXName = playerXInput.value.trim();
    }
    if (playerOInput.value.trim() !== "") {
        playerOName = playerOInput.value.trim();
    }

    alert(`Game started in ${mode === "pvp" ? "Player vs Player" : "Player vs Computer"} mode.`);

    document.querySelector(".player-inputs").style.display = "none";
    document.querySelector(".game-mode").style.display = "none";
});



boxes.forEach((box, index) => {
    box.addEventListener("click", () => {
        if (box.innerText !== "" || msgContainer.classList.contains("show")) return;

        if (mode === "pvp") {
            // Player vs Player
            if (turnO) {
                box.innerText = "O";
            } else {
                box.innerText = "X";
            }
            box.disabled = true;
            turnO = !turnO;
            checkWinner();
        } else if (mode === "pvc") {
            // Player vs Computer
            if (turnO) {
                box.innerText = "O";
                box.disabled = true;
                turnO = false;
                checkWinner();

                // Let AI play after a short delay
                setTimeout(() => {
                    aiMove();
                }, 500);
            }
        }
    });
});


const aiMove = () => {
    if (turnO || msgContainer.classList.contains("show")) return;

    let emptyBoxes = [];
    boxes.forEach((box, i) => {
        if (box.innerText === "") {
            emptyBoxes.push(i);
        }
    });

    if (emptyBoxes.length === 0) return;

    // Simple random AI
    let randomIndex = emptyBoxes[Math.floor(Math.random() * emptyBoxes.length)];
    boxes[randomIndex].innerText = "X";
    boxes[randomIndex].disabled = true;

    turnO = true;
    checkWinner();
};


const disableBoxes = ( )=>  {
    for(let box of boxes){
        box.disabled = true;
    }
};

const enableBoxes = ( )=>  {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
};


const startNewGame = () => {
    turnO = true;
    enableBoxes();

    // Clear player names and inputs
    playerXInput.value = "";
    playerOInput.value = "";
    playerXName = "Player X";
    playerOName = "Player O";

    // Show the input section again
    document.querySelector(".player-inputs").style.display = "flex";

    // Hide message
    msgContainer.classList.add("hide");
};


const resetGame = () => {
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
};

const showWinner = (winnerSymbol) => {
    let winnerName = winnerSymbol === "X" ? playerXName : playerOName;
    msg.innerText = `🎉 Congratulations, ${winnerName} ( ${winnerSymbol} ) Wins!`;
    msgContainer.classList.remove("hide");
};


const checkWinner = () => {
    let isWinnerFound = false;

    for (let pattern of winPatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {
            if (pos1Val === pos2Val && pos2Val === pos3Val) {
                isWinnerFound = true;
                disableBoxes();
                showWinner(pos1Val);
                return; // Exit early, winner found
            }
        }
    }

    // If no winner, check for draw
    let allFilled = true;
    for (let box of boxes) {
        if (box.innerText === "") {
            allFilled = false;
            break;
        }
    }

    if (!isWinnerFound && allFilled) {
        msg.innerText = "It's a Draw!";
        msgContainer.classList.remove("hide");
        disableBoxes();
    }
};


newGamebtn.addEventListener("click", startNewGame);
resetBtn.addEventListener("click",resetGame);