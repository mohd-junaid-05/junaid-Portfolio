import { squareToWorld } from './coordinates';
import { BOARD_SNAPSHOTS, CHESS_MOVES } from './positions';
import type {
  ActId,
  ChessMoveRecord,
  ChessTimelineFrame,
  NarrativeAct,
  PieceVisualTransform,
  SquareName,
} from './types';

export const NARRATIVE_ACTS: readonly NarrativeAct[] = [
  {
    id: 1,
    code: 'ACT 01',
    label: 'Arrival',
    caption: 'The board is set. Thirty-two pieces, infinite branches.',
    startProgress: 0,
    endProgress: 0.12,
  },
  {
    id: 2,
    code: 'ACT 02',
    label: 'Opening',
    caption: 'THE FIRST MOVE SETS EVERYTHING IN MOTION.',
    startProgress: 0.12,
    endProgress: 0.32,
  },
  {
    id: 3,
    code: 'ACT 03',
    label: 'Development',
    caption: 'POSITION BEFORE ACTION.',
    startProgress: 0.32,
    endProgress: 0.52,
  },
  {
    id: 4,
    code: 'ACT 04',
    label: 'Tactical Tension',
    caption: 'THINK BEYOND THE OBVIOUS.',
    startProgress: 0.52,
    endProgress: 0.72,
  },
  {
    id: 5,
    code: 'ACT 05',
    label: 'Decisive Move',
    caption: 'EVERY MOVE MATTERS.',
    startProgress: 0.72,
    endProgress: 0.9,
  },
  {
    id: 6,
    code: 'ACT 06',
    label: 'Closing',
    caption: 'Think ahead. Act deliberately.',
    startProgress: 0.9,
    endProgress: 1,
  },
];

interface MoveWindow {
  move: ChessMoveRecord;
  start: number;
  end: number;
}

/**
 * Maps each of the 15 half-moves to a deterministic normalized window inside [0.12, 0.89]:
 * - Act 02 (0.12–0.32): plies 1..4 (e4, e5, Nf3, Nc6)
 * - Act 03 (0.32–0.52): plies 5..8 (Bc4, d6, Nc3, Bg4)
 * - Act 04 (0.52–0.72): plies 9..11 (h3, Bh5, Nxe5)
 * - Act 05 (0.72–0.89): plies 12..15 (Bxd1, Bxf7+, Ke7, Nd5#)
 */
function buildMoveWindows(): MoveWindow[] {
  const actPlies: Record<ActId, { start: number; end: number; plies: number[] }> = {
    1: { start: 0, end: 0.12, plies: [] },
    2: { start: 0.12, end: 0.32, plies: [1, 2, 3, 4] },
    3: { start: 0.32, end: 0.52, plies: [5, 6, 7, 8] },
    4: { start: 0.52, end: 0.72, plies: [9, 10, 11] },
    5: { start: 0.72, end: 0.89, plies: [12, 13, 14, 15] },
    6: { start: 0.9, end: 1, plies: [] },
  };

  const windows: MoveWindow[] = [];
  for (const act of NARRATIVE_ACTS) {
    const spec = actPlies[act.id];
    const count = spec.plies.length;
    if (count === 0) continue;
    const span = (spec.end - spec.start) / count;
    spec.plies.forEach((ply, idx) => {
      const move = CHESS_MOVES[ply - 1];
      windows.push({
        move,
        start: spec.start + idx * span,
        end: spec.start + (idx + 1) * span,
      });
    });
  }
  return windows;
}

export const MOVE_WINDOWS: readonly MoveWindow[] = buildMoveWindows();

function clamp01(value: number): number {
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function resolveAct(progress: number): NarrativeAct {
  for (let i = NARRATIVE_ACTS.length - 1; i >= 0; i--) {
    if (progress >= NARRATIVE_ACTS[i].startProgress) {
      return NARRATIVE_ACTS[i];
    }
  }
  return NARRATIVE_ACTS[0];
}

/**
 * Pure deterministic evaluator: given any normalized progress p in [0, 1],
 * reconstructs exact piece positions, arcs, captures, highlights, and act metadata
 * from canonical snapshots without mutable state.
 */
export function evaluateChessTimeline(rawProgress: number): ChessTimelineFrame {
  const progress = clamp01(rawProgress);
  const act = resolveAct(progress);

  const boardReveal = clamp01(progress / 0.1);
  const closingFade = progress > 0.9 ? clamp01((progress - 0.9) / 0.1) : 0;
  const tacticalIntensity =
    progress < 0.5
      ? 0
      : progress <= 0.9
        ? clamp01((progress - 0.5) / 0.25)
        : 1 - closingFade;

  // Before Act 02: initial position (ply 0)
  if (progress < MOVE_WINDOWS[0].start) {
    const snap = BOARD_SNAPSHOTS[0];
    const pieces: PieceVisualTransform[] = Object.values(snap.pieces).map((p) => {
      const w = squareToWorld(p.square);
      return {
        id: p.id,
        type: p.type,
        color: p.color,
        x: w.x,
        y: w.y,
        z: w.z,
        opacity: 1,
        scale: 1,
        alive: true,
        isMoving: false,
        isCaptured: false,
      };
    });

    return {
      progress,
      act,
      currentPly: 0,
      activeMove: null,
      moveLocalProgress: 0,
      pieces,
      highlightFrom: null,
      highlightTo: null,
      highlightCheckSquare: null,
      isCheckmate: false,
      boardReveal,
      tacticalIntensity,
      closingFade,
    };
  }

  // After final move window (0.89..1.00): final checkmate position (ply 15)
  const lastWindow = MOVE_WINDOWS[MOVE_WINDOWS.length - 1];
  if (progress >= lastWindow.end) {
    const snap = BOARD_SNAPSHOTS[15];
    const pieces: PieceVisualTransform[] = Object.values(snap.pieces).map((p) => {
      const w = squareToWorld(p.square);
      return {
        id: p.id,
        type: p.type,
        color: p.color,
        x: w.x,
        y: w.y,
        z: w.z,
        opacity: p.alive ? 1 : 0,
        scale: p.alive ? 1 : 0.72,
        alive: p.alive,
        isMoving: false,
        isCaptured: !p.alive,
      };
    });

    return {
      progress,
      act,
      currentPly: 15,
      activeMove: lastWindow.move,
      moveLocalProgress: 1,
      pieces,
      highlightFrom: lastWindow.move.from,
      highlightTo: lastWindow.move.to,
      highlightCheckSquare: 'e7',
      isCheckmate: true,
      boardReveal: 1,
      tacticalIntensity,
      closingFade,
    };
  }

  // Inside an active move window
  let activeWin = MOVE_WINDOWS[0];
  for (const win of MOVE_WINDOWS) {
    if (progress >= win.start && progress < win.end) {
      activeWin = win;
      break;
    }
  }

  const rawLocal = clamp01((progress - activeWin.start) / (activeWin.end - activeWin.start));
  // Reserve 0.08..0.92 of each window for motion so pieces settle cleanly at both ends
  const motionT = clamp01((rawLocal - 0.08) / 0.84);
  const easedT = easeInOutCubic(motionT);

  const prevSnap = BOARD_SNAPSHOTS[activeWin.move.ply - 1];
  const fromWorld = squareToWorld(activeWin.move.from);
  const toWorld = squareToWorld(activeWin.move.to);

  const isKnight = activeWin.move.piece === 'n';
  const arcHeight = isKnight ? 0.92 : 0.24;
  const liftY = Math.sin(Math.PI * motionT) * arcHeight;

  const captureT =
    activeWin.move.capturedPieceId && motionT > 0.42
      ? clamp01((motionT - 0.42) / 0.45)
      : 0;

  const pieces: PieceVisualTransform[] = Object.values(prevSnap.pieces).map((p) => {
    if (p.id === activeWin.move.movingPieceId) {
      return {
        id: p.id,
        type: p.type,
        color: p.color,
        x: fromWorld.x + (toWorld.x - fromWorld.x) * easedT,
        y: liftY,
        z: fromWorld.z + (toWorld.z - fromWorld.z) * easedT,
        opacity: 1,
        scale: 1,
        alive: true,
        isMoving: motionT > 0 && motionT < 1,
        isCaptured: false,
      };
    }

    if (p.id === activeWin.move.capturedPieceId) {
      const w = squareToWorld(p.square);
      const alive = captureT < 1;
      return {
        id: p.id,
        type: p.type,
        color: p.color,
        x: w.x,
        y: -0.14 * captureT,
        z: w.z,
        opacity: 1 - captureT,
        scale: 1 - 0.28 * captureT,
        alive,
        isMoving: false,
        isCaptured: !alive,
      };
    }

    const w = squareToWorld(p.square);
    return {
      id: p.id,
      type: p.type,
      color: p.color,
      x: w.x,
      y: w.y,
      z: w.z,
      opacity: p.alive ? 1 : 0,
      scale: p.alive ? 1 : 0.72,
      alive: p.alive,
      isMoving: false,
      isCaptured: !p.alive,
    };
  });

  const settled = motionT >= 0.92;
  let highlightCheckSquare: SquareName | null = null;
  if (settled && activeWin.move.isCheck) {
    highlightCheckSquare = activeWin.move.ply === 13 ? 'e8' : 'e7';
  } else if (activeWin.move.ply === 14 && !settled) {
    highlightCheckSquare = 'e8';
  }

  return {
    progress,
    act,
    currentPly: settled ? activeWin.move.ply : activeWin.move.ply - 1,
    activeMove: activeWin.move,
    moveLocalProgress: motionT,
    pieces,
    highlightFrom: activeWin.move.from,
    highlightTo: activeWin.move.to,
    highlightCheckSquare,
    isCheckmate: settled && activeWin.move.isCheckmate,
    boardReveal,
    tacticalIntensity,
    closingFade,
  };
}
