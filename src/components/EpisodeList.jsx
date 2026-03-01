import React, { useState, useEffect } from 'react';
import { useStore } from '../store';
import { translations } from '../translations';
import EpisodeDetail from './EpisodeDetail';

const EpisodeCard = ({ episode, onClick }) => {
    const { language } = useStore();
    const t = translations[language];
    const imageUrl = `https://cdn.thesimpsonsapi.com/200${episode.image_path}`;

    return (
        <div
            className="glass-panel animate-fade-in"
            style={{ display: 'flex', flexDirection: 'column', height: '100%', cursor: 'pointer', overflow: 'hidden' }}
            onClick={() => onClick(episode.id)}
        >
            <div style={{ width: '100%', height: '180px', backgroundColor: '#000', overflow: 'hidden', position: 'relative' }}>
                <img
                    src={imageUrl}
                    alt={episode.name}
                    loading="lazy"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9, transition: 'transform 0.5s ease' }}
                />
                <div style={{ position: 'absolute', bottom: '10px', right: '10px', display: 'flex', gap: '5px' }}>
                    <span style={{ background: 'rgba(0,0,0,0.7)', color: '#fff', fontSize: '0.75rem', padding: '0.2rem 0.6rem', borderRadius: '4px', fontWeight: 'bold' }}>
                        S{episode.season} {t.char_ep}{episode.episode_number}
                    </span>
                </div>
            </div>
            <div className="card-content" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontFamily: 'Outfit', fontWeight: '800', marginBottom: '0.5rem', color: 'var(--text-primary)', lineHeight: '1.3' }}>
                    {episode.name}
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem', fontWeight: '600' }}>
                    {t.ep_aired}: {episode.airdate}
                </p>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', flex: 1 }}>
                    {episode.synopsis}
                </p>
            </div>
        </div>
    );
};

const EpisodeList = () => {
    const { language } = useStore();
    const t = translations[language];
    const [episodes, setEpisodes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [selectedId, setSelectedId] = useState(null);

    useEffect(() => {
        const fetchEpisodes = async () => {
            try {
                setLoading(true);
                const res = await fetch(`https://thesimpsonsapi.com/api/episodes?page=${page}`);
                if (!res.ok) throw new Error('Failed to fetch episodes');
                const data = await res.json();

                setEpisodes(data.results || data);
                if (data.pages) setTotalPages(data.pages);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
                window.scrollTo(0, 0);
            }
        };

        if (!selectedId) {
            fetchEpisodes();
        }
    }, [page, selectedId]);

    if (selectedId) {
        return <EpisodeDetail id={selectedId} onBack={() => setSelectedId(null)} />;
    }

    if (loading) {
        return (
            <div className="loader-container">
                <div className="donut-spinner"></div>
                <p className="simpsons-font" style={{ fontSize: '2rem', color: 'var(--text-secondary)' }}>{t.ep_loading}</p>
            </div>
        );
    }

    if (error) {
        return (
            <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
                <h2 style={{ color: 'var(--bart-red)' }}>D'oh! Error loading episodes.</h2>
                <p>{error}</p>
                <button className="btn btn-primary" onClick={() => setPage(1)} style={{ marginTop: '1rem' }}>Try Again</button>
            </div>
        );
    }

    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <h1 className="page-title simpsons-font">{t.ep_title}</h1>
                <p className="page-subtitle">
                    {t.ep_subtitle}
                </p>
            </div>

            <div className="grid-auto-fit">
                {episodes.map(ep => (
                    <EpisodeCard key={ep.id} episode={ep} onClick={setSelectedId} />
                ))}
            </div>

            {totalPages > 1 && (
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1.5rem', marginTop: '4rem', padding: '2rem 0', borderTop: '1px solid var(--card-border)' }}>
                    <button
                        className="btn btn-secondary"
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
                        className="btn btn-secondary"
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

export default EpisodeList;
