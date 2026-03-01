import React from 'react';
import { useStore } from '../store';
import { translations } from '../translations';

const Footer = () => {
    const { language } = useStore();
    const t = translations[language];

    return (
        <footer className="modern-footer">
            <div className="container footer-content">
                <div className="live-badge">
                    <div className="pulse-dot"></div>
                    {t.footer_live}
                </div>

                <p className="simpsons-font" style={{ fontSize: '1.5rem', marginTop: '1rem', color: 'var(--text-primary)' }}>
                    {t.footer_quote}
                </p>

                <p style={{ fontSize: '0.875rem' }}>
                    &copy; {new Date().getFullYear()} {t.footer_copy}
                </p>
            </div>
        </footer>
    );
};

export default Footer;
