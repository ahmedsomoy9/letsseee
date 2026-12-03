import { useState } from 'react';
import { ChevronUp, ChevronDown, Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { AUDIO_TRACKS, TrackId } from '../config/site';
import { useMusic } from '../context/MusicContext';

const TRACK_LIST: TrackId[] = ['welcome', 'begging', 'kiss', 'crying', 'letter'];

export function FloatingMusicPlayer() {
  const { isPlaying, volume, currentTrack, trackInfo, togglePlay, playTrack, setVolume } =
    useMusic();
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2">
      {expanded && (
        <div className="w-72 rounded-2xl border border-[#E8D7DD] bg-[#FFFDF9]/95 backdrop-blur-md p-4 shadow-[0_16px_40px_rgba(56,33,40,0.14)]">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#B35672]">Now selected</p>
              <p className="font-editorial text-lg font-semibold text-[#382128] truncate">
                {trackInfo.title}
              </p>
              <p className="text-xs text-[#6C4E57] truncate">{trackInfo.mood}</p>
            </div>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label="Collapse music controls"
              className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-[#6C4E57] hover:bg-[#F8EAEF] cursor-pointer"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          {/* Volume Slider */}
          <div className="mt-4 flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setVolume(volume > 0 ? 0 : 0.45)}
              aria-label={volume === 0 ? 'Unmute audio' : 'Mute audio'}
              className="min-h-[32px] min-w-[32px] flex items-center justify-center rounded-lg text-[#6C4E57] hover:bg-[#F8EAEF] cursor-pointer"
            >
              {volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              aria-label="Music volume"
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-full accent-[#B35672] cursor-pointer"
            />
            <span className="w-8 text-right text-[11px] tabular-nums text-[#6C4E57]">
              {Math.round(volume * 100)}%
            </span>
          </div>

          {/* Per-section Mood Switcher */}
          <div className="mt-4 border-t border-[#E8D7DD] pt-3">
            <p className="text-[11px] font-medium text-[#6C4E57] mb-2">
              Section soundtracks
            </p>
            <div className="space-y-1">
              {TRACK_LIST.map((id) => {
                const track = AUDIO_TRACKS[id];
                const active = currentTrack === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => void playTrack(id)}
                    className={`w-full flex items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#F8EAEF] text-[#8F3D57] font-medium'
                        : 'text-[#6C4E57] hover:bg-[#FBF7F2] hover:text-[#382128]'
                    }`}
                  >
                    <span className="truncate">{track.title}</span>
                    {active && isPlaying && (
                      <span className="text-[10px] shrink-0 ml-2">Playing</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Compact Floating Player Pill */}
      <div className="flex items-center rounded-full border border-[#E2C8D1] bg-[#FFFDF9]/95 backdrop-blur-md p-1 shadow-[0_8px_24px_rgba(56,33,40,0.12)]">
        <button
          type="button"
          onClick={() => void togglePlay()}
          aria-label={isPlaying ? 'Pause music' : 'Play music'}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#B35672] px-3.5 py-1.5 text-xs font-medium text-[#FFFDF9] hover:bg-[#9D4560] transition-colors cursor-pointer whitespace-nowrap"
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span>{isPlaying ? 'Pause' : 'Play music'}</span>
        </button>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-label="Open volume and track controls"
          aria-expanded={expanded}
          className="inline-flex min-h-[40px] items-center gap-1.5 px-3 text-xs font-medium text-[#382128] hover:text-[#B35672] transition-colors cursor-pointer whitespace-nowrap"
        >
          <Music className="w-3.5 h-3.5 text-[#B35672]" />
          <span className="hidden sm:inline max-w-[110px] truncate">{trackInfo.title}</span>
          {expanded ? (
            <ChevronDown className="w-3.5 h-3.5 text-[#6C4E57]" />
          ) : (
            <ChevronUp className="w-3.5 h-3.5 text-[#6C4E57]" />
          )}
        </button>
      </div>
    </div>
  );
}
