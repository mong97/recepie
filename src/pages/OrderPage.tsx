import { useOrder } from '../context/OrderContext';
import { Link } from 'react-router-dom';

export function OrderPage() {
    const { orderItems, clearOrder } = useOrder();

    const handleCopy = () => {
        const text = orderItems
            .map(item => `- ${item.name}: ${item.amount.toFixed(2)} ${item.unit}`)
            .join('\n');
        navigator.clipboard.writeText(text);
        alert('발주 목록이 복사되었습니다! 📋');
    };

    if (orderItems.length === 0) {
        return (
            <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                <h2>장보기 목록이 비었습니다 🛒</h2>
                <p>계산기에서 식재료를 추가해주세요.</p>
                <Link to="/calculator">
                    <button>계산기로 이동</button>
                </Link>
            </div>
        );
    }

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h2>🛒 최종 발주 목록</h2>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button onClick={handleCopy} style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-text)' }}>
                        목록 복사
                    </button>
                    <button onClick={() => {
                        if (confirm('목록을 초기화 하시겠습니까?')) clearOrder();
                    }} style={{ backgroundColor: '#ff4444', color: 'white', border: 'none' }}>
                        목록 삭제
                    </button>
                </div>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse', background: 'var(--color-surface)', borderRadius: '8px', overflow: 'hidden' }}>
                <thead>
                    <tr style={{ background: '#e0e0e0', textAlign: 'left' }}>
                        <th style={{ padding: '1rem' }}>품목명</th>
                        <th style={{ padding: '1rem', textAlign: 'right' }}>총 필요량</th>
                        <th style={{ padding: '1rem' }}>단위</th>
                    </tr>
                </thead>
                <tbody>
                    {orderItems.map((item, index) => (
                        <tr key={index} style={{ borderBottom: '1px solid #ccc' }}>
                            <td style={{ padding: '1rem' }}>{item.name}</td>
                            <td style={{ padding: '1rem', textAlign: 'right', fontWeight: 'bold' }}>
                                {parseFloat(item.amount.toFixed(2))}
                            </td>
                            <td style={{ padding: '1rem' }}>{item.unit}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
