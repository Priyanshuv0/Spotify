import React from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Shuffle, Repeat } from 'lucide-react';
import { useAudio } from '../context/AudioContext';

const PlayerBar: React.FC = () => {
  const { state, togglePlayPause, seekTo, setVolume, nextSong, previousSong } = useAudio();

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newTime = (clickX / rect.width) * state.duration;
    seekTo(newTime);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVolume(parseFloat(e.target.value));
  };

  if (!state.currentSong) {
    return null;
  }

  return (
    <div className="bg-spotify-gray border-t border-spotify-light-gray px-4 py-3">
      <div className="flex items-center justify-between max-w-screen-xl mx-auto">
        {/* Currently playing */}
        <div className="flex items-center space-x-4 w-1/4 min-w-0">
          <img
            src={state.currentSong.imageUrl}
            alt={state.currentSong.album}
            className="w-12 h-12 rounded object-cover"
          />
          <div className="min-w-0">
            <div className="text-white text-sm font-medium truncate">
              {state.currentSong.title}
            </div>
            <div className="text-spotify-text-gray text-xs truncate">
              {state.currentSong.artist}
            </div>
          </div>
        </div>

        {/* Player controls */}
        <div className="flex flex-col items-center w-1/2">
          <div className="flex items-center space-x-4 mb-2">
            <button className="text-spotify-text-gray hover:text-white transition-colors">
              <Shuffle className="h-4 w-4" />
            </button>
            <button
              onClick={previousSong}
              className="text-spotify-text-gray hover:text-white transition-colors"
            >
              <SkipBack className="h-5 w-5" />
            </button>
            <button
              onClick={togglePlayPause}
              className="bg-white text-black p-2 rounded-full hover:scale-105 transition-transform"
            >
              {state.isPlaying ? (
                <Pause className="h-5 w-5 fill-current" />
              ) : (
                <Play className="h-5 w-5 fill-current" />
              )}
            </button>
            <button
              onClick={nextSong}
              className="text-spotify-text-gray hover:text-white transition-colors"
            >
              <SkipForward className="h-5 w-5" />
            </button>
            <button className="text-spotify-text-gray hover:text-white transition-colors">
              <Repeat className="h-4 w-4" />
            </button>
          </div>

          {/* Progress bar */}
          <div className="flex items-center space-x-2 w-full max-w-md">
            <span className="text-xs text-spotify-text-gray min-w-[40px]">
              {formatTime(state.currentTime)}
            </span>
            <div
              className="flex-1 h-1 bg-spotify-light-gray rounded-full cursor-pointer group"
              onClick={handleProgressClick}
            >
              <div
                className="h-full bg-white rounded-full relative group-hover:bg-spotify-green transition-colors"
                style={{ width: `${(state.currentTime / state.duration) * 100}%` }}
              >
                <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
            <span className="text-xs text-spotify-text-gray min-w-[40px]">
              {formatTime(state.duration)}
            </span>
          </div>
        </div>

        {/* Volume control */}
        <div className="flex items-center space-x-2 w-1/4 justify-end">
          <Volume2 className="h-4 w-4 text-spotify-text-gray" />
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={state.volume}
            onChange={handleVolumeChange}
            className="w-20 accent-spotify-green"
          />
        </div>
      </div>
    </div>
  );
};

export default PlayerBar;