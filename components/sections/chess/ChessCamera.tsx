'use client';

import { useRef, type MutableRefObject } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { evaluateCameraPose } from '@/lib/chess/camera-path';

interface ChessCameraProps {
  progressRef: MutableRefObject<number>;
  pointerRef: MutableRefObject<{ x: number; y: number; active: boolean }>;
  isCompact: boolean;
  pointerEnabled: boolean;
}

const TEMP_TARGET = new THREE.Vector3();
const TEMP_OFFSET = new THREE.Vector3();

/**
 * Scroll-authoritative perspective camera with bounded cursor-responsive orbit offset
 * (±4.5° horizontal, ±2.5° vertical) that smoothly returns to rest when pointer leaves.
 */
export function ChessCamera({
  progressRef,
  pointerRef,
  isCompact,
  pointerEnabled,
}: ChessCameraProps) {
  const { camera } = useThree();
  const smoothPointer = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    const pose = evaluateCameraPose(progressRef.current, isCompact);

    const targetPx = pointerEnabled && pointerRef.current.active ? pointerRef.current.x : 0;
    const targetPy = pointerEnabled && pointerRef.current.active ? pointerRef.current.y : 0;

    const lerpFactor = 1 - Math.exp(-Math.min(delta, 0.05) * 7.5);
    smoothPointer.current.x += (targetPx - smoothPointer.current.x) * lerpFactor;
    smoothPointer.current.y += (targetPy - smoothPointer.current.y) * lerpFactor;

    const basePos = TEMP_OFFSET.set(pose.position[0], pose.position[1], pose.position[2]);
    const target = TEMP_TARGET.set(pose.target[0], pose.target[1], pose.target[2]);

    if (pointerEnabled) {
      // Bounded spherical-like offset around target: ~4.5 deg H, ~2.5 deg V
      const rel = basePos.clone().sub(target);
      const yaw = -smoothPointer.current.x * THREE.MathUtils.degToRad(4.5);
      const pitch = smoothPointer.current.y * THREE.MathUtils.degToRad(2.5);

      rel.applyAxisAngle(THREE.Object3D.DEFAULT_UP, yaw);
      const rightAxis = new THREE.Vector3()
        .crossVectors(rel, THREE.Object3D.DEFAULT_UP)
        .normalize();
      rel.applyAxisAngle(rightAxis, pitch);

      // Keep camera safely above the board plane
      const nextPos = target.clone().add(rel);
      nextPos.y = Math.max(1.4, nextPos.y);
      camera.position.copy(nextPos);
    } else {
      camera.position.copy(basePos);
    }

    camera.lookAt(target);

    if (camera instanceof THREE.PerspectiveCamera && Math.abs(camera.fov - pose.fov) > 0.05) {
      camera.fov = pose.fov;
      camera.updateProjectionMatrix();
    }

    // Keep invalidating only while pointer interpolation is still settling
    const dx = Math.abs(targetPx - smoothPointer.current.x);
    const dy = Math.abs(targetPy - smoothPointer.current.y);
    if (dx > 0.001 || dy > 0.001) {
      state.invalidate();
    }
  });

  return null;
}
