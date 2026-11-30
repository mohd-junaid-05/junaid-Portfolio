'use client';

import { useMemo } from 'react';
import {
  BOARD_RIM_WIDTH,
  BOARD_SIZE,
  BOARD_THICKNESS,
  isLightSquare,
  SQUARE_SIZE,
} from '@/lib/chess/coordinates';
import type { ChessMaterialSet } from '@/lib/chess/materials';

interface ChessBoardProps {
  materials: ChessMaterialSet;
}

export function ChessBoard({ materials }: ChessBoardProps) {
  const squares = useMemo(() => {
    const list: Array<{ key: string; x: number; z: number; light: boolean }> = [];
    for (let rank = 0; rank < 8; rank++) {
      for (let file = 0; file < 8; file++) {
        list.push({
          key: `${file}-${rank}`,
          x: (file - 3.5) * SQUARE_SIZE,
          z: (3.5 - rank) * SQUARE_SIZE,
          light: isLightSquare(file, rank),
        });
      }
    }
    return list;
  }, []);

  const outerSize = BOARD_SIZE + BOARD_RIM_WIDTH * 2;
  const trimSize = BOARD_SIZE + 0.08;

  return (
    <group name="chess-board">
      {/* Main board base */}
      <mesh
        position={[0, -BOARD_THICKNESS / 2 - 0.01, 0]}
        receiveShadow
        material={materials.boardFrame}
      >
        <boxGeometry args={[outerSize, BOARD_THICKNESS, outerSize]} />
      </mesh>

      {/* Subtle theme-accented hairline trim around the 8x8 grid perimeter */}
      <mesh position={[0, -0.022, 0]} material={materials.boardAccentTrim}>
        <boxGeometry args={[trimSize, 0.024, trimSize]} />
      </mesh>

      {/* Exactly 64 alternating squares; h1 (file 7, rank 0) is light */}
      {squares.map((sq) => (
        <mesh
          key={sq.key}
          position={[sq.x, -0.015, sq.z]}
          receiveShadow
          material={sq.light ? materials.lightSquare : materials.darkSquare}
        >
          <boxGeometry args={[SQUARE_SIZE * 0.992, 0.03, SQUARE_SIZE * 0.992]} />
        </mesh>
      ))}
    </group>
  );
}
