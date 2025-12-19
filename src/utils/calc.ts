import type { Ingredient } from '../types';

/**
 * Scales a list of ingredients based on the ratio of target servings to base servings.
 * @param ingredients The list of original ingredients.
 * @param baseServings The number of servings the recipe is originally for.
 * @param targetServings The number of servings desired.
 * @returns A new list of ingredients with scaled amounts.
 */
export function scaleIngredients(
    ingredients: Ingredient[],
    baseServings: number,
    targetServings: number
): Ingredient[] {
    if (baseServings <= 0 || targetServings < 0) {
        return ingredients;
    }

    const ratio = targetServings / baseServings;

    return ingredients.map((ing) => ({
        ...ing,
        amount: parseFloat((ing.amount * ratio).toFixed(2)), // Keep 2 decimal places
    }));
}
