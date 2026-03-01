import React, { useState, useEffect } from 'react';
import { useStore } from '../store';
import { translations } from '../translations';
import { translateData } from '../apiTranslations';
import CharacterDetail from './CharacterDetail';

const CharacterCard = ({ character, onClick }) => {
    const { language } = useStore();
    const t = translations[language];
    const imageUrl = `https://cdn.thesimpsonsapi.com/500${character.portrait_path}`;
    const randomPhrase = character.phrases && character.phrases.length > 0
        ? character.phrases[Math.floor(Math.random() * character.phrases.length)]
        : null;

    const translateApiString = (str, type) => {
        if (!str) return '';
        const key = `api_${type}_${str.toLowerCase()}`;
        return t[key] || str;
    };

    return (
        <div
            className="glass-panel animate-fade-in"
            style={{ display: 'flex', flexDirection: 'column', height: '100%', cursor: 'pointer' }}
            onClick={() => onClick(character.id)}
        >
            <div className="card-image-wrap">
                <img src={imageUrl} alt={character.name} loading="lazy" />
            </div>
            <div className="card-content" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 className="card-title simpsons-font" style={{ fontSize: '2rem' }}>{translateData(character.name, language)}</h3>

                <span className={`status-badge ${character.status ? character.status.toLowerCase() : 'unknown'}`}>
                    {character.status ? translateApiString(character.status, 'status') : t.char_unknown}
                </span>

                <div className="card-meta">
                    <span><strong>{t.char_occupation}:</strong> {translateData(character.occupation, language) || 'N/A'}</span>
                    {character.age && <span><strong>{t.char_age}:</strong> {character.age}</span>}
                    {character.gender && <span><strong>{t.char_gender}:</strong> {translateApiString(character.gender, 'gender')}</span>}
                </div>

                {randomPhrase && (
                    <div className="quote-box">
                        "{translateData(randomPhrase, language)}"
                    </div>
                )}
            </div>
        </div>
    );
};

const CharacterList = () => {
    const { language } = useStore();
    const t = translations[language];
    const [characters, setCharacters] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [selectedId, setSelectedId] = useState(null);

    useEffect(() => {
        const fetchCharacters = async () => {
            try {
                setLoading(true);
                // Using the API endpoint with pagination params
                const res = await fetch(`https://thesimpsonsapi.com/api/characters?page=${page}`);
                if (!res.ok) throw new Error('Failed to fetch characters');
                const data = await res.json();

                setCharacters(data.results || data); // handle API response structure
                if (data.pages) setTotalPages(data.pages);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
                window.scrollTo(0, 0); // scroll to top when page changes
            }
        };

        if (!selectedId) {
            fetchCharacters();
        }
    }, [page, selectedId]);

    if (selectedId) {
        return <CharacterDetail id={selectedId} onBack={() => setSelectedId(null)} />;
    }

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
                <h2 style={{ color: 'var(--bart-red)' }}>D'oh! Error loading characters.</h2>
                <p>{error}</p>
                <button className="btn btn-primary" onClick={() => setPage(1)} style={{ marginTop: '1rem' }}>Try Again</button>
            </div>
        );
    }

    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <h1 className="page-title simpsons-font">{t.char_title}</h1>
                <p className="page-subtitle">
                    {t.char_subtitle}
                </p>
            </div>

            <div className="grid-auto-fit">
                {characters.map(char => (
                    <CharacterCard key={char.id} character={char} onClick={setSelectedId} />
                ))}
            </div>

            {totalPages > 1 && (
                <div className="pagination-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1.5rem', marginTop: '4rem', padding: '2rem 0', borderTop: '1px solid var(--card-border)' }}>
                    <button
                        className="btn btn-secondary nav-btn"
                        onClick={() => setPage(p => Math.max(1, p - 1))}
                        disabled={page === 1}
                        style={{
                            opacity: page === 1 ? 0.5 : 1,
                            cursor: page === 1 ? 'not-allowed' : 'pointer',
                            padding: '0.5rem 1.5rem'
                        }}
                    >
                        &larr; {t.prev}
                    </button>

                    <span style={{ fontWeight: '800', fontFamily: 'Outfit', fontSize: '1.1rem', color: 'var(--text-primary)' }}>
                        {t.page} {page} {t.of} {totalPages}
                    </span>

                    <button
                        className="btn btn-secondary nav-btn"
                        onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                        disabled={page === totalPages}
                        style={{
                            opacity: page === totalPages ? 0.5 : 1,
                            cursor: page === totalPages ? 'not-allowed' : 'pointer',
                            padding: '0.5rem 1.5rem'
                        }}
                    >
                        {t.next} &rarr;
                    </button>
                </div>
            )}
        </div>
    );
};

export default CharacterList;
