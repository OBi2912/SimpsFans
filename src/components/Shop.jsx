import React, { useState } from 'react';
import { useStore } from '../store';
import { translations } from '../translations';

const getGiftSets = (t) => [
    {
        id: 1,
        title: t.shop_item_1_title,
        titleKey: 'shop_item_1_title',
        description: t.shop_item_1_desc,
        price: 19.99,
        image: 'https://cdn.thesimpsonsapi.com/500/character/1.webp',
        themeColor: 'var(--simpson-yellow)',
        tag: t.shop_bestseller
    },
    {
        id: 2,
        title: t.shop_item_2_title,
        titleKey: 'shop_item_2_title',
        description: t.shop_item_2_desc,
        price: 59.99,
        image: 'https://cdn.thesimpsonsapi.com/500/character/3.webp',
        themeColor: 'var(--bart-red)',
        tag: t.shop_limited
    },
    {
        id: 3,
        title: t.shop_item_3_title,
        titleKey: 'shop_item_3_title',
        description: t.shop_item_3_desc,
        price: 34.99,
        image: 'https://cdn.thesimpsonsapi.com/500/character/2.webp',
        themeColor: 'var(--marge-green)',
    },
    {
        id: 4,
        title: t.shop_item_4_title,
        titleKey: 'shop_item_4_title',
        description: t.shop_item_4_desc,
        price: 14.99,
        image: 'https://cdn.thesimpsonsapi.com/500/character/15.webp',
        themeColor: 'var(--homer-blue)',
    },
    {
        id: 5,
        title: t.shop_item_5_title,
        titleKey: 'shop_item_5_title',
        description: t.shop_item_5_desc,
        price: 199.99,
        image: 'https://cdn.thesimpsonsapi.com/500/character/13.webp',
        themeColor: '#10b981',
        tag: t.shop_premium
    },
    {
        id: 6,
        title: t.shop_item_6_title,
        titleKey: 'shop_item_6_title',
        description: t.shop_item_6_desc,
        price: 12.99,
        image: 'https://cdn.thesimpsonsapi.com/500/character/17.webp',
        themeColor: '#eab308',
    },
    {
        id: 7,
        title: t.shop_item_7_title,
        titleKey: 'shop_item_7_title',
        description: t.shop_item_7_desc,
        price: 79.99,
        image: 'https://cdn.thesimpsonsapi.com/500/character/12.webp',
        themeColor: '#22c55e',
        tag: t.shop_new
    },
    {
        id: 8,
        title: t.shop_item_8_title,
        titleKey: 'shop_item_8_title',
        description: t.shop_item_8_desc,
        price: 249.99,
        image: 'https://cdn.thesimpsonsapi.com/500/character/7.webp',
        themeColor: '#ec4899',
    }
];

const Shop = () => {
    const [toast, setToast] = useState(null);
    const { addToCart, cart, language } = useStore();
    const t = translations[language];
    const shopItems = getGiftSets(t);
    const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

    const handleAddToCart = (item) => {
        addToCart(item);
        setToast(`${t.shop_added} ${item.title} ${t.shop_to_cart} (${cartItemCount + 1} items)`);
        setTimeout(() => setToast(null), 3000);
    };

    return (
        <div>
            <div className="page-header animate-fade-in">
                <h1 className="page-title simpsons-font">{t.shop_title}</h1>
                <p className="page-subtitle">
                    {t.shop_subtitle}
                </p>
            </div>

            <div className="grid-auto-fit">
                {shopItems.map((item, index) => (
                    <div key={item.id} className="glass-panel shop-card" style={{ animationDelay: `${index * 0.1}s` }}>
                        <div className="shop-image-container" style={{ position: 'relative' }}>
                            <img
                                src={item.image}
                                alt={item.title}
                                style={{
                                    height: '140px',
                                    objectFit: 'contain',
                                    filter: `drop-shadow(0 10px 15px ${item.themeColor}33)`,
                                    transform: 'rotate(-5deg)'
                                }}
                            />
                            {item.tag && (
                                <div style={{
                                    position: 'absolute',
                                    top: '1rem',
                                    right: '1rem',
                                    background: item.themeColor,
                                    color: '#fff',
                                    padding: '0.25rem 0.75rem',
                                    borderRadius: '999px',
                                    fontSize: '0.75rem',
                                    fontWeight: 'bold',
                                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                                }}>
                                    {item.tag}
                                </div>
                            )}
                        </div>
                        <div className="shop-content">
                            <h3 className="card-title font-bold" style={{ fontSize: '1.25rem' }}>{item.title}</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                                {item.description}
                            </p>

                            <div className="shop-price simpsons-font" style={{ color: item.themeColor }}>
                                ${item.price.toFixed(2)}
                            </div>

                            <button
                                className="btn btn-primary shop-action"
                                style={{
                                    backgroundColor: item.themeColor,
                                    color: '#fff',
                                    textShadow: '1px 1px 0 rgba(0,0,0,0.3)',
                                }}
                                onClick={() => handleAddToCart(item)}
                            >
                                {t.shop_add}
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {toast && (
                <div className="toast">
                    🛒 {toast}
                </div>
            )}
        </div>
    );
};

export default Shop;
