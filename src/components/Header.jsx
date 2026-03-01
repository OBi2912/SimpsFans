import React from 'react';
import { useStore } from '../store';
import { translations } from '../translations';

const Header = ({ activeTab, setActiveTab, toggleTheme, isDarkMode, onOpenCart }) => {
  const { language, toggleLanguage, cart } = useStore();
  const t = translations[language];

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="modern-header">
      <div className="container nav-container">
        <a href="#" className="logo-link" onClick={() => setActiveTab('characters')} style={{ flexDirection: 'column', gap: '0.25rem' }}>
          <span className="simpsons-font" style={{ fontSize: '2.2rem', color: 'var(--simpson-yellow)', textShadow: '2px 2px 0 #000', lineHeight: 1 }}>
            The Simpsons
          </span>
          <div style={{
            height: '45px',
            width: '45px',
            filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.3))',
            animation: 'spin 20s linear infinite'
          }}>
            <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
              {/* Dough - Warm golden brown */}
              <circle cx="50" cy="50" r="45" fill="#f0b060" stroke="#8b4513" stroke-width="1.5" />

              {/* Pink Frosting - Iconic Simpsons pink */}
              <path d="M 50 10 A 40 40 0 1 1 50 90 A 40 40 0 1 1 50 10 Z M 50 32 A 18 18 0 1 0 50 68 A 18 18 0 1 0 50 32 Z" fill="#ff91af" />

              {/* Center hole cutout effect */}
              <circle cx="50" cy="50" r="18" fill="var(--nav-bg)" />

              {/* Vibrant sprinkles */}
              <rect x="35" y="22" width="3" height="10" rx="1.5" fill="#FF4B4B" transform="rotate(25, 35, 22)" />
              <rect x="62" y="25" width="3" height="10" rx="1.5" fill="#4FB9FF" transform="rotate(-15, 62, 25)" />
              <rect x="22" y="48" width="3" height="10" rx="1.5" fill="#FFCF2D" transform="rotate(45, 22, 48)" />
              <rect x="75" y="52" width="3" height="10" rx="1.5" fill="#4BFF4B" transform="rotate(-45, 75, 52)" />
              <rect x="42" y="78" width="3" height="10" rx="1.5" fill="#CE4BFF" transform="rotate(10, 42, 78)" />
              <rect x="58" y="72" width="3" height="10" rx="1.5" fill="#FF9E4B" transform="rotate(-20, 58, 72)" />
              <rect x="48" y="15" width="3" height="10" rx="1.5" fill="#FFFFFF" transform="rotate(5, 48, 15)" />
            </svg>
          </div>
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
            onClick={onOpenCart}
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
    </header>
  );
};

export default Header;
