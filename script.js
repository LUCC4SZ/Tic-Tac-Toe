const gameboard = (() => {
    const cells = [];

    const checkCell = (cellPosition) => {
        let validPosition;
        cells[cellPosition] == undefined? validPosition = true: validPosition = false;
        return validPosition;
    }

    const takePlayerInput = (mark, position) => {
        cells[position] = mark;
    }

    return {checkCell, takePlayerInput};
})();

const gameflow = (() => {

    const playTurn = () => {
        return Math.floor(Math.random() * 9);
    }

    return {playTurn};
})();

function createPlayer(name, mark) {
    return {name, mark};
}

const playerOne = createPlayer("Lucca", "X");
const playerTwo = createPlayer("Begoodey", "O");

console.log(gameflow.playTurn(playerOne));
console.log(gameflow.playTurn(playerTwo));
console.log(gameboard.checkCell(0));
console.log(gameboard.checkCell(0));

for (let i = 1; i < 10; i++) {
    let play;
    console.log(`Turno ${i}`);
    if (i % 2 == 0) {
        do {
            console.log("Turno del jugador 2");
            play = gameflow.playTurn();
            console.log(play);
            console.log("Intentando...");
        } while (!gameboard.checkCell(play));
        console.log("Conseguido!");
        gameboard.takePlayerInput(playerTwo.mark, play);
        // Insert player two mark in available position
    }  else {
        do {
            console.log("Turno del jugador 1");
            play = gameflow.playTurn();
            console.log(play);
            console.log("Intentando...");
        } while (!gameboard.checkCell(play));
        console.log("Conseguido!");
        gameboard.takePlayerInput(playerOne.mark, play);
        // Insert player one mark in available position
    }
}

// for (let i = 0; i < 10; i++) {
//     i % 2 == 0?
//     gameflow.playTurn(playerTwo):
//     gameflow.playTurn(playerOne);
//     console.log(gameboard.cells);
// }

// gameboard.takePlayerInput(playerOne)
// gameboard.takePlayerInput(playerTwo);
// console.log(gameboard.cells);
// console.log(gameflow.globalHistory);
// console.log(gameflow.playTurn(playerOne));
// console.log(gameboard.cells);

function checkRows(rowIndex) {
    if (rowIndex !== undefined) {
        if (gameboard[rowIndex] == gameboard[rowIndex + 1] && gameboard[rowIndex] == gameboard[rowIndex + 2]) {
            console.log(`Winning lane: ${rowIndex} + ${rowIndex + 1} + ${rowIndex + 2}`)
            return true;
        } else {
            return false;
        }
    }
}

function checkColumns(columnIndex) {
    if (columnIndex !== undefined) {
        if (gameboard[columnIndex] == gameboard[columnIndex + 3] && gameboard[columnIndex] == gameboard[columnIndex + 6]) {
            console.log(`Winning lane: ${columnIndex} + ${columnIndex + 3} + ${columnIndex + 6}`);
            return true;
        } else {
            return false;
        }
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
