import { BOARD_SNAPSHOTS } from '@/lib/chess/positions';
import { isLightSquare, squareToIndices } from '@/lib/chess/coordinates';
import type { PieceColor, PieceType, SquareName } from '@/lib/chess/types';

const PIECE_UNICODE: Record<PieceColor, Record<PieceType, string>> = {
  w: { k: '♔', q: '♕', r: '♖', b: '♗', n: '♘', p: '♙' },
  b: { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' },
};

/**
 * Accessible, zero-WebGL static manga chessboard fallback rendering the canonical
 * final checkmate position (`8. Nd5#`) from `BOARD_SNAPSHOTS[15]`.
 */
export function ChessFallback() {
  const finalSnap = BOARD_SNAPSHOTS[15];
  const pieceBySquare = new Map<SquareName, { type: PieceType; color: PieceColor }>();

  for (const p of Object.values(finalSnap.pieces)) {
    if (p.alive) {
      pieceBySquare.set(p.square, { type: p.type, color: p.color });
    }
  }

  const squares: Array<{
    square: SquareName;
    x: number;
    y: number;
    light: boolean;
    isFrom: boolean;
    isTo: boolean;
    isCheck: boolean;
  }> = [];

  const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'] as const;
  const ranks = ['8', '7', '6', '5', '4', '3', '2', '1'] as const;

  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const sq = `${files[col]}${ranks[row]}` as SquareName;
      const { file, rank } = squareToIndices(sq);
      squares.push({
        square: sq,
        x: col * 50,
        y: row * 50,
        light: isLightSquare(file, rank),
        isFrom: sq === 'c3',
        isTo: sq === 'd5',
        isCheck: sq === 'e7',
      });
    }
  }

  return (
    <div className="strategy__fallback" role="img" aria-label="Chessboard showing the final Légal Trap checkmate position after 8. Nd5#.">
      <svg
        viewBox="0 0 400 400"
        className="strategy__fallback-svg"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="0" y="0" width="400" height="400" fill="#0d0d10" stroke="var(--accent-hi)" strokeWidth="2" />
        {squares.map((sq) => {
          const piece = pieceBySquare.get(sq.square);
          return (
            <g key={sq.square}>
              <rect
                x={sq.x}
                y={sq.y}
                width="50"
                height="50"
                fill={sq.light ? '#d9d2c3' : '#1b1b20'}
              />
              {sq.isFrom && (
                <rect
                  x={sq.x}
                  y={sq.y}
                  width="50"
                  height="50"
                  fill="var(--accent-hi)"
                  fillOpacity="0.24"
                />
              )}
              {sq.isTo && (
                <rect
                  x={sq.x}
                  y={sq.y}
                  width="50"
                  height="50"
                  fill="var(--accent-hi)"
                  fillOpacity="0.5"
                />
              )}
              {sq.isCheck && (
                <circle
                  cx={sq.x + 25}
                  cy={sq.y + 25}
                  r="20"
                  fill="none"
                  stroke="#ff3b47"
                  strokeWidth="3"
                />
              )}
              {piece && (
                <text
                  x={sq.x + 25}
                  y={sq.y + 34}
                  textAnchor="middle"
                  fontSize="30"
                  fill={piece.color === 'w' ? '#f6f1e6' : '#0a0a0a'}
                  stroke={piece.color === 'w' ? '#0a0a0a' : '#f6f1e6'}
                  strokeWidth={piece.color === 'w' ? '1.1' : '0.8'}
                >
                  {PIECE_UNICODE[piece.color][piece.type]}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
