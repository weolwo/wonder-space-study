const BASE = import.meta.env.BASE_URL || './';
const withBase = (rel) => `${BASE.endsWith('/') ? BASE : `${BASE}/`}${rel}`;

export const ASSET_MANIFEST = Object.freeze({
  'gold.png': withBase('assets/textures/gold.png'),
  'rock.png': withBase('assets/textures/rock.png'),
  'sky.png': withBase('assets/textures/sky.png'),
  'storm.png': withBase('assets/textures/storm.png'),
  'trees.png': withBase('assets/textures/trees.png'),
  'port.gz': withBase('assets/model/port.gz'),
  'voyage.mp3': withBase('assets/audio/voyage.mp3'),
  'window.mp3': withBase('assets/audio/window.mp3'),
  'battle.mp3': withBase('assets/audio/battle.mp3'),
  'drawing.jpg': withBase('assets/art/drawing.jpg'),
  'ran.jpg': withBase('assets/art/ran.jpg'),
  'yi.jpg': withBase('assets/art/yi.jpg'),
});

export function getAssetUrl(name) {
  return ASSET_MANIFEST[name] || withBase(`assets/${name}`);
}

export function installAssetPack() {
  window.pack = { ...ASSET_MANIFEST };
  return window.pack;
}
