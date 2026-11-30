import * as THREE from 'three';

export interface ChessMaterialSet {
  toonGradient: THREE.DataTexture;
  whitePiece: THREE.MeshToonMaterial;
  blackPiece: THREE.MeshToonMaterial;
  lightSquare: THREE.MeshToonMaterial;
  darkSquare: THREE.MeshToonMaterial;
  boardFrame: THREE.MeshStandardMaterial;
  boardAccentTrim: THREE.MeshBasicMaterial;
  highlightFrom: THREE.MeshBasicMaterial;
  highlightTo: THREE.MeshBasicMaterial;
  highlightCheck: THREE.MeshBasicMaterial;
}

/**
 * Creates a crisp 4-band manga cel-shading gradient texture for MeshToonMaterial.
 */
function createMangaGradientMap(): THREE.DataTexture {
  const colors = new Uint8Array([
    68, 68, 72, 255,
    132, 132, 138, 255,
    205, 205, 210, 255,
    255, 255, 255, 255,
  ]);
  const tex = new THREE.DataTexture(colors, 4, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

export function createChessMaterialSet(accentHex: string): ChessMaterialSet {
  const toonGradient = createMangaGradientMap();
  const accentColor = new THREE.Color(accentHex || '#ee3b47');

  return {
    toonGradient,
    whitePiece: new THREE.MeshToonMaterial({
      color: new THREE.Color('#ece7dc'),
      gradientMap: toonGradient,
      transparent: true,
      opacity: 1,
    }),
    blackPiece: new THREE.MeshToonMaterial({
      color: new THREE.Color('#222227'),
      gradientMap: toonGradient,
      transparent: true,
      opacity: 1,
    }),
    lightSquare: new THREE.MeshToonMaterial({
      color: new THREE.Color('#dcd5c6'),
      gradientMap: toonGradient,
    }),
    darkSquare: new THREE.MeshToonMaterial({
      color: new THREE.Color('#18181c'),
      gradientMap: toonGradient,
    }),
    boardFrame: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#0c0c0f'),
      roughness: 0.88,
      metalness: 0.06,
    }),
    boardAccentTrim: new THREE.MeshBasicMaterial({
      color: accentColor.clone(),
      transparent: true,
      opacity: 0.55,
    }),
    highlightFrom: new THREE.MeshBasicMaterial({
      color: accentColor.clone(),
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
    }),
    highlightTo: new THREE.MeshBasicMaterial({
      color: accentColor.clone(),
      transparent: true,
      opacity: 0.56,
      depthWrite: false,
    }),
    highlightCheck: new THREE.MeshBasicMaterial({
      color: new THREE.Color('#ff3b47'),
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    }),
  };
}

export function updateMaterialSetAccent(set: ChessMaterialSet, accentHex: string): void {
  const c = new THREE.Color(accentHex || '#ee3b47');
  set.boardAccentTrim.color.copy(c);
  set.highlightFrom.color.copy(c);
  set.highlightTo.color.copy(c);
}

export function disposeChessMaterialSet(set: ChessMaterialSet): void {
  set.toonGradient.dispose();
  set.whitePiece.dispose();
  set.blackPiece.dispose();
  set.lightSquare.dispose();
  set.darkSquare.dispose();
  set.boardFrame.dispose();
  set.boardAccentTrim.dispose();
  set.highlightFrom.dispose();
  set.highlightTo.dispose();
  set.highlightCheck.dispose();
}
