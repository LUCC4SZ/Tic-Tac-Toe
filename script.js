const board = document.getElementById("board");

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

    return {board, showBoard, checkCell, takePlayerInput, boardState};
})();

const gameflow = (() => {
    let turn = true;
    let ongoingGame = true;
    let isFull;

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
        wincon?
        ongoingGame = false:
        ongoingGame = true;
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
            }
        });
        board.appendChild(cell);
    }
    const cellInformation = () => {
        board.
    }

    return {cellInformation};
})();
boardRender.cellInformation();
console.log(board.childNodes);
console.log(board.children);
const endScreen = (() => {
    const screen = document.createElement("div");
    screen.style.border = "1px solid black";
})();

function createPlayer(name, mark) {
    return {name, mark};
}

const playerOne = createPlayer("Lucca", "X");
const playerTwo = createPlayer("Begoodey", "O");

let lastPlayer;
let turns = 1;
// while (turns < 10) {
//     let play;
//     console.log(`Turn ${turns}`);
//     if (turns % 2 == 0) {
//         console.log("Player 2 turn");
//         do {
//             play = gameflow.playTurn();
//         } while (!gameboard.checkCell(play));
//         lastPlayer = 2;
//         console.log("Player 2 marks on: " + play);
//         gameboard.takePlayerInput(playerTwo.mark, play);
//         gameboard.showBoard();
//     }  else {
//         console.log("Player 1 turn");
//         do {
//             play = gameflow.playTurn();
//         } while (!gameboard.checkCell(play));
//         lastPlayer = 1;
//         console.log("Player 1 marks on: " + play);
//         gameboard.takePlayerInput(playerOne.mark, play);
//         gameboard.showBoard();
//     }
//     if (turns >= 5) {
//         console.log("Checking rows");
//         if (gameflow.checkRows(gameboard.board(), 0)) {
//             if (lastPlayer === 1) {
//                 console.log("Player 1 wins!");
//             } else {
//                 console.log("Player 2 wins!");
//             }
//             break;
//         }
//         if (gameflow.checkRows(gameboard.board(), 3)) {
//             if (lastPlayer === 1) {
//                 console.log("Player 1 wins!");
//             } else {
//                 console.log("Player 2 wins!");
//             }
//             break;
//         }
//         if (gameflow.checkRows(gameboard.board(), 6)) {
//             if (lastPlayer === 1) {
//                 console.log("Player 1 wins!");
//             } else {
//                 console.log("Player 2 wins!");
//             }
//             break;
//         }
//         console.log("Checking columns");
//         if (gameflow.checkColumns(gameboard.board(), 0)) {
//             if (lastPlayer === 1) {
//                 console.log("Player 1 wins!");
//             } else {
//                 console.log("Player 2 wins!");
//             }
//             break;
//         }
//         if (gameflow.checkColumns(gameboard.board(), 1)) {
//             if (lastPlayer === 1) {
//                 console.log("Player 1 wins!");
//             } else {
//                 console.log("Player 2 wins!");
//             }
//             break;
//         }
//         if (gameflow.checkColumns(gameboard.board(), 2)) {
//             if (lastPlayer === 1) {
//                 console.log("Player 1 wins!");
//             } else {
//                 console.log("Player 2 wins!");
//             }
//             break;
//         }
//         console.log("Checking diagonals");
//         if (gameflow.checkDiagonals(gameboard.board(), 0)) {
//             if (lastPlayer === 1) {
//                 console.log("Player 1 wins!");
//             } else {
//                 console.log("Player 2 wins!");
//             }
//             break;
//         }
//         if (gameflow.checkDiagonals(gameboard.board(), 2)) {
//             if (lastPlayer === 1) {
//                 console.log("Player 1 wins!");
//             } else {
//                 console.log("Player 2 wins!");
//             }
//             break;
//         }
//     }
//     turns++;
//     if (turns == 10) console.log("Tie!");
// }

