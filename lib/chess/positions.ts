import type {
  ActId,
  BoardSnapshot,
  ChessMoveRecord,
  ChessPieceIdentity,
  PieceColor,
  PieceSnapshotState,
  PieceType,
  SquareName,
} from './types';

export const INITIAL_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

const BACK_RANK_TYPES: readonly PieceType[] = ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'];
const FILE_CHARS = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'] as const;

function createInitialPieces(): ChessPieceIdentity[] {
  const pieces: ChessPieceIdentity[] = [];

  for (let fileIdx = 0; fileIdx < 8; fileIdx++) {
    const file = FILE_CHARS[fileIdx];
    const backType = BACK_RANK_TYPES[fileIdx];

    pieces.push({
      id: `w-${backType}-${file}1`,
      type: backType,
      color: 'w',
      initialSquare: `${file}1` as SquareName,
    });
    pieces.push({
      id: `w-p-${file}2`,
      type: 'p',
      color: 'w',
      initialSquare: `${file}2` as SquareName,
    });
    pieces.push({
      id: `b-p-${file}7`,
      type: 'p',
      color: 'b',
      initialSquare: `${file}7` as SquareName,
    });
    pieces.push({
      id: `b-${backType}-${file}8`,
      type: backType,
      color: 'b',
      initialSquare: `${file}8` as SquareName,
    });
  }

  return pieces;
}

export const INITIAL_PIECES: readonly ChessPieceIdentity[] = createInitialPieces();

interface RawValidatedMove {
  ply: number;
  moveNumber: number;
  san: string;
  uci: string;
  color: PieceColor;
  piece: PieceType;
  from: SquareName;
  to: SquareName;
  capturedType: PieceType | null;
  isCheck: boolean;
  isCheckmate: boolean;
  actId: ActId;
  fen: string;
  annotation?: string;
}

const VALIDATED_RAW_MOVES: readonly RawValidatedMove[] = [
  {
    ply: 1,
    moveNumber: 1,
    san: 'e4',
    uci: 'e2e4',
    color: 'w',
    piece: 'p',
    from: 'e2',
    to: 'e4',
    capturedType: null,
    isCheck: false,
    isCheckmate: false,
    actId: 2,
    fen: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1',
  },
  {
    ply: 2,
    moveNumber: 1,
    san: 'e5',
    uci: 'e7e5',
    color: 'b',
    piece: 'p',
    from: 'e7',
    to: 'e5',
    capturedType: null,
    isCheck: false,
    isCheckmate: false,
    actId: 2,
    fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
  },
  {
    ply: 3,
    moveNumber: 2,
    san: 'Nf3',
    uci: 'g1f3',
    color: 'w',
    piece: 'n',
    from: 'g1',
    to: 'f3',
    capturedType: null,
    isCheck: false,
    isCheckmate: false,
    actId: 2,
    fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2',
  },
  {
    ply: 4,
    moveNumber: 2,
    san: 'Nc6',
    uci: 'b8c6',
    color: 'b',
    piece: 'n',
    from: 'b8',
    to: 'c6',
    capturedType: null,
    isCheck: false,
    isCheckmate: false,
    actId: 2,
    fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
  },
  {
    ply: 5,
    moveNumber: 3,
    san: 'Bc4',
    uci: 'f1c4',
    color: 'w',
    piece: 'b',
    from: 'f1',
    to: 'c4',
    capturedType: null,
    isCheck: false,
    isCheckmate: false,
    actId: 3,
    fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3',
  },
  {
    ply: 6,
    moveNumber: 3,
    san: 'd6',
    uci: 'd7d6',
    color: 'b',
    piece: 'p',
    from: 'd7',
    to: 'd6',
    capturedType: null,
    isCheck: false,
    isCheckmate: false,
    actId: 3,
    fen: 'r1bqkbnr/ppp2ppp/2np4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4',
  },
  {
    ply: 7,
    moveNumber: 4,
    san: 'Nc3',
    uci: 'b1c3',
    color: 'w',
    piece: 'n',
    from: 'b1',
    to: 'c3',
    capturedType: null,
    isCheck: false,
    isCheckmate: false,
    actId: 3,
    fen: 'r1bqkbnr/ppp2ppp/2np4/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq - 1 4',
  },
  {
    ply: 8,
    moveNumber: 4,
    san: 'Bg4',
    uci: 'c8g4',
    color: 'b',
    piece: 'b',
    from: 'c8',
    to: 'g4',
    capturedType: null,
    isCheck: false,
    isCheckmate: false,
    actId: 3,
    fen: 'r2qkbnr/ppp2ppp/2np4/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 2 5',
    annotation: 'Pins Nf3 to the Queen',
  },
  {
    ply: 9,
    moveNumber: 5,
    san: 'h3',
    uci: 'h2h3',
    color: 'w',
    piece: 'p',
    from: 'h2',
    to: 'h3',
    capturedType: null,
    isCheck: false,
    isCheckmate: false,
    actId: 4,
    fen: 'r2qkbnr/ppp2ppp/2np4/4p3/2B1P1b1/2N2N1P/PPPP1PP1/R1BQK2R b KQkq - 0 5',
  },
  {
    ply: 10,
    moveNumber: 5,
    san: 'Bh5',
    uci: 'g4h5',
    color: 'b',
    piece: 'b',
    from: 'g4',
    to: 'h5',
    capturedType: null,
    isCheck: false,
    isCheckmate: false,
    actId: 4,
    fen: 'r2qkbnr/ppp2ppp/2np4/4p2b/2B1P3/2N2N1P/PPPP1PP1/R1BQK2R w KQkq - 1 6',
  },
  {
    ply: 11,
    moveNumber: 6,
    san: 'Nxe5',
    uci: 'f3e5',
    color: 'w',
    piece: 'n',
    from: 'f3',
    to: 'e5',
    capturedType: 'p',
    isCheck: false,
    isCheckmate: false,
    actId: 4,
    fen: 'r2qkbnr/ppp2ppp/2np4/4N2b/2B1P3/2N4P/PPPP1PP1/R1BQK2R b KQkq - 0 6',
    annotation: 'Queen sacrifice',
  },
  {
    ply: 12,
    moveNumber: 6,
    san: 'Bxd1',
    uci: 'h5d1',
    color: 'b',
    piece: 'b',
    from: 'h5',
    to: 'd1',
    capturedType: 'q',
    isCheck: false,
    isCheckmate: false,
    actId: 5,
    fen: 'r2qkbnr/ppp2ppp/2np4/4N3/2B1P3/2N4P/PPPP1PP1/R1BbK2R w KQkq - 0 7',
    annotation: 'White Queen captured',
  },
  {
    ply: 13,
    moveNumber: 7,
    san: 'Bxf7+',
    uci: 'c4f7',
    color: 'w',
    piece: 'b',
    from: 'c4',
    to: 'f7',
    capturedType: 'p',
    isCheck: true,
    isCheckmate: false,
    actId: 5,
    fen: 'r2qkbnr/ppp2Bpp/2np4/4N3/4P3/2N4P/PPPP1PP1/R1BbK2R b KQkq - 0 7',
    annotation: 'Check — only Ke7 is legal',
  },
  {
    ply: 14,
    moveNumber: 7,
    san: 'Ke7',
    uci: 'e8e7',
    color: 'b',
    piece: 'k',
    from: 'e8',
    to: 'e7',
    capturedType: null,
    isCheck: false,
    isCheckmate: false,
    actId: 5,
    fen: 'r2q1bnr/ppp1kBpp/2np4/4N3/4P3/2N4P/PPPP1PP1/R1BbK2R w KQ - 1 8',
  },
  {
    ply: 15,
    moveNumber: 8,
    san: 'Nd5#',
    uci: 'c3d5',
    color: 'w',
    piece: 'n',
    from: 'c3',
    to: 'd5',
    capturedType: null,
    isCheck: true,
    isCheckmate: true,
    actId: 5,
    fen: 'r2q1bnr/ppp1kBpp/2np4/3NN3/4P3/7P/PPPP1PP1/R1BbK2R b KQ - 2 8',
    annotation: 'Checkmate',
  },
];

function buildCanonicalData(): {
  moves: ChessMoveRecord[];
  snapshots: BoardSnapshot[];
} {
  const initialState: Record<string, PieceSnapshotState> = {};
  for (const p of INITIAL_PIECES) {
    initialState[p.id] = {
      id: p.id,
      type: p.type,
      color: p.color,
      square: p.initialSquare,
      alive: true,
    };
  }

  const snapshots: BoardSnapshot[] = [
    {
      ply: 0,
      fen: INITIAL_FEN,
      pieces: initialState,
      lastMove: null,
      isCheck: false,
      isCheckmate: false,
    },
  ];

  const moves: ChessMoveRecord[] = [];
  let currentPieces = initialState;

  for (const raw of VALIDATED_RAW_MOVES) {
    const nextPieces: Record<string, PieceSnapshotState> = {};
    for (const [id, st] of Object.entries(currentPieces)) {
      nextPieces[id] = { ...st };
    }

    const mover = Object.values(nextPieces).find(
      (p) => p.alive && p.square === raw.from && p.color === raw.color
    );
    if (!mover) {
      throw new Error(`Missing mover at ${raw.from} for ply ${raw.ply} (${raw.san})`);
    }

    const captured = Object.values(nextPieces).find(
      (p) => p.alive && p.square === raw.to && p.color !== raw.color
    );

    if (captured) {
      captured.alive = false;
    }
    mover.square = raw.to;

    const record: ChessMoveRecord = {
      ply: raw.ply,
      moveNumber: raw.moveNumber,
      san: raw.san,
      uci: raw.uci,
      color: raw.color,
      piece: raw.piece,
      from: raw.from,
      to: raw.to,
      movingPieceId: mover.id,
      capturedPieceId: captured ? captured.id : null,
      capturedType: raw.capturedType,
      isCheck: raw.isCheck,
      isCheckmate: raw.isCheckmate,
      actId: raw.actId,
      annotation: raw.annotation,
    };

    moves.push(record);
    snapshots.push({
      ply: raw.ply,
      fen: raw.fen,
      pieces: nextPieces,
      lastMove: record,
      isCheck: raw.isCheck,
      isCheckmate: raw.isCheckmate,
    });
    currentPieces = nextPieces;
  }

  return { moves, snapshots };
}

const CANONICAL = buildCanonicalData();

export const CHESS_MOVES: readonly ChessMoveRecord[] = CANONICAL.moves;
export const BOARD_SNAPSHOTS: readonly BoardSnapshot[] = CANONICAL.snapshots;
