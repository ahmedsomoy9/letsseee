import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { AUDIO_TRACKS, AudioTrackConfig, TrackId } from '../config/site';
import { musicEngine } from '../utils/musicEngine';

interface MusicContextValue {
  isPlaying: boolean;
  volume: number;
  currentTrack: TrackId;
  trackInfo: AudioTrackConfig;
  togglePlay: () => Promise<void>;
  playTrack: (trackId: TrackId) => Promise<void>;
  setPreferredTrack: (trackId: TrackId) => void;
  setVolume: (vol: number) => void;
}

const MusicContext = createContext<MusicContextValue | null>(null);

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState(0.45);
  const [currentTrack, setCurrentTrack] = useState<TrackId>('welcome');

  const togglePlay = useCallback(async () => {
    if (isPlaying) {
      musicEngine.pause();
      setIsPlaying(false);
    } else {
      await musicEngine.play(currentTrack);
      setIsPlaying(true);
    }
  }, [isPlaying, currentTrack]);

  const playTrack = useCallback(async (trackId: TrackId) => {
    setCurrentTrack(trackId);
    await musicEngine.play(trackId);
    setIsPlaying(true);
  }, []);

  const setPreferredTrack = useCallback(
    (trackId: TrackId) => {
      setCurrentTrack(trackId);
      if (isPlaying) {
        void musicEngine.switchTrack(trackId);
      }
    },
    [isPlaying]
  );

  const setVolume = useCallback((vol: number) => {
    setVolumeState(vol);
    musicEngine.setVolume(vol);
  }, []);

  useEffect(() => {
    return () => {
      musicEngine.pause();
    };
  }, []);

  return (
    <MusicContext.Provider
      value={{
        isPlaying,
        volume,
        currentTrack,
        trackInfo: AUDIO_TRACKS[currentTrack],
        togglePlay,
        playTrack,
        setPreferredTrack,
        setVolume,
      }}
    >
      {children}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) {
    throw new Error('useMusic must be used within a MusicProvider');
  }
  return ctx;
}
