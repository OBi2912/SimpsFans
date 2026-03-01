import React, { useState, useEffect } from 'react';
import { useStore } from '../store';
import { translations } from '../translations';
import { translateData } from '../apiTranslations';
import LocationDetail from './LocationDetail';

const LocationCard = ({ location, onClick }) => {
    const { language } = useStore();
    const t = translations[language];

    // Ensure we have a valid image path, fallback to a placeholder if needed
    const imagePath = location.image_path || '';
    const imageUrl = imagePath
        ? `https://cdn.thesimpsonsapi.com/500${imagePath}`
        : 'https://placehold.co/500x300?text=No+Image';

    return (
        <div
            className="glass-panel animate-fade-in"
            style={{ display: 'flex', flexDirection: 'column', height: '100%', cursor: 'pointer', overflow: 'hidden' }}
            onClick={() => onClick(location.id)}
        >
            <div className="card-image-wrap" style={{ height: '220px', backgroundColor: 'var(--gift-bg)' }}>
                <img
                    src={imageUrl}
                    alt={location.name}
                    loading="lazy"
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://placehold.co/500x300?text=Image+Not+Found';
                    }}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.95 }}
                />
                <div style={{ position: 'absolute', bottom: '10px', left: '10px', display: 'flex', gap: '5px' }}>
                    {location.town && (
                        <span style={{ background: 'var(--bart-red)', color: '#fff', fontSize: '0.75rem', padding: '0.2rem 0.6rem', borderRadius: '4px', fontWeight: 'bold', boxShadow: '0 2px 5px rgba(0,0,0,0.2)' }}>
                            {translateData(location.town, language)}
                        </span>
                    )}
                </div>
            </div>
            <div className="card-content" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '1.5rem' }}>
                <h3 className="card-title" style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--text-primary)', lineHeight: '1.2' }}>
                    {translateData(location.name, language)}
                </h3>
                {location.use && (
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem', fontWeight: '600' }}>
                        {t.loc_function || 'Function'}: {translateData(location.use, language)}
                    </p>
                )}
            </div>
        </div>
    );
};

const LocationList = () => {
    const { language } = useStore();
    const t = translations[language];
    const [locations, setLocations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [selectedId, setSelectedId] = useState(null);

    useEffect(() => {
        const fetchLocations = async () => {
            try {
                setLoading(true);
                const res = await fetch(`https://thesimpsonsapi.com/api/locations?page=${page}`);
                if (!res.ok) throw new Error('Failed to fetch locations');
                const data = await res.json();

                setLocations(data.results || []);
                if (data.pages) setTotalPages(data.pages);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
                window.scrollTo(0, 0);
            }
        };

        if (!selectedId) {
            fetchLocations();
        }
    }, [page, selectedId]);

    if (selectedId) {
        return <LocationDetail id={selectedId} onBack={() => setSelectedId(null)} />;
    }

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
                <h2 style={{ color: 'var(--bart-red)' }}>D'oh! Error loading locations.</h2>
                <p>{error}</p>
                <button className="btn btn-primary" onClick={() => setPage(1)} style={{ marginTop: '1rem' }}>Try Again</button>
            </div>
        );
    }

    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <h1 className="page-title simpsons-font">{t.loc_title}</h1>
                <p className="page-subtitle">
                    {t.loc_subtitle}
                </p>
            </div>

            <div className="grid-auto-fit">
                {locations.map(loc => (
                    <LocationCard key={loc.id} location={loc} onClick={setSelectedId} />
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

                    <span style={{ fontWeight: '800', fontSize: '1.1rem', color: 'var(--text-primary)' }}>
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

export default LocationList;
