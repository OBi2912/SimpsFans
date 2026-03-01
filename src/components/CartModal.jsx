import React, { useState, useEffect } from 'react';
import { useStore } from '../store';
import { translations } from '../translations';

const CartModal = ({ isOpen, onClose }) => {
    const { cart, removeFromCart, updateQuantity, clearCart, language } = useStore();
    const t = translations[language];

    const [step, setStep] = useState('cart'); // 'cart' | 'checkout' | 'success'
    const [form, setForm] = useState({
        name: '',
        email: '',
        paymentMethod: 'card',
        cardNumber: '',
        cardExpiry: '',
        cardCvv: '',
        paypalEmail: ''
    });
    const [error, setError] = useState(null);
    const [processing, setProcessing] = useState(false);

    // Keyboard listener for Escape key
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
            if ((e.key === 'x' || e.key === 'X') && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
                onClose();
            }
        };
        if (isOpen) {
            window.addEventListener('keydown', handleKeyDown);
            // Prevent body scroll when modal is open
            document.body.style.overflow = 'hidden';
        }
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, onClose]);

    // Reset step when opening
    useEffect(() => {
        if (isOpen) {
            setStep('cart');
            setError(null);
        }
    }, [isOpen]);

    const calculateTotal = () => {
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
    };

    const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const handlePlaceOrder = (e) => {
        e.preventDefault();
        setError(null);

        if (!form.name.trim() || !validateEmail(form.email)) {
            setError(t.checkout_fill_contact);
            return;
        }

        if (form.paymentMethod === 'card') {
            const num = form.cardNumber.replace(/\s+/g, '');
            if (!/^\d{13,19}$/.test(num) || !/^\d{3,4}$/.test(form.cardCvv)) {
                setError(t.checkout_err_card);
                return;
            }
        }

        if (form.paymentMethod === 'paypal' && !validateEmail(form.paypalEmail)) {
            setError(t.checkout_err_paypal);
            return;
        }

        setProcessing(true);
        setTimeout(() => {
            setProcessing(false);
            setStep('success');
            setTimeout(() => clearCart(), 100);
        }, 1500);
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <div className="glass-panel modal-content animate-fade-in" style={{
                maxWidth: '600px',
                width: '94%',
                height: 'auto',
                maxHeight: 'calc(100vh - 4rem)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative'
            }}>
                {/* Close Button */}
                <button onClick={onClose} style={{
                    position: 'absolute',
                    top: '1.5rem',
                    right: '1.5rem',
                    background: 'none',
                    border: 'none',
                    fontSize: '2rem',
                    cursor: 'pointer',
                    color: 'var(--text-secondary)',
                    zIndex: 10
                }}>&times;</button>

                {/* Modal Header */}
                <div style={{ padding: '2rem 2rem 0' }}>
                    <h2 className="simpsons-font" style={{ fontSize: '3rem', margin: 0, color: 'var(--simpson-yellow)', textShadow: '2px 2px 0 #000' }}>
                        {step === 'cart' ? t.cart_title : step === 'checkout' ? t.checkout_header : t.checkout_success}
                    </h2>
                </div>

                {/* Modal Body */}
                <div style={{ flex: 1, overflowY: 'auto', padding: '2rem' }}>

                    {step === 'cart' && (
                        <>
                            {cart.length === 0 ? (
                                <div style={{ textAlign: 'center', padding: '4rem 0' }}>
                                    <div style={{ fontSize: '5rem', marginBottom: '1.5rem' }}>🍩</div>
                                    <p style={{
                                        fontSize: '1.75rem',
                                        color: 'var(--text-primary)',
                                        fontWeight: '700',
                                        maxWidth: '400px',
                                        margin: '0 auto'
                                    }}>{t.cart_empty}</p>
                                    <button className="btn btn-primary" onClick={onClose} style={{ marginTop: '2rem' }}>
                                        {t.nav_shop}
                                    </button>
                                </div>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                    {cart.map(item => (
                                        <div key={item.id} className="cart-item" style={{
                                            display: 'flex',
                                            gap: '1.5rem',
                                            background: 'var(--card-bg)',
                                            padding: '1.5rem',
                                            borderRadius: '20px',
                                            border: '1px solid var(--card-border)',
                                            alignItems: 'center'
                                        }}>
                                            <div className="cart-item-img-container" style={{
                                                width: '100px',
                                                height: '100px',
                                                background: 'var(--gift-bg)',
                                                borderRadius: '15px',
                                                padding: '10px',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center'
                                            }}>
                                                <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                                            </div>

                                            <div style={{ flex: 1 }}>
                                                <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.25rem' }}>
                                                    {item.titleKey ? t[item.titleKey] : item.title}
                                                </h3>
                                                <p style={{ margin: 0, color: 'var(--accent-color)', fontWeight: '800', fontSize: '1.2rem' }}>
                                                    ${(item.price * item.quantity).toFixed(2)}
                                                </p>
                                            </div>

                                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '1rem' }}>
                                                <div style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '1rem',
                                                    background: 'var(--bg-color)',
                                                    padding: '0.5rem 1rem',
                                                    borderRadius: '30px',
                                                    border: '1px solid var(--card-border)'
                                                }}>
                                                    <button onClick={() => updateQuantity(item.id, -1)} className="qty-btn">-</button>
                                                    <span style={{ fontWeight: 'bold', minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
                                                    <button onClick={() => updateQuantity(item.id, 1)} className="qty-btn">+</button>
                                                </div>
                                                <button onClick={() => removeFromCart(item.id)} style={{
                                                    background: 'none',
                                                    border: 'none',
                                                    color: 'var(--bart-red)',
                                                    cursor: 'pointer',
                                                    fontWeight: 'bold',
                                                    fontSize: '0.9rem',
                                                    textDecoration: 'underline'
                                                }}>{t.cart_remove}</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </>
                    )}

                    {step === 'checkout' && (
                        <form onSubmit={handlePlaceOrder} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            <section>
                                <h3 style={{ marginBottom: '1.2rem', fontFamily: 'Outfit' }}>{t.checkout_shipping}</h3>
                                <div style={{ display: 'grid', gap: '1rem' }}>
                                    <input
                                        type="text"
                                        placeholder={t.checkout_name}
                                        className="premium-input"
                                        required
                                        value={form.name}
                                        onChange={e => setForm({ ...form, name: e.target.value })}
                                    />
                                    <input
                                        type="email"
                                        placeholder={t.checkout_email}
                                        className="premium-input"
                                        required
                                        value={form.email}
                                        onChange={e => setForm({ ...form, email: e.target.value })}
                                    />
                                </div>
                            </section>

                            <section>
                                <h3 style={{ marginBottom: '1.2rem', fontFamily: 'Outfit' }}>{t.checkout_payment}</h3>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
                                    {['card', 'paypal', 'cod'].map(m => (
                                        <button
                                            key={m}
                                            type="button"
                                            onClick={() => setForm({ ...form, paymentMethod: m })}
                                            className={`payment-choice ${form.paymentMethod === m ? 'active' : ''}`}
                                        >
                                            {m === 'card' ? '💳' : m === 'paypal' ? '🅿️' : '🍺'}
                                            <span style={{ display: 'block', fontSize: '0.8rem', marginTop: '0.5rem' }}>
                                                {m === 'card' ? t.checkout_card : m === 'paypal' ? t.checkout_paypal : t.checkout_cod}
                                            </span>
                                        </button>
                                    ))}
                                </div>

                                {form.paymentMethod === 'card' && (
                                    <div style={{ display: 'grid', gap: '1rem' }}>
                                        <input type="text" placeholder={t.checkout_card_number} className="premium-input" value={form.cardNumber} onChange={e => setForm({ ...form, cardNumber: e.target.value })} />
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                            <input type="text" placeholder={t.checkout_card_expiry} className="premium-input" value={form.cardExpiry} onChange={e => setForm({ ...form, cardExpiry: e.target.value })} />
                                            <input type="text" placeholder={t.checkout_card_cvv} className="premium-input" value={form.cardCvv} onChange={e => setForm({ ...form, cardCvv: e.target.value })} />
                                        </div>
                                    </div>
                                )}

                                {form.paymentMethod === 'paypal' && (
                                    <input type="email" placeholder={t.checkout_paypal_email} className="premium-input" value={form.paypalEmail} onChange={e => setForm({ ...form, paypalEmail: e.target.value })} />
                                )}
                            </section>

                            {error && <div className="error-msg">{error}</div>}
                        </form>
                    )}

                    {step === 'success' && (
                        <div style={{ textAlign: 'center', padding: '3rem 0', animation: 'fadeIn 0.5s ease' }}>
                            <div className="success-icon">✨</div>
                            <h3 className="simpsons-font" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{t.checkout_success}</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '400px', margin: '0 auto' }}>
                                {t.checkout_success_desc}
                            </p>
                            <button className="btn btn-primary" onClick={onClose} style={{ marginTop: '3rem', padding: '1.2rem 3rem' }}>
                                {t.checkout_close}
                            </button>
                        </div>
                    )}
                </div>

                {/* Modal Footer */}
                {cart.length > 0 && step !== 'success' && (
                    <div style={{ padding: '2rem', borderTop: '1px solid var(--card-border)', background: 'rgba(255,255,255,0.05)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{t.cart_total}</span>
                            <span style={{ fontSize: '2rem', fontWeight: '900', color: 'var(--simpson-yellow)', textShadow: '1px 1px 0 #000' }}>
                                ${calculateTotal()}
                            </span>
                        </div>

                        {step === 'cart' ? (
                            <button className="btn btn-primary" style={{ width: '100%', padding: '1.2rem' }} onClick={() => setStep('checkout')}>
                                {t.cart_checkout} &rarr;
                            </button>
                        ) : (
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setStep('cart')}>
                                    &larr; {t.checkout_back}
                                </button>
                                <button className="btn btn-primary" style={{ flex: 2 }} onClick={handlePlaceOrder} disabled={processing}>
                                    {processing ? t.checkout_processing : t.checkout_place_order}
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .modal-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.7);
                    backdrop-filter: blur(10px);
                    z-index: 2000;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    animation: fadeIn 0.3s ease;
                }
                [data-theme="light"] .modal-overlay {
                    background: rgba(0, 0, 0, 0.3);
                    backdrop-filter: blur(8px);
                }
                .modal-content {
                    box-shadow: 0 0 50px rgba(0,0,0,0.5);
                    border: 1px solid rgba(255,255,255,0.1) !important;
                    background: var(--card-bg) !important;
                }
                [data-theme="light"] .modal-content {
                    background: rgba(255, 255, 255, 0.9) !important;
                    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
                    border-color: rgba(0, 0, 0, 0.05) !important;
                }
                .qty-btn {
                    background: none;
                    border: none;
                    font-size: 1.5rem;
                    cursor: pointer;
                    color: var(--text-primary);
                    width: 30px;
                    height: 30px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all 0.2s;
                }
                .qty-btn:hover {
                    color: var(--simpson-yellow);
                    transform: scale(1.2);
                }
                .premium-input {
                    padding: 1rem 1.5rem;
                    border-radius: 12px;
                    border: 1px solid var(--card-border);
                    background: var(--bg-color);
                    color: var(--text-primary);
                    font-family: 'Inter', sans-serif;
                    font-size: 1rem;
                    transition: all 0.3s;
                }
                .premium-input:focus {
                    outline: none;
                    border-color: var(--simpson-yellow);
                    box-shadow: 0 0 15px rgba(255,217,15,0.2);
                }
                .payment-choice {
                    background: var(--card-bg);
                    border: 2px solid var(--card-border);
                    padding: 1.5rem;
                    border-radius: 15px;
                    cursor: pointer;
                    transition: all 0.3s;
                    color: var(--text-primary);
                    font-weight: bold;
                }
                .payment-choice.active {
                    border-color: var(--simpson-yellow);
                    background: rgba(255,217,15,0.1);
                    transform: translateY(-2px);
                }
                .error-msg {
                    color: #ef4444;
                    background: rgba(239, 68, 68, 0.1);
                    padding: 1rem;
                    border-radius: 10px;
                    font-size: 0.9rem;
                    border: 1px solid rgba(239, 68, 68, 0.2);
                }
                .success-icon {
                    font-size: 6rem;
                    margin-bottom: 2rem;
                    animation: bounce 2s infinite;
                }
                @keyframes bounce {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-20px); }
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: scale(0.95); }
                    to { opacity: 1; transform: scale(1); }
                }

                @media (max-width: 640px) {
                    .modal-content {
                        width: 96% !important;
                        max-height: calc(100vh - 2rem) !important;
                    }
                    .modal-content > div {
                        padding: 1.5rem !important;
                    }
                    .modal-content h2.simpsons-font {
                        font-size: 2.25rem !important;
                    }
                    .cart-item {
                        padding: 1rem !important;
                        gap: 1rem !important;
                    }
                    .cart-item-img-container {
                        width: 70px !important;
                        height: 70px !important;
                    }
                    .payment-choice {
                        padding: 1rem !important;
                    }
                }
            `}} />
        </div>
    );
};

export default CartModal;
