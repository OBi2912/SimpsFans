import React, { useState, useEffect } from 'react';
import { useStore } from '../store';
import { translations } from '../translations';
import { translateData } from '../apiTranslations';

const EpisodeDetail = ({ id, onBack }) => {
    const { language } = useStore();
    const t = translations[language];
    const [episode, setEpisode] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchEpisode = async () => {
            try {
                setLoading(true);
                const res = await fetch(`https://thesimpsonsapi.com/api/episodes/${id}`);
                if (!res.ok) throw new Error('Failed to fetch episode details');
                const data = await res.json();
                setEpisode(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchEpisode();
    }, [id]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape' || e.key === 'x' || e.key === 'X') onBack();
        };
        window.addEventListener('keydown', handleKeyDown);

        window.scrollTo(0, 0);

        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [id, onBack]);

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
                <h2 style={{ color: 'var(--bart-red)' }}>D'oh! Error loading episode.</h2>
                <p>{error}</p>
                <button className="btn btn-primary" onClick={onBack} style={{ marginTop: '1rem' }}>Back to Episodes</button>
            </div>
        );
    }

    if (!episode) return null;

    return (
        <div className="animate-fade-in" style={{ paddingBottom: '4rem' }}>
            <button
                className="btn btn-secondary"
                onClick={onBack}
                style={{ marginBottom: '2rem' }}
            >
                &larr; Back to Episodes
            </button>

            <div className="glass-panel" style={{ overflow: 'hidden' }}>
                <div className="detail-grid" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))'
                }}>
                    <div className="detail-image-section" style={{ background: '#000', height: '350px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <img
                            src={`https://cdn.thesimpsonsapi.com/500${episode.image_path}`}
                            alt={episode.name}
                            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }}
                        />
                    </div>

                    <div className="detail-info-section" style={{ padding: '3rem' }}>
                        <div style={{ marginBottom: '2rem' }}>
                            <span style={{ fontSize: '1rem', fontWeight: '800', color: 'var(--accent-color)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                                {t.char_season} {episode.season} • {t.char_ep} {episode.episode_number}
                            </span>
                            <h2 className="simpsons-font detail-title" style={{ fontSize: '3rem', marginTop: '0.5rem' }}>{episode.name}</h2>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', color: 'var(--text-secondary)' }}>
                            <strong>📅 {t.ep_aired}:</strong> {episode.airdate}
                        </div>

                        <div style={{ background: 'rgba(0,0,0,0.03)', padding: '2rem', borderRadius: '15px', borderLeft: '4px solid var(--accent-color)' }}>
                            <h4 style={{ marginBottom: '1rem', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.1em' }}>{t.ep_synopsis}</h4>
                            <p style={{ fontSize: '1.1rem', lineHeight: '1.7', color: 'var(--text-primary)' }}>
                                {translateData(episode.synopsis, language) || t.ep_no_synopsis || "No synopsis available for this episode."}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EpisodeDetail;
