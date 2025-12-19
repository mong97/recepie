import type { Recipe } from '../types';

export const initialRecipes: Recipe[] = [
    {
        id: 'kimchi-fried-rice',
        title: '김치볶음밥',
        description: '잘 익은 김치로 만드는 매콤하고 간단한 한 그릇 요리.',
        baseServings: 2,
        cookingTimeMinutes: 15,
        difficulty: '쉬움',
        imageUrl: 'https://images.unsplash.com/photo-1583224964978-2257b96070d3?q=80&w=2669&auto=format&fit=crop',
        ingredients: [
            { name: '김치', amount: 200, unit: 'g' },
            { name: '밥', amount: 2, unit: '공기' },
            { name: '고추장', amount: 1, unit: '큰술' },
            { name: '참기름', amount: 1, unit: '큰술' },
            { name: '계란', amount: 2, unit: '개' },
        ],
        steps: [
            { description: '김치를 가위나 칼로 잘게 썰어줍니다.' },
            { description: '식용유를 두른 팬에 김치를 넣고 3분간 볶습니다.', timerSeconds: 180 },
            { description: '밥과 고추장을 넣고 골고루 섞으며 볶아줍니다.' },
            { description: '불을 끄고 참기름을 두른 뒤, 계란후라이를 올려 마무리합니다.' },
        ],
    },
    {
        id: 'soybean-paste-stew',
        title: '된장찌개',
        description: '구수한 된장과 두부, 야채가 어우러진 한국인의 소울 푸드.',
        baseServings: 4,
        cookingTimeMinutes: 30,
        difficulty: '쉬움',
        imageUrl: 'https://images.unsplash.com/photo-1596232230328-9104043f1105?q=80&w=2636&auto=format&fit=crop',
        ingredients: [
            { name: '물', amount: 800, unit: 'ml' },
            { name: '된장', amount: 3, unit: '큰술' },
            { name: '두부', amount: 1, unit: '모' },
            { name: '애호박', amount: 0.5, unit: '개' },
            { name: '감자', amount: 1, unit: '개' },
            { name: '양파', amount: 0.5, unit: '개' },
            { name: '대파', amount: 1, unit: '대' },
            { name: '다진마늘', amount: 1, unit: '큰술' },
        ],
        steps: [
            { description: '모든 야채와 두부를 먹기 좋은 크기로 썰어줍니다.' },
            { description: '끓는 물에 된장을 잘 풀어줍니다.' },
            { description: '감자와 애호박을 먼저 넣고 10분간 끓입니다.', timerSeconds: 600 },
            { description: '두부, 양파, 다진마늘을 넣고 5분간 더 끓여 완성합니다.' },
        ],
    },
];
