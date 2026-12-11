export type Board2048 = number[][];
export type Direction = 'left' | 'right' | 'up' | 'down';
type RowResult = {
	row: number[],
	score: number};
type MoveResult = {
	board: Board2048, 
	score: number};


function removeZeros(row: number[]): number[] {
	const result = row.filter((n) => n !== 0);
	return result;
}

function padZeros(row: number[], targetLength: number): number[] {
	const result = [...row];
	while (result.length < targetLength) {
		result.push(0);
	}
	return result;
}

function transpose(board: Board2048): Board2048 {
	return board.map((_, colIndex) => board.map((row) => {
		const value = row[colIndex];
		if (value === undefined) {
			throw new Error('Invalid board: missing cell');
		} else {
			return value;
		}
		}));
}

function mergeRowWithScore(row: number[]): RowResult {
	const result: number[] = [];
	let score = 0;
	let i = 0;

	while (i < row.length) {
		const current = row[i];
		const next = row[i+1];
		if (current === undefined ) {
			throw new Error('Invalid row: missing tile');
		} 

		if (next !== undefined && current === next) {
			const mergedValue = current + next;
			result.push(mergedValue);
			score += mergedValue;
			i += 2;
		} else {
			result.push(current);
			i += 1;
		}
	}
	return {
		row: result,
		score: score
	};
}

function slideLeftWithScore(row: number[]): RowResult {
	const rowLength = row.length;
	const rowWithNoZeros = removeZeros(row);
	const mergedRow = mergeRowWithScore(rowWithNoZeros);
	const resultRow = padZeros(mergedRow.row, rowLength);
	return {
		row: resultRow,
		score: mergedRow.score
	};
}

function slideRightWithScore(row: number[]): RowResult {
	const reversedRow = [...row].reverse();
	const slideLeftRow = slideLeftWithScore(reversedRow);
	const slideToRightRow = [...slideLeftRow.row].reverse();
	return {
		row: slideToRightRow,
		score: slideLeftRow.score
	};
}

function moveLeftWithScore(board: Board2048): MoveResult {
	let totalScore = 0;

	const newBoard = board.map((row) => {
		const eachObject = slideLeftWithScore(row);
		const resultRow = eachObject.row;
		totalScore += eachObject.score;
		return resultRow;
	});
	return {
		board: newBoard,
		score: totalScore
	};
}

function moveRightWithScore(board: Board2048): MoveResult {
	let totalScore = 0;

	const newBoard = board.map((row) => {
		const eachObject = slideRightWithScore(row);
		const resultRow = eachObject.row;
		totalScore += eachObject.score;
		return resultRow;
	});
	return {
		board: newBoard,
		score: totalScore
	};
}

function moveUpWithScore(board: Board2048): MoveResult {
	const newBoard = transpose(board);
	const newBoardMovedLeftObject = moveLeftWithScore(newBoard);
	const newBoardMovedLeft = newBoardMovedLeftObject.board;
	const totalScore = newBoardMovedLeftObject.score;
	return {
		board: transpose(newBoardMovedLeft),
		score: totalScore
	};
}

function moveDownWithScore(board: Board2048): MoveResult {
	const newBoard = transpose(board);
	const newBoardMovedRightObject = moveRightWithScore(newBoard);
	const newBoardMovedRight = newBoardMovedRightObject.board;
	const totalScore = newBoardMovedRightObject.score;
	return {
		board: transpose(newBoardMovedRight),
		score: totalScore
	};
}

export function move(board: Board2048, direction: Direction): Board2048 {
	return moveWithScore(board, direction).board;
}

export function canMove(board: Board2048, direction: Direction): boolean {
	const boardAfterMove = move(board, direction);
	if (JSON.stringify(board) === JSON.stringify(boardAfterMove)) {
		return false;
	} else {
		return true;
	}
}

export function hasMoves(board: Board2048): boolean {
	const directions: Direction[] = ['left', 'right', 'up', 'down'];
	for (const direction of directions) {
		if (canMove(board, direction)) {
			return true;
		}
	}
	return false;
}

export function spawn(board: Board2048, rng = Math.random): Board2048 {
	const newBoard = board.map((row) => [...row]);
	const emptyCells: [number, number][] = [];
	for (let rowIndex = 0; rowIndex < board.length; rowIndex++) {
		const row = board[rowIndex];
		if (row === undefined) {
			throw new Error('Invalid board: missing row');
		}
		for (let colIndex = 0; colIndex < row.length; colIndex++) {
			if (row[colIndex] === 0) {
				emptyCells.push([rowIndex, colIndex]);
			}
		}
	}
	if (emptyCells.length === 0) {
		return newBoard;
	}
	const randomIndex = Math.floor(rng() * emptyCells.length);
	const selectedCell = emptyCells[randomIndex];
	if (selectedCell === undefined) {
		throw new Error('Invalid random index');
	}
	const [rowIndex, colIndex] = selectedCell;
	const tileValue = rng() < 0.9 ? 2 : 4;

	const selectedRow = newBoard[rowIndex];

	if (selectedRow === undefined) {
		throw new Error('Invalid board: missing row');
	}
	selectedRow[colIndex] = tileValue;
	return newBoard;
}

export function moveWithScore(board: Board2048, direction: Direction): MoveResult {
	switch (direction) {
		case 'left':
			return moveLeftWithScore(board);
		case 'right':
			return moveRightWithScore(board);
		case 'up':
			return moveUpWithScore(board);
		case 'down':
			return moveDownWithScore(board);
		default:
			throw new RangeError('Invalid Direction');
	}
}

export {
	createEmptyBoard,
	isValidShot,
	updateBoard,
	createRandomBoard,
	isGameComplete
} from './battleship.js';

export {
	MAX_LEVEL,
	dealLevel,
	playCard,
	isLevelComplete,
	isGameOver
} from './theMind.js';

export type {
	GameStatus,
	GameResult,
	Player,
	GameState,
	ClientGameState,
	ClientPlayer,
	ClientMessage,
	ServerMessage
} from './theMindTypes.js'