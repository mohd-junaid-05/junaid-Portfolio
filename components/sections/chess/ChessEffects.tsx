'use client';

import { useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SQUARE_SIZE, squareToWorld } from '@/lib/chess/coordinates';
import type { ChessMaterialSet } from '@/lib/chess/materials';
import { evaluateChessTimeline } from '@/lib/chess/timeline';

interface ChessEffectsProps {
  progressRef: MutableRefObject<number>;
  materials: ChessMaterialSet;
}

/**
 * Deterministic square highlights (origin, destination, check) and subtle tactical ring.
 */
export function ChessEffects({ progressRef, materials }: ChessEffectsProps) {
  const fromRef = useRef<THREE.Mesh | null>(null);
  const toRef = useRef<THREE.Mesh | null>(null);
  const checkRef = useRef<THREE.Mesh | null>(null);

  useFrame(() => {
    const frame = evaluateChessTimeline(progressRef.current);

    if (fromRef.current) {
      if (frame.highlightFrom) {
        const w = squareToWorld(frame.highlightFrom);
        fromRef.current.visible = true;
        fromRef.current.position.set(w.x, 0.004, w.z);
      } else {
        fromRef.current.visible = false;
      }
    }

    if (toRef.current) {
      if (frame.highlightTo) {
        const w = squareToWorld(frame.highlightTo);
        toRef.current.visible = true;
        toRef.current.position.set(w.x, 0.006, w.z);
      } else {
        toRef.current.visible = false;
      }
    }

    if (checkRef.current) {
      if (frame.highlightCheckSquare) {
        const w = squareToWorld(frame.highlightCheckSquare);
        checkRef.current.visible = true;
        checkRef.current.position.set(w.x, 0.008, w.z);
      } else {
        checkRef.current.visible = false;
      }
    }
  });

  return (
    <group name="chess-effects">
      <mesh
        ref={fromRef}
        visible={false}
        rotation={[-Math.PI / 2, 0, 0]}
        material={materials.highlightFrom}
      >
        <planeGeometry args={[SQUARE_SIZE * 0.94, SQUARE_SIZE * 0.94]} />
      </mesh>

      <mesh
        ref={toRef}
        visible={false}
        rotation={[-Math.PI / 2, 0, 0]}
        material={materials.highlightTo}
      >
        <planeGeometry args={[SQUARE_SIZE * 0.94, SQUARE_SIZE * 0.94]} />
      </mesh>

      <mesh
        ref={checkRef}
        visible={false}
        rotation={[-Math.PI / 2, 0, 0]}
        material={materials.highlightCheck}
      >
        <ringGeometry args={[SQUARE_SIZE * 0.34, SQUARE_SIZE * 0.48, 24]} />
      </mesh>
    </group>
  );
}
