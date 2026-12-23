const board = document.getElementById("board");
const body = document.getElementById("body");

const gameboard = (() => {
    const cells = [];

    const board = () => {
        return cells;
    }

    const showBoard = () => {
        console.log("-------------------------------------");
        console.log(`|${cells[0]}|${cells[1]}|${cells[2]}|`);
        console.log(`|${cells[3]}|${cells[4]}|${cells[5]}|`);
        console.log(`|${cells[6]}|${cells[7]}|${cells[8]}|`);
        console.log("-------------------------------------");
    }

    const checkCell = (cellPosition) => {
        let validPosition;
        cells[cellPosition] == undefined? validPosition = true: validPosition = false;
        return validPosition;
    }

    const takePlayerInput = (mark, position) => {
        cells[position] = mark;
    }

    const boardState = () => {
        return cells.includes(undefined);
    }

    const checkLastPlayed = () => {
        const lastPlayed = cells.pop();
        cells.push(lastPlayed);
        return lastPlayed;
    }

    return {board, showBoard, checkCell, takePlayerInput, boardState, checkLastPlayed};
})();

const gameflow = (() => {
    let turn = true;
    let ongoingGame = true;
    let isFull = false;

    const playTurn = (player) => {
        return player.mark;
    }

    const changeTurn = () => {
        turn = !turn;
    }

    const checkTurn = () => {
        return turn;
    }

    const checkRows = (board, position) => {
        if (board[position] !== undefined) {
            if (board[position] == board[position + 1] && board[position] == board[position + 2]) {
                return true;
            } else {
                return false;
            }
        } else {
            return false;
        }
    }

    const checkColumns = (board, position) => {
        if (board[position] !== undefined) {
            if (board[position] == board[position + 3] && board[position] == board[position + 6]) {
                return true;
            } else {
                return false;
            }
        } else {
            return false;
        }
    }

    const checkDiagonals = (board, position) => {
        if (board[position] !== undefined) {
            switch (position) {
                case 0:
                    if (board[position] == board[position + 4] && board[position] == board[position + 8]) {
                        return true;
                    } else {
                        return false;
                    }
                case 2:
                    if (board[position] == board[position + 2] && board[position] == board[position + 4]) {
                        return true;
                    } else {
                        return false;
                    }
            }
        } else {
            return false;
        }
    }

    const checks = (board) => {
        let winnerFound = false;
        let cont = 0;
        while (cont < 9 && !winnerFound) {
            switch (cont) {
                case 0:
                    checkRows(board, 0)?
                    winnerFound = true:
                    checkColumns(board, 0)?
                    winnerFound = true:
                    checkDiagonals(board, 0)?
                    winnerFound = true:
                    winnerFound = false;
                    break;
                case 1:
                    checkColumns(board, 1)?
                    winnerFound = true:
                    winnerFound = false;
                    break;
                case 2:
                    checkColumns(board, 2)?
                    winnerFound = true:
                    checkDiagonals(board, 2)?
                    winnerFound = true:
                    winnerFound = false;
                    break;
                case 3:
                    checkRows(board, 3)?
                    winnerFound = true:
                    winnerFound = false;
                    break;
                case 6:
                    checkRows(board, 6)?
                    winnerFound = true:
                    winnerFound = false;
                default:
                    break;
            }
            cont++;
        }
        return winnerFound;
    }

    const checkOngoinGame = () => {
        return ongoingGame;
    }

    const stopGame = (wincon) => {
        wincon? ongoingGame = false: ongoingGame = true;
    }

    const checkFullBoard = () => {
        if (gameboard.board().length === 9 && !gameboard.boardState()) {
            isFull = true;
        } else {
            isFull = false;
        }
        return isFull;
    }

    return {playTurn, checks, checkTurn, changeTurn, checkOngoinGame, stopGame, checkFullBoard};
})();

const boardRender = (() => {
    for (let i = 0; i < 9; i++) {
        const cell = document.createElement("button");
        cell.className = "cell";
        cell.id = i;
        cell.addEventListener("click", () => {
            if (gameflow.checkOngoinGame() && cell.innerText == "") {
                let winner;
                if (gameflow.checkTurn()) {
                    cell.innerText = gameflow.playTurn(playerOne);
                    gameboard.takePlayerInput(playerOne.mark, cell.id);
                } else {
                    cell.innerText = gameflow.playTurn(playerTwo);
                    gameboard.takePlayerInput(playerTwo.mark, cell.id);
                }
                gameflow.checks(gameboard.board())? winner = true: winner = false;
                gameflow.stopGame(winner);
                gameflow.changeTurn();
                gameflow.checkFullBoard();
                endScreen.addEndScreen();
            }
        });
        board.appendChild(cell);
    }
})();

const startScreen = (() => {
    let playerPlaceholder = {playerNamePlaceholder: "", playerMarkPlaceholder: ""};
    const startScreenDialog = document.createElement("div");
    const playerCreationMenu = document.createElement("form");
    const playerNameLabel = document.createElement("label");
    const playerNameField = document.createElement("input");
    const playerMarkOptionOne = document.createElement("button");
    const playerMarkOptionTwo = document.createElement("button");
    const createPlayerButton = document.createElement("button");

    startScreenDialog.className = "start-screen";
    startScreenDialog.style = "border: 1px solid black; width: 500px; height: 500px;";
    playerNameLabel.innerText = "Input your name";
    playerNameField.required = true;
    playerMarkOptionOne.innerText = "X";

    playerMarkOptionOne.addEventListener(("click"), (e) => {
        e.preventDefault();
        playerPlaceholder.playerMarkPlaceholder = playerMarkOptionOne.innerText;
    });
    playerMarkOptionTwo.innerText = "O";
    playerMarkOptionTwo.addEventListener(("click"), (e) => {
        e.preventDefault();
        playerPlaceholder.playerMarkPlaceholder = playerMarkOptionTwo.innerText;
    });

    createPlayerButton.innerText = "Create player";
    createPlayerButton.addEventListener(("click"), (e) => {
        playerPlaceholder.playerNamePlaceholder = playerNameField.value;
        createPlayer.setPlayer(playerPlaceholder);
        console.log(createPlayer.getPlayer());
        e.preventDefault();
    })

    playerCreationMenu.appendChild(playerNameLabel);
    playerCreationMenu.appendChild(playerNameField);
    playerCreationMenu.appendChild(playerMarkOptionOne);
    playerCreationMenu.appendChild(playerMarkOptionTwo);
    playerCreationMenu.appendChild(createPlayerButton);
    startScreenDialog.appendChild(playerCreationMenu);
    body.removeChild(board);
    body.appendChild(startScreenDialog);
})();

const endScreen = (() => {
    const endScreenDialog = document.createElement("div");
    endScreenDialog.className = "end-screen";
    const addEndScreen = () => {
        const text = document.createElement("p");
        if (!gameflow.checkOngoinGame()) {
            body.removeChild(board);
            if (playerOne.mark == gameboard.checkLastPlayed()) {
                text.innerText = `Winner: ${playerOne.name}!`;
            } else {
                text.innerText = `Winner: ${playerTwo.name}!`;
            }
            endScreenDialog.appendChild(text);
            body.appendChild(endScreenDialog);
        }
        if (gameflow.checkFullBoard()) {
            body.removeChild(board);
            text.innerText = "Tie!";
            endScreenDialog.appendChild(text);
            body.appendChild(endScreenDialog);
        }
    }

    return {addEndScreen};
})();

const createPlayer = (() => {
    const player = {playerName: "", playerMark: ""};

    const setPlayer = (playerInput) => {
        player.playerName = playerInput.playerNamePlaceholder;
        player.playerMark = playerInput.playerMarkPlaceholder;
    }

    const getPlayer = () => {
        return player;
    }

    return {setPlayer, getPlayer};
})();

// function createPlayer(name, mark) {
//     return {name, mark};
// }

// const playerOne = createPlayer("Lucca", "X");
// const playerTwo = createPlayer("Begoodey", "O");
