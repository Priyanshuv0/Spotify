import React, { useState } from 'react';
import { ChevronDown, Globe } from 'lucide-react';
import { Language } from '../types';

interface LanguageSelectionProps {
  onLanguageSelect: (language: Language) => void;
}

const languages: Language[] = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
  { code: 'pt', name: 'Português', flag: '🇵🇹' },
  { code: 'it', name: 'Italiano', flag: '🇮🇹' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
];

const LanguageSelection: React.FC<LanguageSelectionProps> = ({ onLanguageSelect }) => {
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(languages[0]);
  const [isOpen, setIsOpen] = useState(false);

  const handleLanguageSelect = (language: Language) => {
    setSelectedLanguage(language);
    setIsOpen(false);
  };

  const handleContinue = () => {
    onLanguageSelect(selectedLanguage);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-spotify-black via-spotify-dark-gray to-spotify-gray flex items-center justify-center p-4">
      <div className="animate-slide-up">
        <div className="text-center mb-12">
          <Globe className="h-16 w-16 text-spotify-green mx-auto mb-6" />
          <h1 className="text-4xl font-bold text-white mb-4">Choose your language</h1>
          <p className="text-spotify-text-gray text-lg">
            Select your preferred language to continue
          </p>
        </div>

        <div className="bg-spotify-dark-gray p-8 rounded-2xl shadow-2xl w-full max-w-md border border-spotify-light-gray">
          <div className="space-y-6">
            <div className="relative">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full px-4 py-4 bg-spotify-gray border border-spotify-light-gray rounded-lg text-white flex items-center justify-between hover:border-spotify-green transition-all duration-200"
              >
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{selectedLanguage.flag}</span>
                  <span className="font-medium">{selectedLanguage.name}</span>
                </div>
                <ChevronDown 
                  className={`h-5 w-5 text-spotify-text-gray transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`} 
                />
              </button>

              {isOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-spotify-gray border border-spotify-light-gray rounded-lg shadow-xl z-10 max-h-64 overflow-y-auto">
                  {languages.map((language) => (
                    <button
                      key={language.code}
                      onClick={() => handleLanguageSelect(language)}
                      className="w-full px-4 py-3 text-left hover:bg-spotify-light-gray transition-colors duration-150 flex items-center space-x-3 text-white first:rounded-t-lg last:rounded-b-lg"
                    >
                      <span className="text-xl">{language.flag}</span>
                      <span>{language.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={handleContinue}
              className="w-full bg-spotify-green text-black font-bold py-4 px-6 rounded-full hover:bg-spotify-green-dark transform hover:scale-105 transition-all duration-200"
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LanguageSelection;