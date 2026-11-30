export type PieceColor = 'w' | 'b';

export type PieceType = 'k' | 'q' | 'r' | 'b' | 'n' | 'p';

export type FileChar = 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g' | 'h';
export type RankChar = '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8';
export type SquareName = `${FileChar}${RankChar}`;

export type ActId = 1 | 2 | 3 | 4 | 5 | 6;

export interface ChessPieceIdentity {
  id: string;
  type: PieceType;
  color: PieceColor;
  initialSquare: SquareName;
}

export interface PieceSnapshotState {
  id: string;
  type: PieceType;
  color: PieceColor;
  square: SquareName;
  alive: boolean;
}

export interface ChessMoveRecord {
  ply: number;
  moveNumber: number;
  san: string;
  uci: string;
  color: PieceColor;
  piece: PieceType;
  from: SquareName;
  to: SquareName;
  movingPieceId: string;
  capturedPieceId: string | null;
  capturedType: PieceType | null;
  isCheck: boolean;
  isCheckmate: boolean;
  actId: ActId;
  annotation?: string;
}

export interface BoardSnapshot {
  ply: number;
  fen: string;
  pieces: Record<string, PieceSnapshotState>;
  lastMove: ChessMoveRecord | null;
  isCheck: boolean;
  isCheckmate: boolean;
}

export interface NarrativeAct {
  id: ActId;
  code: string;
  label: string;
  caption: string;
  startProgress: number;
  endProgress: number;
}

export interface PieceVisualTransform {
  id: string;
  type: PieceType;
  color: PieceColor;
  x: number;
  y: number;
  z: number;
  opacity: number;
  scale: number;
  alive: boolean;
  isMoving: boolean;
  isCaptured: boolean;
}

export interface ChessTimelineFrame {
  progress: number;
  act: NarrativeAct;
  currentPly: number;
  activeMove: ChessMoveRecord | null;
  moveLocalProgress: number;
  pieces: PieceVisualTransform[];
  highlightFrom: SquareName | null;
  highlightTo: SquareName | null;
  highlightCheckSquare: SquareName | null;
  isCheckmate: boolean;
  boardReveal: number;
  tacticalIntensity: number;
  closingFade: number;
}
