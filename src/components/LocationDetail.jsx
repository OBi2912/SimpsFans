import React, { useState, useEffect } from 'react';
import { useStore } from '../store';
import { translations } from '../translations';
import { translateData } from '../apiTranslations';

const LocationDetail = ({ id, onBack }) => {
    const { language } = useStore();
    const t = translations[language];
    const [location, setLocation] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchLocation = async () => {
            try {
                setLoading(true);
                const res = await fetch(`https://thesimpsonsapi.com/api/locations/${id}`);
                if (!res.ok) throw new Error('Failed to fetch location details');
                const data = await res.json();
                setLocation(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchLocation();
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
                <p className="simpsons-font" style={{ fontSize: '2rem', color: 'var(--text-secondary)' }}>{t.loc_loading}</p>
            </div>
        );
    }

    if (error) {
        return (
            <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
                <h2 style={{ color: 'var(--bart-red)' }}>D'oh! Error loading location.</h2>
                <p>{error}</p>
                <button className="btn btn-primary" onClick={onBack} style={{ marginTop: '1rem' }}>Back to Locations</button>
            </div>
        );
    }

    if (!location) return null;

    return (
        <div className="animate-fade-in" style={{ paddingBottom: '4rem' }}>
            <button
                className="btn btn-secondary"
                onClick={onBack}
                style={{ marginBottom: '2rem' }}
            >
                &larr; Back to Locations
            </button>

            <div className="glass-panel" style={{ overflow: 'hidden' }}>
                <div className="detail-grid" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))'
                }}>
                    <div className="detail-image-section" style={{ background: 'var(--gift-bg)', padding: '3rem', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRight: '1px solid var(--card-border)' }}>
                        <img
                            src={`https://cdn.thesimpsonsapi.com/500${location.image_path}`}
                            alt={location.name}
                            onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = 'https://placehold.co/1280x720?text=Location+Image+Not+Found';
                            }}
                            style={{ maxWidth: '100%', borderRadius: '15px', boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }}
                        />
                    </div>

                    <div className="detail-info-section" style={{ padding: '3rem' }}>
                        <h2 className="simpsons-font detail-title" style={{ fontSize: '3.5rem', marginBottom: '1rem', color: 'var(--simpson-yellow)', textShadow: '2px 2px 0 #000' }}>
                            {translateData(location.name, language)}
                        </h2>

                        <div style={{ display: 'grid', gap: '1.5rem', marginBottom: '2.5rem' }}>
                            <div style={{ borderBottom: '1px solid var(--card-border)', paddingBottom: '1rem' }}>
                                <span style={{ display: 'block', color: 'var(--text-secondary)', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '0.3rem' }}>🏙️ {t.loc_town}</span>
                                <span style={{ fontSize: '1.25rem', fontWeight: '800' }}>{location.town || 'Springfield'}</span>
                            </div>
                            <div style={{ borderBottom: '1px solid var(--card-border)', paddingBottom: '1rem' }}>
                                <span style={{ display: 'block', color: 'var(--text-secondary)', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '0.3rem' }}>🏢 {t.loc_use}</span>
                                <span style={{ fontSize: '1.25rem', fontWeight: '800' }}>{translateData(location.use, language) || 'N/A'}</span>
                            </div>
                        </div>

                        <div className="quote-box" style={{ background: 'rgba(255,217,15,0.05)', border: '1px dashed var(--simpson-yellow)' }}>
                            <h4 style={{ color: 'var(--simpson-yellow)', marginBottom: '0.5rem' }}>Springfield Heritage</h4>
                            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                                One of the most iconic spots in Springfield history. Visitors are welcome, but watch out for Snake!
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LocationDetail;
