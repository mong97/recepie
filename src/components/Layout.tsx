import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';

interface LayoutProps {
    children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
    const { orderItems } = useOrder();

    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', width: '100%', background: 'var(--color-background)' }}>
            <header style={{
                padding: '2rem 2rem',
                borderBottom: '1px solid rgba(45, 106, 79, 0.1)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: 'var(--color-surface)',
                boxShadow: 'var(--shadow-sm)',
                position: 'sticky',
                top: 0,
                zIndex: 100
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontSize: '2rem' }}>🍳</span>
                    <h1 style={{ fontSize: '1.8rem', margin: 0, fontFamily: 'var(--font-header)', letterSpacing: '-0.5px' }}>
                        Recepie <span style={{ color: 'var(--color-accent)', fontStyle: 'italic' }}>Class</span>
                    </h1>
                </div>

                <nav style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                    <Link to="/" style={{
                        color: 'var(--color-text)',
                        textTransform: 'uppercase',
                        fontSize: '0.9rem',
                        letterSpacing: '1px'
                    }}>
                        레시피 목록
                    </Link>
                    <Link to="/calculator" style={{
                        color: 'var(--color-text)',
                        textTransform: 'uppercase',
                        fontSize: '0.9rem',
                        letterSpacing: '1px'
                    }}>
                        식재료 계산기
                    </Link>

                    <Link to="/orders" style={{ display: 'flex', alignItems: 'center', color: 'var(--color-text)' }}>
                        <span style={{ fontSize: '1.2rem' }}>🛒</span>
                        {orderItems.length > 0 && (
                            <span style={{
                                marginLeft: '0.5rem',
                                background: 'var(--color-accent)',
                                color: 'white',
                                width: '20px',
                                height: '20px',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                borderRadius: '50%',
                                fontSize: '0.75rem',
                                fontWeight: 'bold'
                            }}>
                                {orderItems.length}
                            </span>
                        )}
                    </Link>

                    <Link to="/create-recipe" style={{
                        background: 'var(--color-primary)',
                        color: 'white',
                        padding: '0.6rem 1.2rem',
                        borderRadius: '30px',
                        fontSize: '0.9rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                        boxShadow: 'var(--shadow-md)'
                    }}>
                        + 레시피 등록
                    </Link>
                </nav>
            </header>

            <main style={{ flex: 1, padding: '3rem 2rem', maxWidth: '1000px', margin: '0 auto', width: '100%' }}>
                {children}
            </main>

            <footer style={{
                textAlign: 'center',
                padding: '2rem',
                borderTop: '1px solid rgba(0,0,0,0.05)',
                color: 'var(--color-text-light)',
                fontFamily: 'var(--font-body)',
                fontSize: '0.9rem'
            }}>
                <p style={{ marginBottom: '0.5rem' }}>맛있는 하루 되세요!</p>
                © {new Date().getFullYear()} Recepie Class - 강사님을 위한 도구
            </footer>
        </div>
    );
}
