import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useRecipes } from '../context/RecipeContext';
import type { Recipe, Ingredient, CookingStep } from '../types';

export function CreateRecipePage() {
    const navigate = useNavigate();
    const { id } = useParams();
    const { recipes, addRecipe, updateRecipe } = useRecipes();
    const isEditMode = Boolean(id);

    // Form States
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [baseServings, setBaseServings] = useState(2);
    const [cookingTime, setCookingTime] = useState(30);
    const [difficulty, setDifficulty] = useState<Recipe['difficulty']>('보통');

    // Dynamic Lists
    const [ingredients, setIngredients] = useState<Ingredient[]>([]);
    const [steps, setSteps] = useState<CookingStep[]>([]);

    // Temp Inputs for dynamic lists
    const [tempIngredient, setTempIngredient] = useState<Ingredient>({ name: '', amount: 0, unit: '' });
    const [tempStep, setTempStep] = useState('');

    useEffect(() => {
        if (isEditMode && recipes.length > 0) {
            const recipeToEdit = recipes.find(r => r.id === id);
            if (recipeToEdit) {
                setTitle(recipeToEdit.title);
                setDescription(recipeToEdit.description);
                setBaseServings(recipeToEdit.baseServings);
                setCookingTime(recipeToEdit.cookingTimeMinutes);
                setDifficulty(recipeToEdit.difficulty);
                setIngredients(recipeToEdit.ingredients);
                setSteps(recipeToEdit.steps);
            }
        }
    }, [isEditMode, id, recipes]);

    const handleAddIngredient = () => {
        if (tempIngredient.name && tempIngredient.amount > 0) {
            setIngredients([...ingredients, tempIngredient]);
            setTempIngredient({ name: '', amount: 0, unit: '' });
        }
    };

    const handleAddStep = () => {
        if (tempStep) {
            setSteps([...steps, { description: tempStep }]);
            setTempStep('');
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (ingredients.length === 0 || steps.length === 0) {
            alert('재료와 조리 순서를 최소 하나 이상 입력해주세요.');
            return;
        }

        const newRecipe: Recipe = {
            id: isEditMode ? id! : Date.now().toString(),
            title,
            description,
            baseServings,
            cookingTimeMinutes: cookingTime,
            difficulty,
            ingredients,
            steps
        };

        if (isEditMode) {
            await updateRecipe(newRecipe);
        } else {
            await addRecipe(newRecipe);
        }
        navigate('/');
    };

    const sectionStyle = {
        background: 'var(--color-surface)',
        borderRadius: '16px',
        padding: '2rem',
        boxShadow: 'var(--shadow-sm)',
        marginBottom: '2rem'
    };

    const labelStyle = {
        display: 'block',
        marginBottom: '0.5rem',
        fontWeight: 'bold',
        color: 'var(--color-primary)'
    };

    const inputStyle = {
        width: '100%',
        padding: '0.8rem',
        border: '1px solid #eee',
        borderRadius: '8px',
        fontSize: '1rem',
        background: '#fafafa'
    };

    return (
        <div>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h2 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-header)', color: 'var(--color-primary)' }}>
                    {isEditMode ? '레시피 수정' : '새 레시피 등록'}
                </h2>
                <p style={{ color: 'var(--color-text-light)' }}>
                    {isEditMode ? '레시피 내용을 수정합니다' : '나만의 특별한 레시피를 메뉴에 추가하세요'}
                </p>
            </div>

            <form onSubmit={handleSubmit} style={{ maxWidth: '800px', margin: '0 auto' }}>

                {/* Basic Info */}
                <section style={sectionStyle}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', borderBottom: '2px solid var(--color-accent)', paddingBottom: '0.5rem', display: 'inline-block' }}>기본 정보</h3>

                    <div style={{ display: 'grid', gap: '1.5rem' }}>
                        <div>
                            <label style={labelStyle}>요리명</label>
                            <input
                                placeholder="예: 트러플 버섯 리조또"
                                value={title} onChange={e => setTitle(e.target.value)}
                                required
                                style={{ ...inputStyle, fontSize: '1.2rem', fontFamily: 'var(--font-header)' }}
                            />
                        </div>

                        <div>
                            <label style={labelStyle}>설명</label>
                            <textarea
                                placeholder="요리의 특징과 맛을 설명해주세요..."
                                value={description} onChange={e => setDescription(e.target.value)}
                                required
                                style={{ ...inputStyle, minHeight: '100px' }}
                            />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                            <div>
                                <label style={labelStyle}>인분</label>
                                <input type="number" min="1" value={baseServings} onChange={e => setBaseServings(Number(e.target.value))} style={inputStyle} />
                            </div>
                            <div>
                                <label style={labelStyle}>시간 (분)</label>
                                <input type="number" min="1" value={cookingTime} onChange={e => setCookingTime(Number(e.target.value))} style={inputStyle} />
                            </div>
                            <div>
                                <label style={labelStyle}>난이도</label>
                                <select value={difficulty} onChange={e => setDifficulty(e.target.value as any)} style={inputStyle}>
                                    <option value="쉬움">쉬움</option>
                                    <option value="보통">보통</option>
                                    <option value="어려움">어려움</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Ingredients */}
                <section style={sectionStyle}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', borderBottom: '2px solid var(--color-accent)', paddingBottom: '0.5rem', display: 'inline-block' }}>재료 목록</h3>

                    <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem' }}>
                        {ingredients.map((ing, i) => (
                            <li key={i} style={{ display: 'flex', alignItems: 'center', padding: '0.8rem 0', borderBottom: '1px dashed #eee' }}>
                                <span style={{ color: 'var(--color-accent)', marginRight: '1rem' }}>•</span>
                                <span style={{ flex: 1, fontWeight: 'bold' }}>{ing.name}</span>
                                <span style={{ color: 'var(--color-text-light)' }}>{ing.amount} {ing.unit}</span>
                            </li>
                        ))}
                    </ul>

                    <div style={{ display: 'flex', gap: '1rem', background: '#f8f8f8', padding: '1rem', borderRadius: '8px' }}>
                        <input
                            placeholder="재료명 (예: 양파)"
                            value={tempIngredient.name}
                            onChange={e => setTempIngredient({ ...tempIngredient, name: e.target.value })}
                            style={{ ...inputStyle, flex: 2 }}
                        />
                        <input
                            type="number"
                            placeholder="양"
                            value={tempIngredient.amount || ''}
                            onChange={e => setTempIngredient({ ...tempIngredient, amount: Number(e.target.value) })}
                            style={{ ...inputStyle, width: '80px' }}
                        />
                        <input
                            placeholder="단위"
                            value={tempIngredient.unit}
                            onChange={e => setTempIngredient({ ...tempIngredient, unit: e.target.value })}
                            style={{ ...inputStyle, width: '80px' }}
                        />
                        <button type="button" onClick={handleAddIngredient} style={{ borderRadius: '8px', padding: '0 1.5rem' }}>추가</button>
                    </div>
                </section>

                {/* Steps */}
                <section style={sectionStyle}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', borderBottom: '2px solid var(--color-accent)', paddingBottom: '0.5rem', display: 'inline-block' }}>조리 순서</h3>

                    <ol style={{ paddingLeft: '1.5rem', marginBottom: '2rem' }}>
                        {steps.map((s, i) => (
                            <li key={i} style={{ marginBottom: '1rem', lineHeight: '1.6' }}>
                                {s.description}
                            </li>
                        ))}
                    </ol>

                    <div style={{ display: 'flex', gap: '1rem', background: '#f8f8f8', padding: '1rem', borderRadius: '8px' }}>
                        <input
                            placeholder="설명을 입력하세요..."
                            value={tempStep}
                            onChange={e => setTempStep(e.target.value)}
                            style={{ ...inputStyle, flex: 1 }}
                        />
                        <button type="button" onClick={handleAddStep} style={{ borderRadius: '8px', padding: '0 1.5rem' }}>추가</button>
                    </div>
                </section>

                <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                    <button type="submit" style={{
                        padding: '1rem 3rem',
                        fontSize: '1.2rem',
                        background: 'var(--color-primary)',
                        color: 'white',
                        boxShadow: 'var(--shadow-lg)'
                    }}>
                        {isEditMode ? '수정 완료 ✨' : '레시피 저장 ✨'}
                    </button>
                </div>

            </form>
        </div>
    );
}
