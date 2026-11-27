const gameboard = (() => {
    const cells = [];

    const board = () => {
        return cells;
    }

    const showBoard = () => {
        console.log(`|${cells[0]}|${cells[1]}|${cells[2]}|`);
        console.log(`|${cells[3]}|${cells[4]}|${cells[5]}|`);
        console.log(`|${cells[6]}|${cells[7]}|${cells[8]}|`);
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

    const playTurn = () => {
        return Math.floor(Math.random() * 9);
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

    return {playTurn, checkRows, checkColumns, checkDiagonals};
})();

function createPlayer(name, mark) {
    return {name, mark};
}

const playerOne = createPlayer("Lucca", "X");
const playerTwo = createPlayer("Begoodey", "O");

for (let i = 1; i < 10; i++) {
    let play;
    console.log(`Turno ${i}`);
    if (i % 2 == 0) {
        console.log("Turno del jugador 2");
        do {
            play = gameflow.playTurn();
        } while (!gameboard.checkCell(play));
        console.log("Jugador 2 marca posicion: " + play);
        gameboard.takePlayerInput(playerTwo.mark, play);
        gameboard.showBoard();
    }  else {
        console.log("Turno del jugador 1");
        do {
            play = gameflow.playTurn();
        } while (!gameboard.checkCell(play));
        console.log("Jugador 1 marca posicion: " + play);
        gameboard.takePlayerInput(playerOne.mark, play);
        gameboard.showBoard();
    }
    if (i >= 5) {
        console.log("Checking rows");
        console.log(gameflow.checkRows(gameboard.board(), 0));
        console.log(gameflow.checkRows(gameboard.board(), 3));
        console.log(gameflow.checkRows(gameboard.board(), 6));
        console.log("Checking columns");
        console.log(gameflow.checkColumns(gameboard.board(), 0));
        console.log(gameflow.checkColumns(gameboard.board(), 1));
        console.log(gameflow.checkColumns(gameboard.board(), 2));
        console.log("Checking diagonals");
        console.log(gameflow.checkDiagonals(gameboard.board(), 0));
        console.log(gameflow.checkDiagonals(gameboard.board(), 2));
    }
}

function checkDiagonals(diagonalIndex) {
    if (diagonalIndex !== undefined) {
        switch (diagonalIndex) {
            case 0:
                if (gameboard[diagonalIndex] == gameboard[diagonalIndex + 4]
                    && gameboard[diagonalIndex] == gameboard[diagonalIndex + 8]) {
                        console.log(`Winning lane: ${diagonalIndex} + ${diagonalIndex + 4} + ${diagonalIndex + 8}`);
                        return true;
                    } else {
                        return false;
                    }
            case 2:
                if (gameboard[diagonalIndex] == gameboard[diagonalIndex + 2]
                    && gameboard[diagonalIndex] == gameboard[diagonalIndex + 4]) {
                        console.log(`Winning lane: ${diagonalIndex} + ${diagonalIndex + 2} + ${diagonalIndex + 4}`);
                        return true;
                    } else {
                        return false;
                    }
        }
    }
}

function checkGameboard() {
    console.log("------------------------");
    let winningCondition = false;
    let i = 0;
    while (i <= 8 && !winningCondition) {
        console.log(`Checking cell ${i} and its possibilities...`);
        if (i == 0 || i == 3 || i == 6) {
            console.log("Checking rows...");
            winningCondition = checkRows(i);
        }
        if (i == 0 || i == 1 || i == 2) {
            console.log("Checking columns...");
            winningCondition = checkColumns(i);
        }
        if (i == 0 || i == 2) {
            console.log("Checking diagonals...");
            winningCondition = checkDiagonals(i);
        }
        i++;
    }
    return winningCondition;
}

function playerTurns(hP, player) {
    let play = getPlayerMove(player);
    while (hP.includes(play.position)) {
        play = getPlayerMove(player);
    }
    hP.push(play.position);
    gameboard[play.position] = play.mark;
}

function playGame() {
    let historyPlays = [];
    let i = 1;
    let winnerFound = false;
    while (i <= 9 && !winnerFound) {
        i % 2 == 0
        ? (console.log("Player Two turn!"), playerTurns(historyPlays, playerTwo))
        : (console.log("Player One turn!"), playerTurns(historyPlays, playerOne));
        if (i >= 5) {
            winnerFound = checkGameboard();
        }
        i++;
    }
    if (!winnerFound) {
        console.log("Tie!");
    } else {
        console.log("Winner!");
    }
}
