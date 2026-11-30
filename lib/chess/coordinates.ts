import type { FileChar, RankChar, SquareName } from './types';

export const FILES: readonly FileChar[] = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
export const RANKS: readonly RankChar[] = ['1', '2', '3', '4', '5', '6', '7', '8'];

export const SQUARE_SIZE = 1;
export const BOARD_SIZE = SQUARE_SIZE * 8;
export const BOARD_THICKNESS = 0.28;
export const BOARD_RIM_WIDTH = 0.42;

export function squareToIndices(square: SquareName): { file: number; rank: number } {
  const file = square.charCodeAt(0) - 97; // 'a' = 0 .. 'h' = 7
  const rank = Number(square[1]) - 1; // '1' = 0 .. '8' = 7
  return { file, rank };
}

export function isLightSquare(file: number, rank: number): boolean {
  // h1 (file 7, rank 0) -> (7 + 0) % 2 === 1 -> light square
  // a1 (file 0, rank 0) -> (0 + 0) % 2 === 0 -> dark square
  return (file + rank) % 2 === 1;
}

/**
 * Maps algebraic chess coordinates (a1..h8) to 3D world space centered at (0, 0, 0).
 * Looking from White's side (+Z toward -Z):
 * - X: a (-3.5) -> h (+3.5)
 * - Z: 1 (+3.5) -> 8 (-3.5)
 * - Y: 0 at board top surface
 */
export function squareToWorld(square: SquareName): { x: number; y: number; z: number } {
  const { file, rank } = squareToIndices(square);
  return {
    x: (file - 3.5) * SQUARE_SIZE,
    y: 0,
    z: (3.5 - rank) * SQUARE_SIZE,
  };
}
