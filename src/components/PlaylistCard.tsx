import React from 'react';
import { Play } from 'lucide-react';
import { Playlist } from '../types';

interface PlaylistCardProps {
  playlist: Playlist;
}

const PlaylistCard: React.FC<PlaylistCardProps> = ({ playlist }) => {
  return (
    <div className="bg-spotify-gray p-4 rounded-lg hover:bg-spotify-light-gray transition-colors duration-200 cursor-pointer group">
      <div className="relative mb-4">
        <img
          src={playlist.imageUrl}
          alt={playlist.title}
          className="w-full aspect-square object-cover rounded-md"
        />
        <button className="absolute bottom-2 right-2 bg-spotify-green text-black p-3 rounded-full opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-200 hover:scale-110">
          <Play className="h-5 w-5 fill-current" />
        </button>
      </div>
      <h3 className="text-white font-bold mb-2 text-sm truncate">{playlist.title}</h3>
      <p className="text-spotify-text-gray text-xs line-clamp-2">{playlist.description}</p>
    </div>
  );
};

export default PlaylistCard;