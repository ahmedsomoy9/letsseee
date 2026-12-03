export type TrackId = 'welcome' | 'begging' | 'kiss' | 'crying' | 'letter';

/**
 * DEPLOYED WEBSITE URL CONFIGURATION
 * Update `CUSTOM_DEPLOYED_URL` with your final production URL after deployment
 * if you want the QR code to default to a specific custom domain.
 * By default, it uses the hosted Cloud Run URL (never localhost).
 */
export const CUSTOM_DEPLOYED_URL =
  import.meta.env.VITE_SITE_URL ||
  'https://ais-pre-yac6hriiweguvccqrwh75t-344042702345.asia-east1.run.app';

export function getDefaultWebsiteUrl(): string {
  if (typeof window !== 'undefined') {
    const { origin, hostname } = window.location;
    if (
      hostname &&
      hostname !== 'localhost' &&
      hostname !== '127.0.0.1' &&
      !hostname.startsWith('192.168.')
    ) {
      return origin;
    }
  }
  return CUSTOM_DEPLOYED_URL;
}

export interface PhotoAssetConfig {
  id: 'begging' | 'kiss' | 'crying';
  src: string;
  alt: string;
  fileLocation: string;
  caption: string;
}

export const PHOTO_ASSETS: Record<'begging' | 'kiss' | 'crying', PhotoAssetConfig> = {
  begging: {
    id: 'begging',
    src: '/assets/photos/begging.jpeg',
    alt: 'Me holding my hands together and begging for one tiny smile from Nivrity',
    fileLocation: '/public/assets/photos/begging.jpeg',
    caption: 'Exhibit A — Formal Smile Petition',
  },
  kiss: {
    id: 'kiss',
    src: '/assets/photos/kiss.jpeg',
    alt: 'Me wearing a red cap and blowing a kiss',
    fileLocation: '/public/assets/photos/kiss.jpeg',
    caption: 'Exhibit B — Zero Chill Detected',
  },
  crying: {
    id: 'crying',
    src: '/assets/photos/crying.jpeg',
    alt: 'Me dramatically crying because I miss Nivrity',
    fileLocation: '/public/assets/photos/crying.jpeg',
    caption: 'Exhibit C — Live Emotional Forecast',
  },
};

export interface AudioTrackConfig {
  id: TrackId;
  title: string;
  mood: string;
  src: string;
  fileLocation: string;
}

export const AUDIO_TRACKS: Record<TrackId, AudioTrackConfig> = {
  welcome: {
    id: 'welcome',
    title: 'Rajnigandha Prelude',
    mood: 'Soft harp & warm cream chords',
    src: '/assets/audio/welcome.mp3',
    fileLocation: '/public/assets/audio/welcome.mp3',
  },
  begging: {
    id: 'begging',
    title: 'The Humble Petition Waltz',
    mood: 'Playful pizzicato comedy',
    src: '/assets/audio/begging.mp3',
    fileLocation: '/public/assets/audio/begging.mp3',
  },
  kiss: {
    id: 'kiss',
    title: 'Overtime Daydream',
    mood: 'Soft romantic music box',
    src: '/assets/audio/kiss.mp3',
    fileLocation: '/public/assets/audio/kiss.mp3',
  },
  crying: {
    id: 'crying',
    title: 'Breaking News Ballad',
    mood: 'Dramatic comedic strings',
    src: '/assets/audio/crying.mp3',
    fileLocation: '/public/assets/audio/crying.mp3',
  },
  letter: {
    id: 'letter',
    title: 'For Nivrity, Sincerely',
    mood: 'Gentle emotional piano',
    src: '/assets/audio/letter.mp3',
    fileLocation: '/public/assets/audio/letter.mp3',
  },
};
