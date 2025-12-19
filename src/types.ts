export interface Ingredient {
    name: string;
    amount: number;
    unit: string;
    recipeName?: string;
}

export interface CookingStep {
    description: string;
    timerSeconds?: number;
    imageUrl?: string;
}

export interface Recipe {
    id: string;
    title: string;
    description: string;
    baseServings: number; // The standard servings this recipe is based on
    cookingTimeMinutes: number;
    difficulty: '쉬움' | '보통' | '어려움';
    ingredients: Ingredient[];
    steps: CookingStep[];
    imageUrl?: string;
}
