import React, { useState } from 'react';
import { useStore } from '../store';
import { translations } from '../translations';

const CartModal = ({ isOpen, onClose }) => {
    const { cart, removeFromCart, updateQuantity, clearCart, language } = useStore();
    const t = translations[language];

    // Checkout Flow States
    const [step, setStep] = useState('cart'); // 'cart' | 'checkout' | 'success'
    const [form, setForm] = useState({
        name: '',
        email: '',
        paymentMethod: 'card'
    });

    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) handleClose();
    };

    const handleClose = () => {
        onClose();
        // Reset step after animation
        setTimeout(() => setStep('cart'), 300);
    };

    const calculateTotal = () => {
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
    };

    const handlePlaceOrder = (e) => {
        e.preventDefault();
        setStep('success');
        setTimeout(() => {
            clearCart();
        }, 500);
    };

    // Keep it mounted for smooth CSS transitions
    // We use visibility and opacity to control it instead of null return
    const modalStyle = {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0,0,0,0.5)',
        backdropFilter: 'blur(5px)',
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'flex-end',
        opacity: isOpen ? 1 : 0,
        visibility: isOpen ? 'visible' : 'hidden',
        transition: 'opacity 0.3s ease, visibility 0.3s ease'
    };

    const panelStyle = {
        width: '100%',
        maxWidth: '450px',
        height: '100%',
        backgroundColor: 'var(--nav-bg)',
        borderRadius: '20px 0 0 20px',
        padding: '2rem',
        display: 'flex',
        flexDirection: 'column',
        transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        overflowY: 'auto'
    };

    return (
        <div style={modalStyle} onClick={handleOverlayClick}>
            <div className="glass-panel" style={panelStyle}>
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <h2 className="simpsons-font" style={{ fontSize: '2.5rem', margin: 0 }}>
                        {step === 'cart' ? `🛒 ${t.cart_title}` : step === 'checkout' ? `💳 ${t.checkout_header}` : `✅ ${t.checkout_success}`}
                    </h2>
                    <button
                        onClick={handleClose}
                        style={{ background: 'none', border: 'none', fontSize: '2rem', cursor: 'pointer', color: 'var(--text-secondary)' }}
                    >
                        &times;
                    </button>
                </div>

                {/* Step 1: Cart View */}
                {step === 'cart' && (
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem', paddingRight: '0.5rem' }}>
                            {cart.length === 0 ? (
                                <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-secondary)' }}>
                                    <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🍩</div>
                                    <p style={{ fontSize: '1.2rem', fontFamily: 'Outfit' }}>{t.cart_empty}</p>
                                </div>
                            ) : (
                                cart.map((item) => (
                                    <div key={item.id} style={{ display: 'flex', gap: '1rem', background: 'var(--card-bg)', padding: '1rem', borderRadius: '12px', border: '1px solid var(--card-border)' }}>
                                        <img src={item.image} alt={item.title} style={{ width: '60px', height: '60px', objectFit: 'contain', background: 'var(--gift-bg)', borderRadius: '8px', padding: '5px' }} />
                                        <div style={{ flex: 1 }}>
                                            <h4 style={{ margin: '0 0 0.25rem 0', fontSize: '0.95rem', fontWeight: 'bold' }}>
                                                {item.titleKey ? t[item.titleKey] : item.title}
                                            </h4>
                                            <p style={{ margin: 0, color: 'var(--accent-color)', fontWeight: 'bold' }}>${(item.price * item.quantity).toFixed(2)}</p>
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(0,0,0,0.05)', borderRadius: '20px', padding: '0.2rem 0.5rem' }}>
                                                <button onClick={() => updateQuantity(item.id, -1)} style={{ border: 'none', background: 'none', cursor: 'pointer', fontWeight: 'bold' }}>-</button>
                                                <span style={{ minWidth: '1.5rem', textAlign: 'center', fontWeight: 'bold' }}>{item.quantity}</span>
                                                <button onClick={() => updateQuantity(item.id, 1)} style={{ border: 'none', background: 'none', cursor: 'pointer', fontWeight: 'bold' }}>+</button>
                                            </div>
                                            <button onClick={() => removeFromCart(item.id)} style={{ border: 'none', background: 'none', color: 'var(--bart-red)', fontSize: '0.75rem', cursor: 'pointer', textDecoration: 'underline' }}>
                                                {t.cart_remove}
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {cart.length > 0 && (
                            <div style={{ marginTop: '2rem', borderTop: '2px solid var(--card-border)', paddingTop: '1.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontSize: '1.5rem', fontWeight: 'bold' }}>
                                    <span>{t.cart_total}:</span>
                                    <span style={{ color: 'var(--accent-color)' }}>${calculateTotal()}</span>
                                </div>
                                <button className="btn btn-primary" style={{ width: '100%', background: 'var(--marge-green)', padding: '1rem' }} onClick={() => setStep('checkout')}>
                                    {t.cart_checkout} &rarr;
                                </button>
                            </div>
                        )}
                    </div>
                )}

                {/* Step 2: Checkout Form */}
                {step === 'checkout' && (
                    <form onSubmit={handlePlaceOrder} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div>
                            <h4 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>{t.checkout_shipping}</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                <input
                                    type="text"
                                    placeholder={t.checkout_name}
                                    required
                                    className="form-input"
                                    value={form.name}
                                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                                    style={{ padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--card-border)', background: 'var(--bg-color)', color: 'var(--text-primary)' }}
                                />
                                <input
                                    type="email"
                                    placeholder={t.checkout_email}
                                    required
                                    className="form-input"
                                    value={form.email}
                                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                                    style={{ padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--card-border)', background: 'var(--bg-color)', color: 'var(--text-primary)' }}
                                />
                            </div>
                        </div>

                        <div>
                            <h4 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>{t.checkout_payment}</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                {['card', 'paypal', 'cod'].map((method) => (
                                    <label key={method} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.8rem', borderRadius: '8px', background: form.paymentMethod === method ? 'rgba(255,217,15,0.1)' : 'transparent', border: '1px solid', borderColor: form.paymentMethod === method ? 'var(--simpson-yellow)' : 'var(--card-border)', cursor: 'pointer' }}>
                                        <input
                                            type="radio"
                                            name="payment"
                                            checked={form.paymentMethod === method}
                                            onChange={() => setForm({ ...form, paymentMethod: method })}
                                        />
                                        <span style={{ fontSize: '0.9rem' }}>
                                            {method === 'card' ? t.checkout_card : method === 'paypal' ? t.checkout_paypal : t.checkout_cod}
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: 'bold' }}>
                                <span>{t.cart_total}:</span>
                                <span>${calculateTotal()}</span>
                            </div>
                            <button type="submit" className="btn btn-primary" style={{ width: '100%', background: 'var(--marge-green)', padding: '1rem' }}>
                                {t.checkout_place_order}
                            </button>
                            <button type="button" style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '0.9rem' }} onClick={() => setStep('cart')}>
                                {t.checkout_back}
                            </button>
                        </div>
                    </form>
                )}

                {/* Step 3: Success View */}
                {step === 'success' && (
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: '1.5rem' }}>
                        <div style={{ fontSize: '5rem' }}>🍩🍩🍩</div>
                        <h3 className="simpsons-font" style={{ fontSize: '2rem' }}>{t.checkout_success}</h3>
                        <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                            {t.checkout_success_desc}
                        </p>
                        <button className="btn btn-primary" style={{ marginTop: '2rem' }} onClick={handleClose}>
                            {t.checkout_close}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CartModal;
