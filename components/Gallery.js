'use client';

import React from 'react';
import AvatarSVG from './AvatarSVG';

export default function Gallery({ avatars, onReload, onLoadTraits }) {
  if (!avatars || avatars.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50">
        <p className="text-zinc-500 italic">No saved avatars yet.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {avatars.map(avatar => (
        <div 
          key={avatar.id} 
          onClick={() => onLoadTraits(avatar.traits)}
          className="group relative cursor-pointer overflow-hidden rounded-2xl bg-white p-3 shadow-lg transition-all hover:scale-105 hover:shadow-xl dark:bg-zinc-900"
        >
          <div className="aspect-square flex items-center justify-center">
            <AvatarSVG traits={avatar.traits} size={150} className="w-full h-full" />
          </div>
          <div className="mt-2 text-center">
            <p className="text-xs font-semibold text-zinc-400 truncate tracking-wide uppercase">
              {new Date(avatar.created_at).toLocaleDateString()}
            </p>
            <p className="text-sm font-bold text-zinc-800 dark:text-zinc-200 truncate">
              {avatar.name}
            </p>
          </div>
          <div className="absolute inset-0 flex items-center justify-center bg-blue-600/0 opacity-0 transition-all group-hover:bg-blue-600/10 group-hover:opacity-100">
            <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white shadow-lg">Load</span>
          </div>
        </div>
      ))}
    </div>
  );
}
