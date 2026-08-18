// @vitest-environment jsdom

import { beforeEach, describe, expect, it } from 'vitest';
import reducer, {
  addToCart,
  clearItemFromCart,
  removeFromCart,
} from './cartSlice';

const product = {
  name: 'Pasta Primavera',
  french_name: 'Italian cuisine',
  rating_quality: '6.50',
};

describe('cartSlice', () => {
  beforeEach(() => localStorage.clear());

  it('adds, increments, and removes products while keeping the total correct', () => {
    let state = reducer(undefined, addToCart(product));
    state = reducer(state, addToCart(product));

    expect(state.items[0].quantity).toBe(2);
    expect(state.total).toBe(13);

    state = reducer(state, removeFromCart(product.name));

    expect(state.items[0].quantity).toBe(1);
    expect(state.total).toBe(6.5);
  });

  it('clears a product and persists the resulting cart', () => {
    const populated = reducer(undefined, addToCart(product));
    const state = reducer(populated, clearItemFromCart(product.name));

    expect(state).toEqual({ items: [], total: 0 });
    expect(JSON.parse(localStorage.getItem('cart'))).toEqual(state);
  });
});
