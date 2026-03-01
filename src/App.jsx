import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import CharacterList from './components/CharacterList';
import EpisodeList from './components/EpisodeList';
import LocationList from './components/LocationList';
import PaginationGuide from './components/PaginationGuide';
import Shop from './components/Shop';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('characters');
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Apply theme class to document element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(prev => !prev);

  return (
    <div className="app-container">
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        toggleTheme={toggleTheme}
        isDarkMode={isDarkMode}
      />

      <main className="container main-content">
        {activeTab === 'characters' && <CharacterList />}
        {activeTab === 'episodes' && <EpisodeList />}
        {activeTab === 'locations' && <LocationList />}
        {activeTab === 'pagination' && <PaginationGuide />}
        {activeTab === 'shop' && <Shop />}
      </main>

      <Footer />
    </div>
  );
}

export default App;
