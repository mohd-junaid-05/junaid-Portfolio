'use client';

import { useEffect, useMemo, useState, type MutableRefObject } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import {
  createPieceGeometryMap,
  disposePieceGeometryMap,
} from '@/lib/chess/geometry';
import {
  createChessMaterialSet,
  disposeChessMaterialSet,
  updateMaterialSetAccent,
} from '@/lib/chess/materials';
import { ChessBoard } from './ChessBoard';
import { ChessCamera } from './ChessCamera';
import { ChessEffects } from './ChessEffects';
import { ChessLighting } from './ChessLighting';
import { ChessPieces } from './ChessPieces';

interface ChessSceneProps {
  progressRef: MutableRefObject<number>;
  pointerRef: MutableRefObject<{ x: number; y: number; active: boolean }>;
  invalidateRef: MutableRefObject<(() => void) | null>;
  isCompact: boolean;
  pointerEnabled: boolean;
}

function readActiveAccentHex(): string {
  if (typeof window === 'undefined') return '#ee3b47';
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue('--accent-hi')
    .trim();
  return raw || '#ee3b47';
}

function InvalidateBridge({
  invalidateRef,
}: {
  invalidateRef: MutableRefObject<(() => void) | null>;
}) {
  const { invalidate, gl } = useThree();

  useEffect(() => {
    invalidateRef.current = invalidate;
    invalidate();
    return () => {
      invalidateRef.current = null;
    };
  }, [invalidate, invalidateRef]);

  useEffect(() => {
    const dom = gl.domElement;
    const handleLost = (e: Event) => {
      e.preventDefault();
    };
    const handleRestored = () => {
      invalidate();
    };
    dom.addEventListener('webglcontextlost', handleLost, false);
    dom.addEventListener('webglcontextrestored', handleRestored, false);
    return () => {
      dom.removeEventListener('webglcontextlost', handleLost, false);
      dom.removeEventListener('webglcontextrestored', handleRestored, false);
    };
  }, [gl, invalidate]);

  return null;
}

export default function ChessScene({
  progressRef,
  pointerRef,
  invalidateRef,
  isCompact,
  pointerEnabled,
}: ChessSceneProps) {
  const [accentHex, setAccentHex] = useState<string>(() => readActiveAccentHex());

  const geometries = useMemo(() => createPieceGeometryMap(), []);
  const materials = useMemo(() => createChessMaterialSet(accentHex), []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    return () => {
      disposePieceGeometryMap(geometries);
      disposeChessMaterialSet(materials);
    };
  }, [geometries, materials]);

  useEffect(() => {
    const syncTheme = () => {
      const next = readActiveAccentHex();
      setAccentHex(next);
      updateMaterialSetAccent(materials, next);
      invalidateRef.current?.();
    };

    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => observer.disconnect();
  }, [materials, invalidateRef]);

  return (
    <Canvas
      frameloop="demand"
      dpr={isCompact ? [1, 1.25] : [1, 1.5]}
      shadows
      camera={{ fov: isCompact ? 40 : 36, near: 0.2, far: 60, position: [5.4, 2.35, 7.6] }}
      gl={{
        antialias: true,
        alpha: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
      }}
      onCreated={({ gl }) => {
        gl.shadowMap.enabled = true;
        gl.shadowMap.type = THREE.PCFSoftShadowMap;
      }}
      aria-hidden="true"
      className="strategy__canvas"
    >
      <InvalidateBridge invalidateRef={invalidateRef} />
      <ChessCamera
        progressRef={progressRef}
        pointerRef={pointerRef}
        isCompact={isCompact}
        pointerEnabled={pointerEnabled}
      />
      <ChessLighting accentHex={accentHex} />
      <ChessBoard materials={materials} />
      <ChessEffects progressRef={progressRef} materials={materials} />
      <ChessPieces
        progressRef={progressRef}
        geometries={geometries}
        materials={materials}
      />
    </Canvas>
  );
}
