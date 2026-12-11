import type { GameState } from './theMindTypes.js';

const MIN_PLAYERS = 2;
const MAX_PLAYERS = 4;
const MAX_CARD = 100;
export const MAX_LEVEL = 5;

export function dealLevel(
    level: number,
    playerCount: number,
    random = Math.random
): number[][] {
    if (!Number.isInteger(level) || !Number.isInteger(playerCount)) {
        throw new Error('level and players should be integers');
    } 
    if (level <= 0 || level > MAX_LEVEL || playerCount < MIN_PLAYERS || playerCount > MAX_PLAYERS) {
        throw new Error('Level must be between 1 and 5, and playerCount must be between 2 and 4');
    }
    const deck: number[] = Array.from({ length: MAX_CARD }, (_, index) => index + 1);
    const hands:number[][] = [];

    for (let i=0; i<playerCount; i++) {
        const eachPlayerHand: number[] = [];
        for (let j=0; j<level; j++) {
            const randomIndex = Math.floor(random() * deck.length);
            const card = deck[randomIndex];
            if (card === undefined) {
                throw new Error('Invalid random index');
            }
            eachPlayerHand.push(card);
            deck.splice(randomIndex, 1);
        }
        eachPlayerHand.sort((a, b) => a - b);
        hands.push(eachPlayerHand);
    }
    return hands;
}

export function isLevelComplete(state: GameState): boolean {
    if (state.status !== 'playing') {
        return false;
    }
    const values: number[][] = Object.values(state.hands);

    if (values.length === 0) {
         return false;
    }

    for (const hand of values) {
        if (hand.length > 0) {
            return false;
        }
    }
    return true;
}

export function isGameOver(state: GameState): boolean {
    if (state.lives <= 0 && state.status === 'playing') {
        return true;
    }
    if (state.level === MAX_LEVEL && isLevelComplete(state)) {
        return true;
    }
    if (state.status === 'finished') {
        return true;
    }
    return false;
}

export function playCard(
    state: GameState,
    playerId: string
): GameState {
    if (state.status !== 'playing') {
        throw new Error('Invalid Game status');
    }
    if (isGameOver(state)) {
        throw new Error('Game is over, player can not play cards');
    }
    if (!state.players.some(player => player.playerId === playerId)) {
        throw new Error('Player not found');
    }
    const playerHand = state.hands[playerId];
    if (playerHand === undefined || playerHand.length === 0) {
        throw new Error('Players need cards to play');
    }
    const card = playerHand[0];
    if (card === undefined) {
        throw new Error('Card is required');
    }
    let outOfOrder = false;
    const values = Object.values(state.hands);
    for (const hand of values) {
        const lowestCard = hand[0];
        if (lowestCard !== undefined && card > lowestCard) {
            outOfOrder = true;
            break;
        }
    }

    const newLives = outOfOrder ? state.lives - 1 : state.lives;
    
    const newHands: Record<string, number[]> = {};
    for (const [id, hand] of Object.entries(state.hands)) {
        newHands[id] = hand.filter(value => value > card);
    }
    const newPile = [...state.pile, card];
    return {
        ...state,
        lives: newLives,
        hands: newHands,
        pile: newPile
    };
}