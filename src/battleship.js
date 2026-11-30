const BOARD_SIZE = 10;

const SHIPS = [
    { name: "carrier", length: 5 },
    { name: "battleship", length: 4 },
    { name: "cruiser", length: 3 },
    { name: "submarine", length: 3 },
    { name: "destroyer", length: 2 },
]

export function createEmptyBoard() {
    const board = Array.from({ length: BOARD_SIZE}, () => {
        return Array.from({ length:BOARD_SIZE }, () => ({
            shipName: null,
            fired: false
        }));
    });
    return board;
}

export function isValidShot(board, x, y) {
    if (Number.isInteger(x) && Number.isInteger(y)) {
        if ((0 <= x && x < BOARD_SIZE) &&
            (0 <= y && y < BOARD_SIZE)) {
            if (board[y][x].fired) {
                return false;
            } else {
                return true;
            }
        } else {
            return false;
        }
    } else {
        return false;
    }
}

export function updateBoard(board, x, y) {
    if (!isValidShot(board, x, y)) {
        throw new Error("This is not a valid shot"); 
    }
    const newBoard = [];
    for (let rowIndex=0; rowIndex<BOARD_SIZE; rowIndex++) {
        newBoard[rowIndex] = [];
        for (let colIndex=0; colIndex<BOARD_SIZE; colIndex++) {
            const newCell = {
                shipName: board[rowIndex][colIndex].shipName,
                fired: board[rowIndex][colIndex].fired
            };
            newBoard[rowIndex][colIndex] = newCell;
        }
    }
    newBoard[y][x].fired = true;
    return newBoard;
}

function canPlaceShip(board, x, y, length, horizontal) {
    if (horizontal) {
        if (x + length <= BOARD_SIZE) {
            for (let i=0; i<length; i++) {
                if (board[y][x+i].shipName !== null) {
                    return false;
                }
            }
            return true;
        } else {
            return false;
        }
    } else {
        if (y + length <= BOARD_SIZE) {
            for (let j=0; j<length; j++) {
                if (board[y+j][x].shipName !== null) {
                    return false;
                }
            }
            return true;
        } else {return false;}
    }
}

function placeShip(board, x, y, shipInfo, horizontal) {
    if (horizontal) {
        for (let i=0; i<shipInfo.length; i++) {
            board[y][x+i].shipName = shipInfo.name;
        }
    }else {
        for (let j=0; j<shipInfo.length; j++) {
            board[y+j][x].shipName = shipInfo.name;
        }
    }
}

function getValidPositions(board, length) {
    const validPositions = [];

    for (let y=0; y<BOARD_SIZE; y++) {
        for (let x=0; x<BOARD_SIZE; x++) {
            if(canPlaceShip(board, x, y, length, true)) {
                const horizontalPosition = {
                    x:x,
                    y:y,
                    horizontal:true
                }
                validPositions.push(horizontalPosition);
            }
            if (canPlaceShip(board, x, y, length, false)) {
                const verticalPosition = {
                    x:x,
                    y:y,
                    horizontal:false
                }
                validPositions.push(verticalPosition);
            }
        }
    }
    return validPositions;
}

export function createRandomBoard(random = Math.random) {
    const board = createEmptyBoard();

    for (let i=0; i<SHIPS.length; i++) {
        const shipInfo = SHIPS[i];
        const validPositions = getValidPositions(board, shipInfo.length);

        if (validPositions.length === 0) {
            throw new Error("No valid positions available");
        }

        const randomIndex = Math.floor(random() * validPositions.length);
        const x = validPositions[randomIndex].x;
        const y = validPositions[randomIndex].y;
        const horizontal = validPositions[randomIndex].horizontal;
        placeShip(board, x, y, shipInfo, horizontal);
    }
    return board;
}

export function isGameComplete(board) {
    for (let rowIndex=0; rowIndex<BOARD_SIZE; rowIndex++) {
        for (let colIndex=0; colIndex<BOARD_SIZE; colIndex++) {
            if (board[rowIndex][colIndex].shipName !== null && !board[rowIndex][colIndex].fired) {
                return false;
            }
        }
    }
    return true;
}
