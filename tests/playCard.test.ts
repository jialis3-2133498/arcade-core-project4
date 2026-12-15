import test from 'node:test';
import assert from 'node:assert/strict';
import { playCard } from '../src/index.js';
import type { GameState } from '../src/index.js';

function createTestState(): GameState {
    return {
        roomId: 'room1',
        creatorId: 'p1',
        status: 'playing',
        result: null,
        players: [
            {
                playerId: 'p1',
                username: 'Alice',
                connected: true
            },
            {
                playerId: 'p2',
                username: 'Bob',
                connected: true
            }
        ],
        level: 2,
        lives: 2,
        hands: {
            p1: [12, 35],
            p2: [24, 68]
        },
        pile: []
    };
}

test('playCard does not deduct a life for a correct play', () => {
    const state = createTestState();
    const newState = playCard(state, 'p1');

    assert.equal(newState.lives, 2);
    assert.deepEqual(newState.hands.p1, [35]);
    assert.deepEqual(newState.hands.p2, [24, 68]);
    assert.deepEqual(newState.pile, [12]);
});

test('playCard deducts a life for an incorrect play', () => {
    const state = createTestState();
    const newState = playCard(state, 'p2');

    assert.equal(newState.lives, 1);
    assert.deepEqual(newState.hands.p1, [35]);
    assert.deepEqual(newState.hands.p2, [68]);
    assert.deepEqual(newState.pile, [24]);
});

test('playCard discards multiple cards', () => {
    const state = createTestState();
    state.hands.p1 = [12, 18];
    state.hands.p2 = [24, 68];

    const newState = playCard(state, 'p2');

    assert.equal(newState.lives, 1);
    assert.deepEqual(newState.hands.p1, []);
    assert.deepEqual(newState.hands.p2, [68]);
    assert.deepEqual(newState.pile, [24]);
});

test('playCard appends played card to existing pile', () => {
    const state = createTestState();
    state.pile = [5, 8];
    const newState = playCard(state, 'p1');

    assert.equal(newState.lives, 2);
    assert.deepEqual(newState.hands.p1, [35]);
    assert.deepEqual(newState.hands.p2, [24, 68]);
    assert.deepEqual(newState.pile, [5, 8, 12]);
});

test('playCard does not mutate the original state', () => {
    const state = createTestState();
    const originalState = structuredClone(state);
    playCard(state, 'p2');
    assert.deepEqual(state, originalState);
});

test('playCard throws errors when invalid player plays', () => {
    const state = createTestState();
    assert.throws(() => playCard(state, 'p3'));
});

test('playCard throws errors when players have empty hand', () => {
    const state = createTestState();
    state.hands.p1 = [];
    assert.throws(() => playCard(state, 'p1'));
});

test('playCard throws errors when the game is over', () => {
    const state = createTestState();
    state.lives = 0;
    assert.throws(() => playCard(state, 'p1'));
});
