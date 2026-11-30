'use client';

interface ChessLightingProps {
  accentHex: string;
}

/**
 * Controlled manga-cinematic lighting rig:
 * - Soft ambient fill so dark charcoal pieces keep silhouette detail
 * - Single shadow-casting directional key light (modest 1024x1024 map)
 * - Cool rim light from behind Black's side to separate dark pieces from dark background
 * - Subtle theme-tinted rim accent
 */
export function ChessLighting({ accentHex }: ChessLightingProps) {
  return (
    <>
      <ambientLight intensity={0.48} color="#f3efe6" />

      <directionalLight
        position={[6.5, 10.5, 6.0]}
        intensity={1.75}
        color="#fffaf0"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={28}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-bias={-0.0004}
      />

      {/* Rim light behind rank 8 to carve out Black piece silhouettes */}
      <directionalLight position={[-5.5, 5.0, -7.5]} intensity={0.95} color="#dce3f5" />

      {/* Subtle theme-aware side kicker */}
      <pointLight position={[5.5, 2.8, -4.5]} intensity={3.2} distance={16} color={accentHex} />
    </>
  );
}
