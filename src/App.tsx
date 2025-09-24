import React, { useState } from 'react';
import { AudioProvider } from './context/AudioContext';
import LoginPage from './components/LoginPage';
import LanguageSelection from './components/LanguageSelection';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';
import PlayerBar from './components/PlayerBar';
import { Language } from './types';

type AppState = 'login' | 'language' | 'main';

function App() {
  const [appState, setAppState] = useState<AppState>('login');
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchActive, setIsSearchActive] = useState(false);

  const handleLogin = () => {
    setAppState('language');
  };

  const handleLanguageSelect = (language: Language) => {
    setSelectedLanguage(language);
    setAppState('main');
  };

  const handleSearchClick = () => {
    setIsSearchActive(true);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    setIsSearchActive(query.length > 0);
  };

  if (appState === 'login') {
    return <LoginPage onLogin={handleLogin} />;
  }

  if (appState === 'language') {
    return <LanguageSelection onLanguageSelect={handleLanguageSelect} />;
  }

  return (
    <AudioProvider>
      <div className="h-screen flex flex-col bg-spotify-black">
        <div className="flex flex-1 overflow-hidden">
          <div className="hidden md:block">
            <Sidebar onSearchClick={handleSearchClick} isSearchActive={isSearchActive} />
          </div>
          <MainContent 
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            isSearchActive={isSearchActive}
          />
        </div>
        <PlayerBar />
      </div>
    </AudioProvider>
  );
}

export default App;