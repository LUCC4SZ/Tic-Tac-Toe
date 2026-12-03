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

    return {board, showBoard, checkCell, takePlayerInput};
})();

const gameflow = (() => {
    let turn = true;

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

    return {playTurn, checkTurn, changeTurn, checkRows, checkColumns, checkDiagonals};
})();

const boardRender = (() => {
    const board = document.getElementById("board");
    for (let i = 0; i < 9; i++) {
        const cell = document.createElement("button");
        cell.className = "cell";
        cell.id = i;
        cell.addEventListener("click", () => {
            if (gameflow.checkTurn()) {
                cell.innerText = gameflow.playTurn(playerOne);
                gameboard.takePlayerInput(playerOne.mark, cell.id);
            } else {
                cell.innerText = gameflow.playTurn(playerTwo);
                gameboard.takePlayerInput(playerTwo.mark, cell.id);
            }
            gameboard.showBoard();
            gameflow.checkRows(gameboard.board(), Number(cell.id))?
            console.log("Winner"):
            console.log("Loser");
            gameflow.changeTurn();
        });
        board.appendChild(cell);
    }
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

