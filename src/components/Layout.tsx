import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { FloatingPetals } from './BotanicalMotifs';
import { FloatingMusicPlayer } from './FloatingMusicPlayer';
import { Navbar } from './Navbar';

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return (
    <div className="relative min-h-screen flex flex-col text-[#382128]">
      <FloatingPetals />
      <Navbar />
      <main className="relative z-10 flex-1 pb-24">{children}</main>
      <footer className="relative z-10 border-t border-[#E8D7DD]/70 bg-[#FBF7F2]/80 py-6 text-center text-xs text-[#6C4E57]">
        <div className="mx-auto max-w-6xl px-4">
          Made gently for Nivrity
        </div>
      </footer>
      <FloatingMusicPlayer />
    </div>
  );
}
