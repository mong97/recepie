import { useParams, useNavigate, Link } from 'react-router-dom';
import { useRecipes } from '../context/RecipeContext';
import { useState } from 'react';

const RecipeDetailImage = ({ src, title }: { src?: string, title: string }) => {
    const [hasError, setHasError] = useState(false);

    if (!src || hasError) {
        return (
            <div style={{ height: '400px', background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#aaa', fontSize: '3rem', borderRadius: '16px' }}>
                🍳
            </div>
        );
    }

    return (
        <img
            src={src}
            alt={title}
            style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '16px', boxShadow: 'var(--shadow-md)' }}
            onError={() => setHasError(true)}
            referrerPolicy="no-referrer"
        />
    );
};

export function RecipeDetailPage() {
    const { id } = useParams();
    const { recipes } = useRecipes();
    const navigate = useNavigate();

    const recipe = recipes.find(r => r.id === id);

    if (!recipe) {
        return (
            <div style={{ textAlign: 'center', marginTop: '4rem' }}>
                <h2 style={{ color: 'var(--color-primary)' }}>레시피를 찾을 수 없습니다. 😢</h2>
                <button onClick={() => navigate('/')} style={{ marginTop: '1rem', padding: '0.8rem 1.5rem', background: 'var(--color-primary)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>
                    홈으로 돌아가기
                </button>
            </div>
        );
    }

    return (
        <div>
            <button
                onClick={() => navigate('/')}
                style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--color-text-light)',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    marginBottom: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                }}
            >
                ← 메뉴 목록으로 돌아가기
            </button>

            <RecipeDetailImage src={recipe.imageUrl} title={recipe.title} />

            <div style={{ padding: '2rem 0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1rem' }}>
                    <h1 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-header)', color: 'var(--color-primary)', margin: 0 }}>
                        {recipe.title}
                    </h1>
                    <div style={{ display: 'flex', gap: '1rem', color: 'var(--color-accent)', fontWeight: 'bold' }}>
                        <span>⏱️ {recipe.cookingTimeMinutes}분</span>
                        <span>👥 {recipe.baseServings}인분</span>
                        <span>📊 {recipe.difficulty}</span>
                    </div>
                </div>

                <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: 'var(--color-text-light)', marginBottom: '3rem' }}>
                    {recipe.description}
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '3rem' }}>
                    {/* Ingredients Column */}
                    <div>
                        <h2 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-header)', color: 'var(--color-text)', borderBottom: '2px solid var(--color-accent)', paddingBottom: '0.5rem', display: 'inline-block', marginBottom: '1.5rem' }}>
                            재료 준비
                        </h2>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            {recipe.ingredients.map((ing, index) => (
                                <li key={index} style={{ padding: '0.8rem 0', borderBottom: '1px dashed #eee', display: 'flex', justifyContent: 'space-between', fontSize: '1rem' }}>
                                    <span style={{ fontWeight: '600' }}>{ing.name}</span>
                                    <span style={{ color: 'var(--color-text-light)' }}>{ing.amount} {ing.unit}</span>
                                </li>
                            ))}
                        </ul>

                        <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#f9f9f9', borderRadius: '12px', textAlign: 'center' }}>
                            <p style={{ marginBottom: '1rem', fontSize: '0.9rem', color: '#666' }}>인원수에 맞춰 양을 계산하고 싶으신가요?</p>
                            <Link to="/calculator" state={{ recipeId: recipe.id }}>
                                <button style={{
                                    padding: '0.8rem 1.5rem',
                                    background: 'var(--color-surface)',
                                    border: '1px solid var(--color-primary)',
                                    color: 'var(--color-primary)',
                                    borderRadius: '30px',
                                    cursor: 'pointer',
                                    fontWeight: 'bold',
                                    width: '100%'
                                }}>
                                    🧮 식재료 계산기로 이동
                                </button>
                            </Link>
                        </div>
                    </div>

                    {/* Cooking Steps Column */}
                    <div>
                        <h2 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-header)', color: 'var(--color-text)', borderBottom: '2px solid var(--color-accent)', paddingBottom: '0.5rem', display: 'inline-block', marginBottom: '1.5rem' }}>
                            조리 순서
                        </h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {recipe.steps.map((step, index) => (
                                <div key={index} style={{ display: 'flex', gap: '1rem' }}>
                                    <div style={{
                                        minWidth: '32px',
                                        height: '32px',
                                        background: 'var(--color-primary)',
                                        color: 'white',
                                        borderRadius: '50%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontWeight: 'bold',
                                        marginTop: '0.2rem'
                                    }}>
                                        {index + 1}
                                    </div>
                                    <p style={{ margin: 0, fontSize: '1.05rem', lineHeight: '1.6', color: 'var(--color-text)' }}>
                                        {step.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
