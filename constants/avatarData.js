export const AVATAR_OPTIONS = {
  skin: [
    { id: 'light', color: '#FFDBAC' },
    { id: 'medium', color: '#E0AC69' },
    { id: 'dark', color: '#8D5524' },
    { id: 'warm', color: '#F1C27D' },
    { id: 'cool', color: '#BD9675' }
  ],
  face: [
    { id: 'round', path: 'M50 10C25 10 10 30 10 50C10 75 25 90 50 90C75 90 90 75 90 50C90 30 75 10 50 10Z' },
    { id: 'square', path: 'M50 10C30 10 15 20 15 45V65C15 80 30 90 50 90C70 90 85 80 85 65V45C85 20 70 10 50 10Z' },
    { id: 'oval', path: 'M50 10C20 10 15 35 15 50C15 75 30 90 50 90C70 90 85 75 85 50C85 35 80 10 50 10Z' }
  ],
  eyes: [
    { id: 'normal', left: 'M35 45A3 3 0 1 1 34.9 45Z', right: 'M65 45A3 3 0 1 1 64.9 45Z' },
    { id: 'happy', left: 'M30 48C30 45 40 45 40 48', right: 'M60 48C60 45 70 45 70 48' },
    { id: 'sleepy', left: 'M30 48L40 48', right: 'M60 48L70 48' },
    { id: 'cool', left: 'M28 42H42V48H28Z', right: 'M58 42H72V48H58Z', bridge: 'M42 45H58' }
  ],
  hair: [
    { id: 'bald', path: '' },
    { id: 'short', path: 'M10 45C10 20 25 10 50 10C75 10 90 20 90 45C90 40 85 35 80 35C70 35 60 45 50 45C40 45 30 35 20 35C15 35 10 40 10 45Z', color: '#442211' },
    { id: 'straight', path: 'M10 50C10 20 30 5 50 5C70 5 90 20 90 50V70C90 70 85 75 80 70V50C80 40 70 35 50 35C30 35 20 40 20 50V70C20 75 10 70 10 70V50Z', color: '#222222' },
    { id: 'pixie', path: 'M15 45C15 20 30 10 50 10C70 10 85 20 85 45L80 50C80 40 70 35 50 35C30 35 20 40 20 50L15 45Z', color: '#884422' },
    { id: 'spiky', path: 'M10 45L20 20L35 30L50 10L65 30L80 20L90 45C85 40 80 38 75 40C65 42 55 35 50 35C45 35 35 42 25 40C20 38 15 40 10 45Z', color: '#111111' }
  ],
  mouth: [
    { id: 'smile', path: 'M35 70C35 70 50 80 65 70' },
    { id: 'flat', path: 'M38 72H62' },
    { id: 'surprised', path: 'M50 78A5 5 0 1 1 49.9 78Z' },
    { id: 'open', path: 'M40 70C40 70 50 80 60 70L55 75H45L40 70Z' }
  ],
  clothing: [
    { id: 'tshirt', path: 'M10 100C10 85 25 80 50 80C75 80 90 85 90 100V120H10V100Z', color: '#3B82F6' },
    { id: 'hoodie', path: 'M10 100C10 80 30 75 50 75C70 75 90 80 90 100V120H10V100ZM35 75L50 85L65 75', color: '#EF4444' },
    { id: 'shirt', path: 'M10 100C10 85 25 80 50 80C75 80 90 85 90 100V120H10V100ZM40 80L50 95L60 80', color: '#10B981' }
  ]
};

export const COLOR_PALETTES = {
  hair: ['#000000', '#2C1B18', '#4B3024', '#825E4D', '#B55239', '#D69F7E', '#EDC9AF', '#FDF5E6', '#4A3728', '#D4AF37'],
  clothing: ['#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#6366F1', '#8B5CF6', '#EC4899', '#374151', '#9CA3AF', '#F3F4F6'],
};
