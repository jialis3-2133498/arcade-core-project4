import test from 'node:test';
import assert from 'node:assert/strict';
import { dealLevel } from '../src/index.js';

test('dealLevel deals one card to each player at level 1', () => {
    const hands = dealLevel(1, 2);

    assert.equal(hands.length, 2);
    for (const hand of hands) {
        assert.equal(hand.length, 1);
    }
});

test('dealLevel deals unique card to each player', () => {
    const hands = dealLevel(5, 4);

    const cards = hands.flat();
    assert.equal(new Set(cards).size, cards.length);
});

test('dealLevel deals cards to each player in ascending order', () => {
    const hands = dealLevel(5, 4);
    for (const hand of hands) {
        assert.deepEqual(hand, [...hand].sort((a, b) => a - b));
    }
});

test('dealLevel rejects invalid levels', () => {
    assert.throws(() => dealLevel(0, 2));
    assert.throws(() => dealLevel(6, 2));
    assert.throws(() => dealLevel(1.5, 2));

    // @ts-expect-error: Intentionally testing a non-numeric level
    assert.throws(() => dealLevel('3', 2));
});

test('dealLevel rejects invalid player number', () => {
    assert.throws(() => dealLevel(1, 1));
    assert.throws(() => dealLevel(1, 5));
    assert.throws(() => dealLevel(1, 2.5));

    // @ts-expect-error: Intentionally testing a non-numeric player count
    assert.throws(() => dealLevel(1, '2'));
});

test('dealLevel returns correct number of cards into correct number of players', () => {
    const hands = dealLevel(5, 4);
    assert.equal(hands.length, 4);
    for (const hand of hands) {
        assert.equal(hand.length, 5);
    }
});

test('dealLevel assigns cards with values only in between 1 and 100', () => {
    const cards = dealLevel(5, 4).flat();
    for (const card of cards) {
        assert.ok(Number.isInteger(card));
        assert.ok(card >= 1 && card <= 100);
    }
});

test('dealLevel supports a deterministic random function', () => {
    const hands = dealLevel(2, 2, () => 0);
    assert.deepEqual(hands, [[1, 2], [3, 4]]);
});