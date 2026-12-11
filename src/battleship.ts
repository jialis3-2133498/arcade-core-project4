type ShipName = 'carrier' | 'battleship' | 'cruiser' | 'submarine' | 'destroyer';
type Cell = {
	shipName: ShipName | null,
	fired: boolean
};
type BattleshipBoard = Cell[][];
type ShipInfo = {
	name: ShipName,
	length: number
};
type Position = {
	x: number,
	y: number,
	horizontal: boolean
}



const BOARD_SIZE = 10;

const SHIPS: ShipInfo[] = [
	{ name: 'carrier', length: 5 },
	{ name: 'battleship', length: 4 },
	{ name: 'cruiser', length: 3 },
	{ name: 'submarine', length: 3 },
	{ name: 'destroyer', length: 2 }
];

function getCell(
	board: BattleshipBoard,
	x: number,
	y: number
): Cell {
	const cell = board[y]?.[x];
	if (cell === undefined) {
		throw new Error('Invalid board coordinates');
	}
	return cell;
}

export function createEmptyBoard(): BattleshipBoard {
	const board = Array.from({ length: BOARD_SIZE }, () => {
		return Array.from({ length: BOARD_SIZE }, () => ({
			shipName: null,
			fired: false
		}));
	});
	return board;
}

export function isValidShot(
	board: BattleshipBoard, x: number, y: number): boolean {
	if (Number.isInteger(x) && Number.isInteger(y)) {
		if (0 <= x && x < BOARD_SIZE && 0 <= y && y < BOARD_SIZE) {
			if (getCell(board, x, y).fired) {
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

export function updateBoard(
	board: BattleshipBoard, x: number, y: number): BattleshipBoard {
	if (!isValidShot(board, x, y)) {
		throw new Error('This is not a valid shot');
	}
	const newBoard: BattleshipBoard = [];
	for (let rowIndex = 0; rowIndex < BOARD_SIZE; rowIndex++) {
		const newRow: Cell[] = [];
		for (let colIndex = 0; colIndex < BOARD_SIZE; colIndex++) {
			const newCell = {
				shipName: getCell(board, colIndex, rowIndex).shipName,
				fired: getCell(board, colIndex, rowIndex).fired
			};
			newRow.push(newCell);
		}
		newBoard.push(newRow);
	}
	getCell(newBoard, x, y).fired = true;
	return newBoard;
}

function canPlaceShip(
	board: BattleshipBoard, x: number, y: number,
	length: number, horizontal: boolean): boolean {
	if (horizontal) {
		if (x + length <= BOARD_SIZE) {
			for (let i = 0; i < length; i++) {
				if (getCell(board, x+i, y).shipName !== null) {
					return false;
				}
			}
			return true;
		} else {
			return false;
		}
	} else {
		if (y + length <= BOARD_SIZE) {
			for (let j = 0; j < length; j++) {
				if (getCell(board, x, y+j).shipName !== null) {
					return false;
				}
			}
			return true;
		} else {
			return false;
		}
	}
}

function placeShip(
	board: BattleshipBoard, x: number, y: number,
	shipInfo: ShipInfo, horizontal: boolean): void {
	if (horizontal) {
		for (let i = 0; i < shipInfo.length; i++) {
			getCell(board, x+i, y).shipName = shipInfo.name;
		}
	} else {
		for (let j = 0; j < shipInfo.length; j++) {
			getCell(board, x, y+j).shipName = shipInfo.name;
		}
	}
}

function getValidPositions(board: BattleshipBoard, length: number): Position[] {
	const validPositions = [];

	for (let y = 0; y < BOARD_SIZE; y++) {
		for (let x = 0; x < BOARD_SIZE; x++) {
			if (canPlaceShip(board, x, y, length, true)) {
				const horizontalPosition = {
					x: x,
					y: y,
					horizontal: true
				};
				validPositions.push(horizontalPosition);
			}
			if (canPlaceShip(board, x, y, length, false)) {
				const verticalPosition = {
					x: x,
					y: y,
					horizontal: false
				};
				validPositions.push(verticalPosition);
			}
		}
	}
	return validPositions;
}

export function createRandomBoard(random = Math.random): BattleshipBoard {
	const board = createEmptyBoard();

	for (const shipInfo of SHIPS) {
		const validPositions = getValidPositions(board, shipInfo.length);

		if (validPositions.length === 0) {
			throw new Error('No valid positions available');
		}

		const randomIndex = Math.floor(random() * validPositions.length);
		const selectedPosition = validPositions[randomIndex];

		if (selectedPosition === undefined) {
			throw new Error('Invalid random index');
		}
		const x = selectedPosition.x;
		const y = selectedPosition.y;
		const horizontal = selectedPosition.horizontal;
		placeShip(board, x, y, shipInfo, horizontal);
	}
	return board;
}

export function isGameComplete(board: BattleshipBoard): boolean {
	for (let rowIndex = 0; rowIndex < BOARD_SIZE; rowIndex++) {
		for (let colIndex = 0; colIndex < BOARD_SIZE; colIndex++) {
			const cell = getCell(board, colIndex, rowIndex);
			if (cell.shipName !== null && !cell.fired) {
				return false;
			}
		}
	}
	return true;
}
