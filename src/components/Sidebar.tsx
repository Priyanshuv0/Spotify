import React from 'react';
import { Home, Search, Library, Plus, Heart, Music } from 'lucide-react';

interface SidebarProps {
  onSearchClick: () => void;
  isSearchActive: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ onSearchClick, isSearchActive }) => {
  return (
    <div className="w-64 bg-spotify-black h-full p-6 flex flex-col">
      <div className="flex items-center mb-8">
        <Music className="h-8 w-8 text-spotify-green mr-3" />
        <span className="text-white text-xl font-bold">Spotify</span>
      </div>

      <nav className="space-y-4 mb-8">
        <button className="flex items-center space-x-4 text-white hover:text-spotify-green transition-colors w-full text-left py-2">
          <Home className="h-6 w-6" />
          <span className="font-medium">Home</span>
        </button>
        <button 
          onClick={onSearchClick}
          className={`flex items-center space-x-4 transition-colors w-full text-left py-2 ${
            isSearchActive ? 'text-spotify-green' : 'text-spotify-text-gray hover:text-white'
          }`}
        >
          <Search className="h-6 w-6" />
          <span className="font-medium">Search</span>
        </button>
        <button className="flex items-center space-x-4 text-spotify-text-gray hover:text-white transition-colors w-full text-left py-2">
          <Library className="h-6 w-6" />
          <span className="font-medium">Your Library</span>
        </button>
      </nav>

      <div className="space-y-4 mb-8">
        <button className="flex items-center space-x-4 text-spotify-text-gray hover:text-white transition-colors w-full text-left py-2">
          <Plus className="h-6 w-6" />
          <span className="font-medium">Create Playlist</span>
        </button>
        <button className="flex items-center space-x-4 text-spotify-text-gray hover:text-white transition-colors w-full text-left py-2">
          <Heart className="h-6 w-6" />
          <span className="font-medium">Liked Songs</span>
        </button>
      </div>

      <div className="border-t border-spotify-gray pt-6 flex-1">
        <div className="space-y-3 text-sm text-spotify-text-gray">
          <div>My Playlist #1</div>
          <div>My Playlist #2</div>
          <div>Discover Weekly</div>
          <div>Release Radar</div>
          <div>Recently Played</div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;