import React, { useState, useEffect } from 'react';
import { useStore } from '../store';
import { translations } from '../translations';
import { translateData } from '../apiTranslations';

const CharacterDetail = ({ id, onBack }) => {
    const { language } = useStore();
    const t = translations[language];
    const [character, setCharacter] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCharacter = async () => {
            try {
                setLoading(true);
                const res = await fetch(`https://thesimpsonsapi.com/api/characters/${id}`);
                if (!res.ok) throw new Error('Failed to fetch character details');
                const data = await res.json();
                setCharacter(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchCharacter();
    }, [id]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape' || e.key === 'x' || e.key === 'X') onBack();
        };
        window.addEventListener('keydown', handleKeyDown);

        // Scroll to top when rendering details
        window.scrollTo(0, 0);

        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [id, onBack]);

    if (loading) {
        return (
            <div className="loader-container">
                <div className="donut-spinner"></div>
                <p className="simpsons-font" style={{ fontSize: '2rem', color: 'var(--text-secondary)' }}>{t.char_loading}</p>
            </div>
        );
    }

    if (error) {
        return (
            <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
                <h2 style={{ color: 'var(--bart-red)' }}>D'oh! Error loading details.</h2>
                <p>{error}</p>
                <button className="btn btn-primary" onClick={onBack} style={{ marginTop: '1rem' }}>Back to Citizens</button>
            </div>
        );
    }

    if (!character) return null;

    return (
        <div className="animate-fade-in" style={{ paddingBottom: '4rem' }}>
            <button
                className="btn btn-secondary"
                onClick={onBack}
                style={{ marginBottom: '2rem' }}
            >
                &larr; {t.char_back}
            </button>

            <div className="glass-panel" style={{ padding: '0', overflow: 'hidden' }}>
                <div className="detail-grid" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                }}>
                    {/* Portrait Section */}
                    <div className="detail-image-section" style={{
                        background: 'var(--gift-bg)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '3rem',
                        borderRight: '1px solid var(--card-border)'
                    }}>
                        <img
                            src={`https://cdn.thesimpsonsapi.com/500${character.portrait_path}`}
                            alt={character.name}
                            style={{
                                maxWidth: '100%',
                                maxHeight: '450px',
                                filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.3))',
                                transform: 'rotate(-2deg)'
                            }}
                        />
                    </div>

                    {/* Stats Section */}
                    <div className="detail-info-section" style={{ padding: '3rem' }}>
                        <div style={{ marginBottom: '2rem' }}>
                            <h2 className="simpsons-font detail-title" style={{ fontSize: '3.5rem', marginBottom: '0.5rem', color: 'var(--simpson-yellow)', textShadow: '2px 2px 0 #000' }}>
                                {translateData(character.name, language)}
                            </h2>
                            <span className={`status-badge ${character.status ? character.status.toLowerCase() : 'unknown'}`} style={{ fontSize: '1rem', padding: '0.4rem 1rem' }}>
                                {character.status ? (t[`api_status_${character.status.toLowerCase()}`] || character.status) : t.char_unknown}
                            </span>
                        </div>

                        <div style={{ display: 'grid', gap: '1.25rem', marginBottom: '2.5rem' }}>
                            <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '0.75rem' }}>
                                <span style={{ color: 'var(--text-secondary)', fontWeight: '600', minWidth: '120px' }}>💼 {t.char_occupation}:</span>
                                <span style={{ fontWeight: '800' }}>{translateData(character.occupation, language) || 'N/A'}</span>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '0.75rem' }}>
                                <span style={{ color: 'var(--text-secondary)', fontWeight: '600', minWidth: '120px' }}>🎂 {t.char_birthdate}:</span>
                                <span style={{ fontWeight: '800' }}>{character.birthdate || 'N/A'}</span>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '0.75rem' }}>
                                <span style={{ color: 'var(--text-secondary)', fontWeight: '600', minWidth: '120px' }}>👤 {t.char_gender}:</span>
                                <span style={{ fontWeight: '800' }}>{character.gender ? (t[`api_gender_${character.gender.toLowerCase()}`] || character.gender) : 'N/A'}</span>
                            </div>
                        </div>

                        {character.phrases && character.phrases.length > 0 && (
                            <div>
                                <h3 className="font-bold mb-4" style={{ color: 'var(--text-primary)', borderLeft: '4px solid var(--simpson-yellow)', paddingLeft: '1rem' }}>
                                    {t.char_quotes}
                                </h3>
                                <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                    {character.phrases.slice(0, 5).map((phrase, idx) => (
                                        <li key={idx} style={{ position: 'relative', paddingLeft: '1.5rem', color: 'var(--text-secondary)' }}>
                                            <span style={{ position: 'absolute', left: 0, color: 'var(--simpson-yellow)', fontWeight: 'bold' }}>"</span>
                                            {translateData(phrase, language)}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CharacterDetail;
