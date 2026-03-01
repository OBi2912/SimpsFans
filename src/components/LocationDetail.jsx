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

        window.scrollTo(0, 0);
    }, [id]);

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
                <h2 style={{ color: 'var(--bart-red)' }}>D'oh! Error loading details.</h2>
                <p>{error}</p>
                <button className="btn btn-primary" onClick={onBack} style={{ marginTop: '1rem' }}>Back to Locations</button>
            </div>
        );
    }

    if (!location) return null;

    const imageUrl = `https://cdn.thesimpsonsapi.com/1280${location.image_path}`;

    return (
        <div className="animate-fade-in">
            <button className="btn btn-secondary" style={{ marginBottom: '2rem' }} onClick={onBack}>
                &larr; {t.loc_back}
            </button>

            <div className="glass-panel" style={{ overflow: 'hidden' }}>
                <div style={{ width: '100%', height: '400px', backgroundColor: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <img src={imageUrl} alt={location.name} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9 }} />
                </div>

                <div style={{ padding: '3rem' }}>
                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                        {location.use && (
                            <span className="status-badge" style={{ background: 'var(--homer-blue)', color: '#fff', fontSize: '1rem', padding: '0.4rem 1rem' }}>
                                {t.loc_function}: {translateData(location.use, language)}
                            </span>
                        )}
                        {location.town && (
                            <span className="status-badge" style={{ background: 'var(--simpson-yellow)', color: '#000', fontSize: '1rem', padding: '0.4rem 1rem' }}>
                                {t.loc_town}: {translateData(location.town, language)}
                            </span>
                        )}
                    </div>

                    <h2 className="simpsons-font" style={{ fontSize: '3.5rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
                        {translateData(location.name, language)}
                    </h2>

                    <div style={{ background: 'rgba(0,0,0,0.03)', padding: '2rem', borderRadius: '12px', borderLeft: '4px solid var(--accent-color)' }}>
                        <h3 style={{ fontFamily: 'Outfit', fontSize: '1.5rem', marginBottom: '1rem' }}>{t.loc_overview}</h3>
                        <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-secondary)' }}>
                            {t.loc_explore} {translateData(location.name, language)}.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LocationDetail;
