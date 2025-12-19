import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useRecipes } from '../context/RecipeContext';

const RecipeCardImage = ({ src, title }: { src?: string, title: string }) => {
    const [hasError, setHasError] = useState(false);

    if (!src || hasError) {
        return (
            <div style={{ height: '220px', background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#aaa', fontSize: '2rem' }}>
                🍳
            </div>
        );
    }

    return (
        <div style={{ height: '220px', overflow: 'hidden' }}>
            <img
                src={src}
                alt={title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onError={() => setHasError(true)}
                referrerPolicy="no-referrer"
            />
        </div>
    );
};

export function HomePage() {

    const { recipes, isLoading, error, deleteRecipe } = useRecipes();
    const navigate = useNavigate();

    const handleDelete = async (e: React.MouseEvent, id: string, title: string) => {
        e.preventDefault(); // Prevent Link navigation if wrapped
        if (confirm(`'${title}' 레시피를 삭제하시겠습니까?`)) {
            await deleteRecipe(id);
        }
    };

    const handleEdit = (e: React.MouseEvent, id: string) => {
        e.preventDefault();
        navigate(`/edit/${id}`);
    };

    if (isLoading) return <div style={{ textAlign: 'center', marginTop: '3rem', fontSize: '1.2rem', color: 'var(--color-text-light)' }}>메뉴 준비 중... ⏳</div>;
    if (error) return <div style={{ textAlign: 'center', marginTop: '3rem', color: 'red' }}>⚠️ {error}</div>;

    return (
        <div>
            <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: 'var(--color-primary)' }}>오늘의 메뉴</h2>
                <div style={{ width: '60px', height: '3px', background: 'var(--color-accent)', margin: '0 auto' }}></div>
                <p style={{ marginTop: '1rem', color: 'var(--color-text-light)', fontStyle: 'italic' }}>
                    수업할 요리를 선택해주세요.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2.5rem' }}>
                {recipes.map(recipe => (
                    <div key={recipe.id} style={{
                        background: 'var(--color-surface)',
                        borderRadius: '16px',
                        overflow: 'hidden',
                        boxShadow: 'var(--shadow-md)',
                        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                        cursor: 'default'
                    }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-5px)';
                            e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                        }}
                    >
                        <Link to={`/recipe/${recipe.id}`} style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>
                            <RecipeCardImage src={recipe.imageUrl} title={recipe.title} />
                        </Link>

                        <div style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                                <div>
                                    <h3 style={{ margin: 0, fontSize: '1.4rem', fontFamily: 'var(--font-header)', color: 'var(--color-text)' }}>{recipe.title}</h3>
                                    <span style={{
                                        fontSize: '0.9rem',
                                        color: 'var(--color-accent)',
                                        fontWeight: 'bold',
                                        whiteSpace: 'nowrap',
                                        marginTop: '0.2rem',
                                        display: 'inline-block'
                                    }}>
                                        {recipe.cookingTimeMinutes} 분
                                    </span>
                                </div>
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <button
                                        onClick={(e) => handleEdit(e, recipe.id)}
                                        style={{
                                            padding: '0.4rem',
                                            fontSize: '0.9rem',
                                            background: 'var(--color-background)',
                                            color: 'var(--color-text-light)',
                                            border: '1px solid #eee',
                                            cursor: 'pointer',
                                            borderRadius: '50%',
                                            width: '32px',
                                            height: '32px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            boxShadow: 'none'
                                        }}
                                        title="수정"
                                    >
                                        ✏️
                                    </button>
                                    <button
                                        onClick={(e) => handleDelete(e, recipe.id, recipe.title)}
                                        style={{
                                            padding: '0.4rem',
                                            fontSize: '0.9rem',
                                            background: 'var(--color-background)',
                                            color: '#ff6b6b',
                                            border: '1px solid #eee',
                                            cursor: 'pointer',
                                            borderRadius: '50%',
                                            width: '32px',
                                            height: '32px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            boxShadow: 'none'
                                        }}
                                        title="삭제"
                                    >
                                        🗑️
                                    </button>
                                </div>
                            </div>
                            <p style={{ margin: '0 0 1.2rem 0', fontSize: '0.95rem', color: 'var(--color-text-light)', lineHeight: '1.5' }}>
                                {recipe.description}
                            </p>

                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                <span style={{
                                    fontSize: '0.8rem',
                                    padding: '0.3rem 0.8rem',
                                    background: 'rgba(45, 106, 79, 0.08)',
                                    color: 'var(--color-primary)',
                                    borderRadius: '20px',
                                    fontWeight: '600',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.5px'
                                }}>
                                    {recipe.difficulty}
                                </span>
                                <span style={{
                                    fontSize: '0.8rem',
                                    padding: '0.3rem 0.8rem',
                                    border: '1px solid #ddd',
                                    color: 'var(--color-text-light)',
                                    borderRadius: '20px'
                                }}>
                                    기본 {recipe.baseServings}인분
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div style={{ marginTop: '4rem', textAlign: 'center', padding: '2rem', border: '1px dashed var(--color-accent)', borderRadius: '12px', background: 'rgba(212, 163, 115, 0.05)' }}>
                <p style={{ fontSize: '1.1rem', marginBottom: '1rem', fontFamily: 'var(--font-header)' }}>식재료 양을 계산해야 하나요?</p>
                <Link to="/calculator">
                    <button style={{
                        fontSize: '1rem',
                        padding: '0.8rem 2rem',
                        background: 'transparent',
                        color: 'var(--color-primary)',
                        border: '2px solid var(--color-primary)',
                        boxShadow: 'none'
                    }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = 'var(--color-primary)';
                            e.currentTarget.style.color = 'white';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.color = 'var(--color-primary)';
                        }}
                    >
                        계산기 열기 →
                    </button>
                </Link>
            </div>
        </div>
    );
}
