import React, { createContext, useContext, useReducer, useRef, useEffect } from 'react';
import { Song, AudioState } from '../types';

interface AudioContextType {
  state: AudioState;
  playSong: (song: Song) => void;
  togglePlayPause: () => void;
  seekTo: (time: number) => void;
  setVolume: (volume: number) => void;
  nextSong: () => void;
  previousSong: () => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

type AudioAction =
  | { type: 'SET_CURRENT_SONG'; payload: Song }
  | { type: 'TOGGLE_PLAY_PAUSE' }
  | { type: 'SET_CURRENT_TIME'; payload: number }
  | { type: 'SET_DURATION'; payload: number }
  | { type: 'SET_VOLUME'; payload: number }
  | { type: 'SET_IS_PLAYING'; payload: boolean };

const audioReducer = (state: AudioState, action: AudioAction): AudioState => {
  switch (action.type) {
    case 'SET_CURRENT_SONG':
      return { ...state, currentSong: action.payload, isPlaying: true };
    case 'TOGGLE_PLAY_PAUSE':
      return { ...state, isPlaying: !state.isPlaying };
    case 'SET_CURRENT_TIME':
      return { ...state, currentTime: action.payload };
    case 'SET_DURATION':
      return { ...state, duration: action.payload };
    case 'SET_VOLUME':
      return { ...state, volume: action.payload };
    case 'SET_IS_PLAYING':
      return { ...state, isPlaying: action.payload };
    default:
      return state;
  }
};

const initialState: AudioState = {
  currentSong: null,
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  volume: 0.7,
};

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(audioReducer, initialState);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.volume = state.volume;

      audioRef.current.addEventListener('timeupdate', () => {
        dispatch({ type: 'SET_CURRENT_TIME', payload: audioRef.current?.currentTime || 0 });
      });

      audioRef.current.addEventListener('loadedmetadata', () => {
        dispatch({ type: 'SET_DURATION', payload: audioRef.current?.duration || 0 });
      });

      audioRef.current.addEventListener('ended', () => {
        dispatch({ type: 'SET_IS_PLAYING', payload: false });
      });
    }
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      if (state.isPlaying) {
        audioRef.current.play().catch(console.error);
      } else {
        audioRef.current.pause();
      }
    }
  }, [state.isPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = state.volume;
    }
  }, [state.volume]);

  const playSong = (song: Song) => {
    if (audioRef.current) {
      audioRef.current.src = song.audioUrl;
      dispatch({ type: 'SET_CURRENT_SONG', payload: song });
    }
  };

  const togglePlayPause = () => {
    dispatch({ type: 'TOGGLE_PLAY_PAUSE' });
  };

  const seekTo = (time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      dispatch({ type: 'SET_CURRENT_TIME', payload: time });
    }
  };

  const setVolume = (volume: number) => {
    dispatch({ type: 'SET_VOLUME', payload: volume });
  };

  const nextSong = () => {
    // Implement next song logic
    console.log('Next song');
  };

  const previousSong = () => {
    // Implement previous song logic
    console.log('Previous song');
  };

  return (
    <AudioContext.Provider
      value={{
        state,
        playSong,
        togglePlayPause,
        seekTo,
        setVolume,
        nextSong,
        previousSong,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};