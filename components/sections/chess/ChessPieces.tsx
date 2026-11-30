'use client';

import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { PieceGeometryMap } from '@/lib/chess/geometry';
import type { ChessMaterialSet } from '@/lib/chess/materials';
import { INITIAL_PIECES } from '@/lib/chess/positions';
import { evaluateChessTimeline } from '@/lib/chess/timeline';

interface ChessPiecesProps {
  progressRef: MutableRefObject<number>;
  geometries: PieceGeometryMap;
  materials: ChessMaterialSet;
}

const CAPTURED_IDS = new Set(['b-p-e7', 'w-q-d1', 'b-p-f7']);

export function ChessPieces({ progressRef, geometries, materials }: ChessPiecesProps) {
  const meshRefs = useRef<Record<string, THREE.Mesh | null>>({});

  // Dedicated cloned materials only for the 3 capturable pieces so fade-out never affects others
  const capturableMaterials = useMemo(() => {
    const map: Record<string, THREE.MeshToonMaterial> = {};
    for (const piece of INITIAL_PIECES) {
      if (CAPTURED_IDS.has(piece.id)) {
        const base = piece.color === 'w' ? materials.whitePiece : materials.blackPiece;
        map[piece.id] = base.clone();
      }
    }
    return map;
  }, [materials]);

  useEffect(() => {
    return () => {
      Object.values(capturableMaterials).forEach((m) => m.dispose());
    };
  }, [capturableMaterials]);

  useFrame(() => {
    const frame = evaluateChessTimeline(progressRef.current);
    for (const p of frame.pieces) {
      const mesh = meshRefs.current[p.id];
      if (!mesh) continue;

      mesh.visible = p.alive && p.opacity > 0.01;
      if (!mesh.visible) continue;

      mesh.position.set(p.x, p.y, p.z);
      mesh.scale.setScalar(p.scale);

      const capMat = capturableMaterials[p.id];
      if (capMat) {
        capMat.opacity = p.opacity;
      }
    }
  });

  return (
    <group name="chess-pieces">
      {INITIAL_PIECES.map((piece) => {
        const mat =
          capturableMaterials[piece.id] ??
          (piece.color === 'w' ? materials.whitePiece : materials.blackPiece);
        // Knights face toward opponent: White (+Z -> -Z, rotateY Math.PI), Black (-Z -> +Z, 0)
        const rotY = piece.type === 'n' && piece.color === 'w' ? Math.PI : 0;

        return (
          <mesh
            key={piece.id}
            ref={(el) => {
              meshRefs.current[piece.id] = el;
            }}
            geometry={geometries[piece.type]}
            material={mat}
            rotation={[0, rotY, 0]}
            castShadow
            receiveShadow
          />
        );
      })}
    </group>
  );
}
