import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { Recipe } from '../types';

interface RecipeContextType {
    recipes: Recipe[];
    addRecipe: (recipe: Recipe) => Promise<void>;
    updateRecipe: (recipe: Recipe) => Promise<void>;
    deleteRecipe: (id: string) => Promise<void>;
    isLoading: boolean;
    error: string | null;
}

const RecipeContext = createContext<RecipeContextType | undefined>(undefined);

export function RecipeProvider({ children }: { children: ReactNode }) {
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Fetch initial recipes from API
    const fetchRecipes = async () => {
        try {
            setIsLoading(true);
            const response = await fetch('http://localhost:3000/recipes');
            if (!response.ok) throw new Error('Failed to fetch recipes');
            const data = await response.json();
            setRecipes(data);
        } catch (err) {
            setError('Could not load recipes. Is the JSON server running?');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchRecipes();
    }, []);

    const addRecipe = async (recipe: Recipe) => {
        try {
            const response = await fetch('http://localhost:3000/recipes', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(recipe),
            });

            if (!response.ok) throw new Error('Failed to save recipe');

            const savedRecipe = await response.json();
            setRecipes(prev => [...prev, savedRecipe]); // Update local state with server response
        } catch (err) {
            alert('Failed to save recipe to server.');
            console.error(err);
        }
    };

    const updateRecipe = async (updatedRecipe: Recipe) => {
        try {
            const response = await fetch(`http://localhost:3000/recipes/${updatedRecipe.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(updatedRecipe),
            });

            if (!response.ok) throw new Error('Failed to update recipe');

            const savedRecipe = await response.json();
            setRecipes(prev => prev.map(r => r.id === savedRecipe.id ? savedRecipe : r));
        } catch (err) {
            alert('Failed to update recipe.');
            console.error(err);
        }
    };

    const deleteRecipe = async (id: string) => {
        try {
            const response = await fetch(`http://localhost:3000/recipes/${id}`, {
                method: 'DELETE',
            });

            if (!response.ok) throw new Error('Failed to delete recipe');

            setRecipes(prev => prev.filter(recipe => recipe.id !== id));
        } catch (err) {
            alert('Failed to delete recipe.');
            console.error(err);
        }
    };

    return (
        <RecipeContext.Provider value={{ recipes, addRecipe, updateRecipe, deleteRecipe, isLoading, error }}>
            {children}
        </RecipeContext.Provider>
    );
}

export function useRecipes() {
    const context = useContext(RecipeContext);
    if (context === undefined) {
        throw new Error('useRecipes must be used within a RecipeProvider');
    }
    return context;
}
