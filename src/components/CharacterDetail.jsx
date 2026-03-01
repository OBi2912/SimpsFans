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

        // Scroll to top when rendering details
        window.scrollTo(0, 0);
    }, [id]);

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

    const translateApiString = (str, type) => {
        if (!str) return '';
        const key = `api_${type}_${str.toLowerCase()}`;
        return t[key] || str;
    };

    const imageUrl = `https://cdn.thesimpsonsapi.com/500${character.portrait_path}`;

    return (
        <div className="animate-fade-in">
            <button className="btn btn-secondary" style={{ marginBottom: '2rem' }} onClick={onBack}>
                &larr; {t.char_back}
            </button>

            <div className="glass-panel" style={{ padding: '2.5rem', display: 'flex', gap: '3rem', flexWrap: 'wrap' }}>
                <div style={{ flex: '1 1 300px', textAlign: 'center', background: 'var(--gift-bg)', borderRadius: '20px', padding: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <img src={imageUrl} alt={character.name} style={{ maxWidth: '100%', maxHeight: '400px', objectFit: 'contain', filter: 'drop-shadow(0 15px 25px rgba(0,0,0,0.2))' }} />
                </div>

                <div style={{ flex: '2 1 400px' }}>
                    <h2 className="simpsons-font" style={{ fontSize: '3.5rem', marginBottom: '0.5rem', color: 'var(--accent-color)', textShadow: '1px 1px 0 rgba(0,0,0,0.1)' }}>
                        {translateData(character.name, language)}
                    </h2>

                    <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                        <span className={`status-badge ${character.status ? character.status.toLowerCase() : 'unknown'}`} style={{ marginBottom: 0, fontSize: '0.85rem' }}>
                            {character.status ? translateApiString(character.status, 'status') : t.char_unknown}
                        </span>
                        {character.gender && <span className="status-badge" style={{ background: 'var(--homer-blue)', color: '#fff', marginBottom: 0, fontSize: '0.85rem' }}>{translateApiString(character.gender, 'gender')}</span>}
                        {character.age && <span className="status-badge" style={{ background: 'var(--simpson-yellow)', color: '#000', marginBottom: 0, fontSize: '0.85rem' }}>{t.char_age}: {character.age}</span>}
                    </div>

                    <p style={{ fontSize: '1.1rem', marginBottom: '2rem', lineHeight: '1.7', color: 'var(--text-secondary)' }}>
                        <strong>{t.char_occupation}:</strong> {translateData(character.occupation, language) || 'N/A'}<br />
                        {character.birthdate && <span><strong>{t.char_birthdate}:</strong> {character.birthdate}</span>}
                    </p>

                    <div style={{ background: 'rgba(0,0,0,0.03)', padding: '1.5rem', borderRadius: '12px', borderLeft: '4px solid var(--bart-red)', marginBottom: '2rem' }}>
                        <p style={{ fontSize: '1.05rem', lineHeight: '1.8' }}>
                            {character.description || (character.phrases && character.phrases.length > 0 ? `"${character.phrases[0]}"` : translateData('Detailed description currently unavailable for this resident.', language))}
                        </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                        {character.first_appearance_ep && (
                            <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', padding: '1.25rem', borderRadius: '12px' }}>
                                <h4 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem', fontFamily: 'Outfit', fontWeight: '800' }}>{t.char_first_ep}</h4>
                                <p style={{ fontWeight: '600', color: 'var(--accent-color)' }}>{character.first_appearance_ep.name}</p>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>{t.char_season} {character.first_appearance_ep.season}, {t.char_ep} {character.first_appearance_ep.episode_number}</p>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{character.first_appearance_ep.airdate}</p>
                            </div>
                        )}

                        {character.first_appearance_sh && (
                            <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', padding: '1.25rem', borderRadius: '12px' }}>
                                <h4 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem', fontFamily: 'Outfit', fontWeight: '800' }}>{t.char_first_sh}</h4>
                                <p style={{ fontWeight: '600', color: 'var(--accent-color)' }}>{character.first_appearance_sh.name}</p>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>{t.char_season} {character.first_appearance_sh.season}, {t.char_ep} {character.first_appearance_sh.episode_number}</p>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{character.first_appearance_sh.airdate}</p>
                            </div>
                        )}
                    </div>

                    {character.phrases && character.phrases.length > 0 && (
                        <div>
                            <h4 style={{ color: 'var(--text-primary)', marginBottom: '1rem', fontFamily: 'Outfit', fontSize: '1.25rem', fontWeight: '800' }}>{t.char_quotes}</h4>
                            <ul style={{ listStyleType: 'none', paddingLeft: '0', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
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
    );
};

export default CharacterDetail;
