import React from 'react';
import { featuredPlaylists, recentlyPlayed, arjunReddySongs } from '../data/mockData';
import PlaylistCard from './PlaylistCard';
import SongCard from './SongCard';
import SearchBar from './SearchBar';

interface MainContentProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  isSearchActive: boolean;
}

const MainContent: React.FC<MainContentProps> = ({ 
  searchQuery, 
  onSearchChange, 
  isSearchActive 
}) => {
  const showArjunReddyResults = searchQuery.toLowerCase().includes('arjun reddy');

  return (
    <div className="flex-1 bg-gradient-to-b from-spotify-dark-gray to-spotify-black p-6 overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <button className="bg-spotify-black text-white p-2 rounded-full">
            ←
          </button>
          <button className="bg-spotify-black text-white p-2 rounded-full opacity-50">
            →
          </button>
        </div>
        
        <SearchBar searchQuery={searchQuery} onSearchChange={onSearchChange} />
        
        <div className="flex items-center space-x-4">
          <button className="bg-spotify-black text-white px-4 py-2 rounded-full text-sm font-medium">
            Upgrade
          </button>
          <div className="w-8 h-8 bg-spotify-green rounded-full flex items-center justify-center text-black font-bold text-sm">
            U
          </div>
        </div>
      </div>

      {/* Search Results for Arjun Reddy */}
      {showArjunReddyResults ? (
        <div className="animate-fade-in">
          <h2 className="text-white text-2xl font-bold mb-6">
            Search results for "arjun reddy"
          </h2>
          <div className="space-y-2">
            {arjunReddySongs.map((song, index) => (
              <SongCard key={song.id} song={song} index={index} />
            ))}
          </div>
        </div>
      ) : (
        <>
          {/* Good evening section */}
          <div className="mb-8">
            <h1 className="text-white text-3xl font-bold mb-6">Good evening</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {recentlyPlayed.map((playlist) => (
                <div
                  key={playlist.id}
                  className="bg-spotify-light-gray hover:bg-opacity-80 rounded-lg p-4 flex items-center space-x-4 cursor-pointer transition-colors duration-200 group"
                >
                  <img
                    src={playlist.imageUrl}
                    alt={playlist.title}
                    className="w-16 h-16 rounded object-cover"
                  />
                  <span className="text-white font-medium">{playlist.title}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Made for you section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white text-2xl font-bold">Made for you</h2>
              <button className="text-spotify-text-gray hover:text-white text-sm font-medium">
                Show all
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {featuredPlaylists.slice(0, 5).map((playlist) => (
                <PlaylistCard key={playlist.id} playlist={playlist} />
              ))}
            </div>
          </div>

          {/* Recently played section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white text-2xl font-bold">Recently played</h2>
              <button className="text-spotify-text-gray hover:text-white text-sm font-medium">
                Show all
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {featuredPlaylists.slice(2, 6).map((playlist) => (
                <PlaylistCard key={playlist.id} playlist={playlist} />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default MainContent;