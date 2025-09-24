import React from 'react';
import { Play, Pause } from 'lucide-react';
import { Song } from '../types';
import { useAudio } from '../context/AudioContext';

interface SongCardProps {
  song: Song;
  index: number;
}

const SongCard: React.FC<SongCardProps> = ({ song, index }) => {
  const { state, playSong, togglePlayPause } = useAudio();
  const isCurrentSong = state.currentSong?.id === song.id;
  const isPlaying = isCurrentSong && state.isPlaying;

  const handlePlayClick = () => {
    if (isCurrentSong) {
      togglePlayPause();
    } else {
      playSong(song);
    }
  };

  return (
    <div className="bg-spotify-gray hover:bg-spotify-light-gray transition-colors duration-200 p-4 rounded-lg group cursor-pointer">
      <div className="flex items-center space-x-4">
        <div className="relative w-12 h-12 flex-shrink-0">
          <img
            src={song.imageUrl}
            alt={song.album}
            className="w-full h-full object-cover rounded"
          />
          <button
            onClick={handlePlayClick}
            className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded"
          >
            {isPlaying ? (
              <Pause className="h-5 w-5 text-white fill-current" />
            ) : (
              <Play className="h-5 w-5 text-white fill-current" />
            )}
          </button>
        </div>
        
        <div className="flex-1 min-w-0">
          <h4 className={`font-medium truncate ${isCurrentSong ? 'text-spotify-green' : 'text-white'}`}>
            {song.title}
          </h4>
          <p className="text-spotify-text-gray text-sm truncate">{song.artist}</p>
        </div>
        
        <div className="text-spotify-text-gray text-sm hidden sm:block">
          {song.duration}
        </div>
      </div>
    </div>
  );
};

export default SongCard;