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

        window.scrollTo(0, 0);
    }, [id]);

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
                <h2 style={{ color: 'var(--bart-red)' }}>D'oh! Error loading details.</h2>
                <p>{error}</p>
                <button className="btn btn-primary" onClick={onBack} style={{ marginTop: '1rem' }}>Back to Episodes</button>
            </div>
        );
    }

    if (!episode) return null;

    const imageUrl = `https://cdn.thesimpsonsapi.com/1280${episode.image_path}`;

    return (
        <div className="animate-fade-in">
            <button className="btn btn-secondary" style={{ marginBottom: '2rem' }} onClick={onBack}>
                &larr; {language === 'es' ? 'Volver a Episodios' : 'Back to Episodes'}
            </button>

            <div className="glass-panel" style={{ overflow: 'hidden' }}>
                <div style={{ width: '100%', height: '400px', backgroundColor: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <img src={imageUrl} alt={episode.name} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85 }} />
                </div>

                <div style={{ padding: '3rem' }}>
                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                        <span className="status-badge" style={{ background: 'var(--homer-blue)', color: '#fff', fontSize: '1rem', padding: '0.4rem 1rem' }}>
                            {t.char_season} {episode.season}
                        </span>
                        <span className="status-badge" style={{ background: 'var(--simpson-yellow)', color: '#000', fontSize: '1rem', padding: '0.4rem 1rem' }}>
                            {t.char_ep} {episode.episode_number}
                        </span>
                        <span className="status-badge" style={{ background: 'var(--marge-green)', color: '#fff', fontSize: '1rem', padding: '0.4rem 1rem' }}>
                            {t.ep_aired}: {episode.airdate}
                        </span>
                    </div>

                    <h2 className="simpsons-font" style={{ fontSize: '3.5rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
                        {episode.name}
                    </h2>

                    <div style={{ background: 'rgba(0,0,0,0.03)', padding: '2rem', borderRadius: '12px', borderLeft: '4px solid var(--accent-color)' }}>
                        <h3 style={{ fontFamily: 'Outfit', fontSize: '1.5rem', marginBottom: '1rem' }}>{t.ep_synopsis}</h3>
                        <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-secondary)' }}>
                            {episode.synopsis || translateData('No synopsis available for this episode.', language)}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EpisodeDetail;
