'use client';

import React from 'react';
import { AVATAR_OPTIONS } from '../constants/avatarData';

export default function AvatarSVG({ traits, size = 250, className = '' }) {
  const { skin, face, eyes, hair, mouth, clothing, hairColor, clothingColor } = traits;

  const skinColor = AVATAR_OPTIONS.skin.find(s => s.id === skin)?.color || '#FFDBAC';
  const facePath = AVATAR_OPTIONS.face.find(f => f.id === face)?.path || AVATAR_OPTIONS.face[0].path;
  const eyeOption = AVATAR_OPTIONS.eyes.find(e => e.id === eyes) || AVATAR_OPTIONS.eyes[0];
  const hairPath = AVATAR_OPTIONS.hair.find(h => h.id === hair)?.path || '';
  const mouthPath = AVATAR_OPTIONS.mouth.find(m => m.id === mouth)?.path || AVATAR_OPTIONS.mouth[0].path;
  const clothingOption = AVATAR_OPTIONS.clothing.find(c => c.id === clothing) || AVATAR_OPTIONS.clothing[0];

  return (
    <svg 
      viewBox="0 0 100 110" 
      width={size} 
      height={size} 
      className={`rounded-xl bg-gradient-to-br from-zinc-100 to-zinc-200 shadow-inner dark:from-zinc-800 dark:to-zinc-900 ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Clothing */}
      <path 
        d={clothingOption.path} 
        fill={clothingColor || clothingOption.color} 
      />

      {/* Face */}
      <path 
        d={facePath} 
        fill={skinColor} 
        stroke="#000" 
        strokeWidth="0.5" 
      />

      {/* Mouth */}
      <path 
        d={mouthPath} 
        fill="none" 
        stroke="#000" 
        strokeWidth="1.5" 
        strokeLinecap="round" 
      />

      {/* Eyes */}
      <g fill="#000">
        <path d={eyeOption.left} />
        <path d={eyeOption.right} />
        {eyeOption.bridge && <path d={eyeOption.bridge} fill="none" stroke="#000" strokeWidth="1" />}
      </g>

      {/* Hair */}
      {hairPath && (
        <path 
          d={hairPath} 
          fill={hairColor || '#000'} 
          stroke="#000" 
          strokeWidth="0.2" 
        />
      )}
    </svg>
  );
}
