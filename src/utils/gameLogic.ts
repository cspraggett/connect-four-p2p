export const ROWS = 6;
export const COLS = 7;

export type Player = 1 | 2;
export type CellValue = Player | null;
export type BoardState = CellValue[][];

export const createEmptyBoard = (): BoardState => {
  return Array.from({ length: ROWS }, () => Array(COLS).fill(null));
};

export const checkWinner = (board: BoardState): Player | 'draw' | null => {
  // Check horizontal
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c <= COLS - 4; c++) {
      const val = board[r][c];
      if (val && val === board[r][c + 1] && val === board[r][c + 2] && val === board[r][c + 3]) {
        return val;
      }
    }
  }

  // Check vertical
  for (let c = 0; c < COLS; c++) {
    for (let r = 0; r <= ROWS - 4; r++) {
      const val = board[r][c];
      if (val && val === board[r + 1][c] && val === board[r + 2][c] && val === board[r + 3][c]) {
        return val;
      }
    }
  }

  // Check diagonal (top-left to bottom-right)
  for (let r = 0; r <= ROWS - 4; r++) {
    for (let c = 0; c <= COLS - 4; c++) {
      const val = board[r][c];
      if (val && val === board[r + 1][c + 1] && val === board[r + 2][c + 2] && val === board[r + 3][c + 3]) {
        return val;
      }
    }
  }

  // Check diagonal (bottom-left to top-right)
  for (let r = 3; r < ROWS; r++) {
    for (let c = 0; c <= COLS - 4; c++) {
      const val = board[r][c];
      if (val && val === board[r - 1][c + 1] && val === board[r - 2][c + 2] && val === board[r - 3][c + 3]) {
        return val;
      }
    }
  }

  // Check for draw
  const isDraw = board.every(row => row.every(cell => cell !== null));
  if (isDraw) return 'draw';

  return null;
};

export const findLowestEmptyRow = (board: BoardState, col: number): number | null => {
  for (let r = ROWS - 1; r >= 0; r--) {
    if (board[r][col] === null) {
      return r;
    }
  }
  return null;
};
