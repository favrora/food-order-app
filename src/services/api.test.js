import { describe, expect, it } from 'vitest';
import { normalizeRecipes } from './api';

describe('normalizeRecipes', () => {
  it('maps API recipes to the product shape used by the UI', () => {
    expect(
      normalizeRecipes({
        recipes: [
          {
            id: 7,
            name: 'Pasta Primavera',
            cuisine: 'Italian',
            caloriesPerServing: 325,
            image: 'https://example.com/pasta.webp',
          },
        ],
      })
    ).toEqual([
      {
        id: 7,
        name: 'Pasta Primavera',
        french_name: 'Italian cuisine',
        rating_quality: '6.50',
        image: 'https://example.com/pasta.webp',
      },
    ]);
  });

  it('returns an empty list for an incomplete response', () => {
    expect(normalizeRecipes({})).toEqual([]);
  });
});
