import React, { useState } from 'react';
import { useStore } from '../store';
import { translations } from '../translations';
import CartModal from './CartModal';

const Header = ({ activeTab, setActiveTab, toggleTheme, isDarkMode }) => {
  const { language, toggleLanguage, cart } = useStore();
  const t = translations[language];
  const [isCartOpen, setIsCartOpen] = useState(false);

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);
  return (
    <header className="modern-header">
      <div className="container nav-container">
        <a href="#" className="logo-link" onClick={() => setActiveTab('characters')}>
          <span className="simpsons-font" style={{ fontSize: '2.5rem', color: 'var(--simpson-yellow)', textShadow: '2px 2px 0 #000' }}>
            The Simpsons
          </span>
        </a>

        <nav className="nav-tabs">
          <button
            className={`nav-tab ${activeTab === 'characters' ? 'active' : ''}`}
            onClick={() => setActiveTab('characters')}
          >
            {t.nav_characters}
          </button>
          <button
            className={`nav-tab ${activeTab === 'episodes' ? 'active' : ''}`}
            onClick={() => setActiveTab('episodes')}
          >
            {t.nav_episodes}
          </button>
          <button
            className={`nav-tab ${activeTab === 'locations' ? 'active' : ''}`}
            onClick={() => setActiveTab('locations')}
          >
            {t.nav_locations}
          </button>
          <button
            className={`nav-tab ${activeTab === 'pagination' ? 'active' : ''}`}
            onClick={() => setActiveTab('pagination')}
          >
            {t.nav_pagination}
          </button>
          <button
            className={`nav-tab ${activeTab === 'shop' ? 'active' : ''}`}
            onClick={() => setActiveTab('shop')}
          >
            {t.nav_shop}
          </button>
        </nav>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button
            className="theme-toggle"
            onClick={toggleLanguage}
            aria-label="Toggle Language"
            style={{ fontWeight: 'bold', fontSize: '0.9rem' }}
          >
            {language === 'en' ? 'ES' : 'EN'}
          </button>

          <button
            className="theme-toggle"
            onClick={() => setIsCartOpen(true)}
            aria-label="Open Cart"
            style={{ position: 'relative' }}
          >
            🛒
            {cartItemCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-5px',
                right: '-5px',
                background: 'var(--bart-red)',
                color: 'white',
                borderRadius: '50%',
                width: '20px',
                height: '20px',
                fontSize: '0.75rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold'
              }}>
                {cartItemCount}
              </span>
            )}
          </button>

          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle Theme">
            {isDarkMode ? '🌞' : '🌙'}
          </button>
        </div>
      </div>

      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </header>
  );
};

export default Header;
