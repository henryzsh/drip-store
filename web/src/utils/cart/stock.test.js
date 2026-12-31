import test from 'node:test';
import assert from 'node:assert/strict';
import { getRemainingStock } from './stock.js';

test('desconta todas as linhas do mesmo produto', () => {
    const cart = [
        { id: 1, selectedSize: '39', qty: 2 },
        { id: 1, selectedSize: '40', qty: 1 },
        { id: 2, qty: 5 },
    ];
    assert.equal(getRemainingStock({ id: 1, stock: 4 }, cart), 1);
});

test('fica negativo quando o carrinho passa do estoque', () => {
    assert.equal(getRemainingStock({ id: 1, stock: 0 }, [{ id: 1, qty: 2 }]), -2);
});

test('sem estoque informado não limita', () => {
    assert.equal(getRemainingStock({ id: 1 }, [{ id: 1, qty: 9 }]), Infinity);
});
