'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Trophy, Database, Download, History } from 'lucide-react';
import AvatarSVG from '../components/AvatarSVG';
import AvatarControls from '../components/AvatarControls';
import Gallery from '../components/Gallery';
import { AVATAR_OPTIONS, COLOR_PALETTES } from '../constants/avatarData';
import { toPng } from 'html-to-image';

export default function Home() {
  const [traits, setTraits] = useState({
    skin: 'light',
    face: 'round',
    eyes: 'normal',
    hair: 'short',
    mouth: 'smile',
    clothing: 'tshirt',
    hairColor: '#4B3024',
    clothingColor: '#3B82F6'
  });
  
  const [savedAvatars, setSavedAvatars] = useState([]);
  const [isSaving, setIsSaving] = useState(false);
  const avatarRef = useRef(null);

  // Fetch saved avatars on load
  useEffect(() => {
    fetchAvatars();
  }, []);

  const fetchAvatars = async () => {
    try {
      const res = await fetch('/api/avatars');
      const data = await res.json();
      if (Array.isArray(data)) setSavedAvatars(data);
    } catch (err) {
      console.error('Failed to fetch:', err);
    }
  };

  const handleRandomize = () => {
    const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];
    
    setTraits({
      skin: getRandom(AVATAR_OPTIONS.skin).id,
      face: getRandom(AVATAR_OPTIONS.face).id,
      eyes: getRandom(AVATAR_OPTIONS.eyes).id,
      hair: getRandom(AVATAR_OPTIONS.hair).id,
      mouth: getRandom(AVATAR_OPTIONS.mouth).id,
      clothing: getRandom(AVATAR_OPTIONS.clothing).id,
      hairColor: getRandom(COLOR_PALETTES.hair),
      clothingColor: getRandom(COLOR_PALETTES.clothing)
    });
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const name = `Avatar ${savedAvatars.length + 1}`;
      const res = await fetch('/api/avatars', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, traits })
      });
      
      if (res.ok) {
        fetchAvatars();
        alert('Avatar saved to SQLite database!');
      }
    } catch (err) {
      alert('Error saving to database.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDownload = async () => {
    if (!avatarRef.current) return;
    try {
      // Small delay to ensure render
      const dataUrl = await toPng(avatarRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement('a');
      link.download = 'my-avatar.png';
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Download failed', err);
    }
  };

  return (
    <div className="min-h-screen p-4 sm:p-8 lg:p-12 transition-colors">
      {/* Header */}
      <header className="mx-auto max-w-6xl mb-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-600 rounded-2xl shadow-xl shadow-blue-500/20">
            <Sparkles className="text-white" size={32} />
          </div>
          <div>
            <h1 className="text-4xl font-black tracking-tight text-zinc-900 dark:text-white">AVATAR<span className="text-blue-600 font-normal">GEN</span></h1>
            <p className="text-zinc-500 font-medium">Lightweight & Fast Creator</p>
          </div>
        </div>
        <div className="hidden md:flex gap-8">
          <div className="flex flex-col items-end">
            <span className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">{savedAvatars.length}</span>
            <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">Total Avatars</span>
          </div>
          <div className="w-[1px] bg-zinc-200 dark:bg-zinc-800" />
          <div className="flex flex-col items-end">
            <span className="text-2xl font-bold text-blue-600">SQLite</span>
            <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">Storage Engine</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Col: Preview */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div className="glass rounded-[2rem] p-12 flex items-center justify-center relative overflow-hidden shadow-2xl">
             {/* Decorative Background Elements */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-blue-500/10 blur-3xl rounded-full" />
            <div className="absolute bottom-0 right-0 w-48 h-48 bg-purple-500/10 blur-3xl rounded-full" />
            
            <div ref={avatarRef} className="relative z-10 animate-float">
              <AvatarSVG traits={traits} size={320} />
            </div>
            
            <div className="absolute bottom-6 right-6 flex gap-2">
               <div className="p-2 bg-white/50 backdrop-blur rounded-lg border border-white/20">
                  <span className="text-[10px] font-bold text-zinc-400">VECTOR RENDERING</span>
               </div>
            </div>
          </div>

          <div className="rounded-2xl border-2 border-dashed border-zinc-200 dark:border-zinc-800 p-6">
            <div className="flex items-center gap-3 mb-4">
              <History className="text-zinc-400" size={18} />
              <h2 className="font-bold text-zinc-500 uppercase tracking-widest text-xs">Saved Avatars</h2>
            </div>
            <Gallery avatars={savedAvatars} onLoadTraits={setTraits} />
          </div>
        </div>

        {/* Right Col: Controls */}
        <div className="lg:col-span-7">
          <AvatarControls 
            traits={traits} 
            onChange={setTraits} 
            onRandomize={handleRandomize}
            onSave={handleSave}
            onDownload={handleDownload}
          />
        </div>
      </main>

      <footer className="mt-24 pb-8 text-center">
        <p className="text-zinc-400 text-sm font-medium">Built with Next.js, SQLite, and Pure SVGs</p>
      </footer>
    </div>
  );
}
