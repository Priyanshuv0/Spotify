import React from 'react';
import { Search } from 'lucide-react';

interface SearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ searchQuery, onSearchChange }) => {
  return (
    <div className="relative max-w-md w-full">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-spotify-text-gray" />
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search for artists, songs, or podcasts"
        className="w-full pl-10 pr-4 py-3 bg-white text-black rounded-full focus:outline-none focus:ring-2 focus:ring-spotify-green transition-all duration-200"
      />
    </div>
  );
};

export default SearchBar;