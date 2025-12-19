import { useState, useMemo } from 'react';
import { scaleIngredients } from '../utils/calc';
import { useOrder } from '../context/OrderContext';
import { useRecipes } from '../context/RecipeContext';
import { useNavigate } from 'react-router-dom';


export function CalculatorPage() {
    const { recipes } = useRecipes();
    const [selectedRecipeId, setSelectedRecipeId] = useState<string>(recipes[0]?.id || '');
    const [targetServings, setTargetServings] = useState<number>(0);
    const { addToOrder } = useOrder();
    const navigate = useNavigate();

    const selectedRecipe = useMemo(() =>
        recipes.find(r => r.id === selectedRecipeId),
        [selectedRecipeId, recipes]
    );

    // Initialize target servings to base servings when recipe is first selected
    useMemo(() => {
        if (selectedRecipe && targetServings === 0) {
            setTargetServings(selectedRecipe.baseServings);
        }
    }, [selectedRecipe]);

    const scaledIngredients = useMemo(() => {
        if (!selectedRecipe || targetServings <= 0) return [];
        return scaleIngredients(selectedRecipe.ingredients, selectedRecipe.baseServings, targetServings);
    }, [selectedRecipe, targetServings]);

    const handleAddToOrder = () => {
        if (!selectedRecipe) return;
        const itemsToAdd = scaledIngredients.map(ing => ({
            ...ing,
            recipeName: selectedRecipe.title
        }));
        addToOrder(itemsToAdd);
        navigate('/orders');
    };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h2 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-header)', color: 'var(--color-primary)' }}>식재료 계산기</h2>
                <p style={{ color: 'var(--color-text-light)' }}>수업 인원에 맞춰 정확한 식재료 양을 계산하세요</p>
            </div>

            <div style={{
                background: 'var(--color-surface)',
                padding: '2rem',
                borderRadius: '16px',
                boxShadow: 'var(--shadow-md)',
                marginBottom: '2rem'
            }}>
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>메뉴 선택</label>
                        <select
                            value={selectedRecipeId}
                            onChange={(e) => {
                                setSelectedRecipeId(e.target.value);
                                const recipe = recipes.find(r => r.id === e.target.value);
                                if (recipe) setTargetServings(recipe.baseServings);
                            }}
                            style={{
                                width: '100%',
                                padding: '1rem',
                                borderRadius: '8px',
                                border: '1px solid #eee',
                                fontSize: '1.1rem',
                                fontFamily: 'var(--font-header)',
                                background: '#fafafa'
                            }}
                        >
                            {recipes.map(r => (
                                <option key={r.id} value={r.id}>{r.title}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>학생 수 (명)</label>
                        <input
                            type="number"
                            min="1"
                            value={targetServings || ''}
                            onChange={(e) => setTargetServings(parseInt(e.target.value) || 0)}
                            style={{
                                width: '100%',
                                padding: '1rem',
                                borderRadius: '8px',
                                border: '1px solid #eee',
                                fontSize: '1.1rem',
                                textAlign: 'center',
                                fontWeight: 'bold',
                                color: 'var(--color-accent)'
                            }}
                        />
                    </div>
                </div>

                {selectedRecipe && (
                    <div style={{ background: 'var(--color-background)', padding: '1.5rem', borderRadius: '12px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', paddingBottom: '0.5rem', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                            <span style={{ fontWeight: 'bold', color: 'var(--color-text-light)' }}>재료명</span>
                            <span style={{ fontWeight: 'bold', color: 'var(--color-text-light)' }}>필요량</span>
                        </div>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            {scaledIngredients.map((ing, index) => (
                                <li key={index} style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    padding: '0.8rem 0',
                                    borderBottom: index !== scaledIngredients.length - 1 ? '1px dashed #eee' : 'none'
                                }}>
                                    <span style={{ fontWeight: '600' }}>{ing.name}</span>
                                    <span style={{ fontFamily: 'monospace', fontSize: '1.1rem', color: 'var(--color-primary)' }}>
                                        {ing.amount.toLocaleString()} {ing.unit}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>

            <div style={{ textAlign: 'center' }}>
                <button
                    onClick={handleAddToOrder}
                    disabled={!selectedRecipe || targetServings <= 0}
                    style={{
                        padding: '1rem 3rem',
                        fontSize: '1.2rem',
                        opacity: (!selectedRecipe || targetServings <= 0) ? 0.5 : 1,
                        background: 'var(--color-primary)',
                        color: 'white',
                        boxShadow: 'var(--shadow-lg)'
                    }}
                >
                    발주 목록에 담기 🛒
                </button>
            </div>
        </div>
    );
}
