'use client';

import React from 'react';
import { Camera, RefreshCw, Save, Download } from 'lucide-react';
import { AVATAR_OPTIONS, COLOR_PALETTES } from '../constants/avatarData';

export default function AvatarControls({ traits, onChange, onSave, onDownload, onRandomize }) {
  const updateTrait = (key, value) => {
    onChange({ ...traits, [key]: value });
  };

  const categories = [
    { id: 'face', label: 'Face', options: AVATAR_OPTIONS.face },
    { id: 'eyes', label: 'Eyes', options: AVATAR_OPTIONS.eyes },
    { id: 'hair', label: 'Hair', options: AVATAR_OPTIONS.hair },
    { id: 'mouth', label: 'Mouth', options: AVATAR_OPTIONS.mouth },
    { id: 'clothing', label: 'Clothing', options: AVATAR_OPTIONS.clothing }
  ];

  return (
    <div className="flex w-full flex-col gap-6 rounded-2xl bg-white p-6 shadow-xl dark:bg-zinc-900">
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={onRandomize}
          className="flex items-center justify-center gap-2 rounded-xl bg-zinc-100 py-3 font-medium text-zinc-900 transition-all hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
        >
          <RefreshCw size={18} /> Randomize
        </button>
        <button
          onClick={onDownload}
          className="flex items-center justify-center gap-2 rounded-xl bg-zinc-100 py-3 font-medium text-zinc-900 transition-all hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
        >
          <Download size={18} /> Download
        </button>
      </div>

      <div className="flex flex-col gap-4">
        <label className="text-sm font-semibold uppercase tracking-wider text-zinc-500">Skin Tone</label>
        <div className="flex flex-wrap gap-3">
          {AVATAR_OPTIONS.skin.map(s => (
            <button
              key={s.id}
              onClick={() => updateTrait('skin', s.id)}
              className={`h-8 w-8 rounded-full border-2 transition-all ${traits.skin === s.id ? 'border-blue-500 scale-110 shadow-lg' : 'border-transparent'}`}
              style={{ backgroundColor: s.color }}
            />
          ))}
        </div>
      </div>

      {categories.map(cat => (
        <div key={cat.id} className="flex flex-col gap-4">
          <label className="text-sm font-semibold uppercase tracking-wider text-zinc-500">{cat.label}</label>
          <div className="flex flex-wrap gap-3">
            {cat.options.map(opt => (
              <button
                key={opt.id}
                onClick={() => updateTrait(cat.id, opt.id)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${traits[cat.id] === opt.id ? 'bg-blue-600 text-white shadow-md' : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700'}`}
              >
                {opt.id}
              </button>
            ))}
          </div>
        </div>
      ))}

      {/* Colors for Hair/Clothing */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-3">
          <label className="text-sm font-semibold uppercase tracking-wider text-zinc-500">Hair Color</label>
          <div className="flex flex-wrap gap-2">
            {COLOR_PALETTES.hair.map(c => (
              <button
                key={c}
                onClick={() => updateTrait('hairColor', c)}
                className={`h-6 w-6 rounded-full border transition-all ${traits.hairColor === c ? 'border-white ring-2 ring-blue-500' : 'border-transparent'}`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <label className="text-sm font-semibold uppercase tracking-wider text-zinc-500">Clothing Color</label>
          <div className="flex flex-wrap gap-2">
            {COLOR_PALETTES.clothing.map(c => (
              <button
                key={c}
                onClick={() => updateTrait('clothingColor', c)}
                className={`h-6 w-6 rounded-full border transition-all ${traits.clothingColor === c ? 'border-white ring-2 ring-blue-500' : 'border-transparent'}`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={onSave}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-4 font-bold text-white transition-all hover:bg-blue-700 hover:shadow-lg active:scale-95"
      >
        <Save size={20} /> Save to Database
      </button>
    </div>
  );
}
