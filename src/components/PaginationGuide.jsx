import React from 'react';
import { useStore } from '../store';
import { translations } from '../translations';

const PaginationGuide = () => {
    const { language } = useStore();
    const t = translations[language];

    return (
        <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="page-header">
                <h1 className="page-title simpsons-font">{t.pg_title}</h1>
                <p className="page-subtitle">
                    {t.pg_subtitle}
                </p>
            </div>

            <div className="glass-panel" style={{ padding: '3rem' }}>
                <h2 style={{ fontFamily: 'Outfit', fontSize: '2rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
                    {t.pg_how}
                </h2>
                <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: '1.8' }}>
                    {t.pg_how_desc}
                </p>

                <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', padding: '2rem', borderRadius: '12px', marginBottom: '2.5rem' }}>
                    <h3 style={{ fontFamily: 'Outfit', fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--accent-color)' }}>
                        {t.pg_params}
                    </h3>
                    <ul style={{ listStyleType: 'none', paddingLeft: '0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <li style={{ paddingBottom: '1rem', borderBottom: '1px solid var(--card-border)' }}>
                            <strong><code style={{ background: 'rgba(0,0,0,0.1)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>page</code> (integer)</strong>
                            <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>{t.pg_page_desc}</p>
                        </li>
                    </ul>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '1.5rem' }}>
                        <div style={{ background: 'rgba(0,0,0,0.03)', padding: '1rem', borderRadius: '8px' }}>
                            <strong style={{ display: 'block', color: 'var(--text-primary)' }}>{t.pg_default}</strong>
                            <span style={{ color: 'var(--homer-blue)', fontWeight: 'bold' }}>1</span>
                        </div>
                        <div style={{ background: 'rgba(0,0,0,0.03)', padding: '1rem', borderRadius: '8px' }}>
                            <strong style={{ display: 'block', color: 'var(--text-primary)' }}>{t.pg_valid_range}</strong>
                            <span style={{ color: 'var(--marge-green)', fontWeight: 'bold' }}>{t.pg_range_val}</span>
                        </div>
                        <div style={{ background: 'rgba(0,0,0,0.03)', padding: '1rem', borderRadius: '8px' }}>
                            <strong style={{ display: 'block', color: 'var(--text-primary)' }}>{t.pg_items_page}</strong>
                            <span style={{ color: 'var(--bart-red)', fontWeight: 'bold' }}>{t.pg_items_val}</span>
                        </div>
                    </div>
                </div>

                <h3 style={{ fontFamily: 'Outfit', fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>
                    {t.pg_meta}
                </h3>
                <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.8' }}>
                    {t.pg_meta_desc}
                </p>

                <pre style={{ background: '#1e293b', color: '#cbd5e1', padding: '1.5rem', borderRadius: '12px', overflowX: 'auto', marginBottom: '2.5rem', fontFamily: 'monospace', fontSize: '1rem' }}>
                    {`{
  "info": {
    "count": 826,
    "pages": 42,
    "next": "https://thesimpsonsapi.com/api/characters?page=2",
    "prev": null
  },
  "results": [ ... ]
}`}
                </pre>

                <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2.5rem', fontSize: '1.1rem' }}>
                    <li><strong style={{ color: 'var(--text-primary)' }}>count:</strong> {t.pg_count}</li>
                    <li><strong style={{ color: 'var(--text-primary)' }}>pages:</strong> {t.pg_pages}</li>
                    <li><strong style={{ color: 'var(--text-primary)' }}>next:</strong> {t.pg_next_desc}</li>
                    <li><strong style={{ color: 'var(--text-primary)' }}>prev:</strong> {t.pg_prev_desc}</li>
                </ul>

                <div style={{ background: 'var(--gift-bg)', borderLeft: '4px solid var(--simpson-yellow)', padding: '1.5rem', borderRadius: '12px' }}>
                    <h4 style={{ fontFamily: 'Outfit', fontSize: '1.25rem', marginBottom: '0.75rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span>💡</span> {t.pg_tips}
                    </h4>
                    <ul style={{ listStyleType: 'none', paddingLeft: '0', display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                        <li>• {t.pg_tip_1}</li>
                        <li>• {t.pg_tip_2}</li>
                        <li>• {t.pg_tip_3}</li>
                    </ul>
                </div>

            </div>
        </div>
    );
};

export default PaginationGuide;
