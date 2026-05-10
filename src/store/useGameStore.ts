import { create } from 'zustand';
import type { 
  BoardState, 
  Player, 
} from '../utils/gameLogic';
import {
  createEmptyBoard, 
  checkWinner, 
  findLowestEmptyRow 
} from '../utils/gameLogic';

export type GameMode = 'local' | 'host' | 'client' | null;

interface GameState {
  board: BoardState;
  currentPlayer: Player;
  winner: Player | 'draw' | null;
  isGameOver: boolean;
  
  // Multiplayer state
  mode: GameMode;
  myPlayerId: Player | null; // 1 for host, 2 for client, null for local
  peerId: string | null;
  opponentConnected: boolean;

  // Actions
  setMode: (mode: GameMode) => void;
  setMyPlayerId: (id: Player | null) => void;
  setPeerId: (id: string | null) => void;
  setOpponentConnected: (connected: boolean) => void;
  
  dropToken: (col: number, isRemote?: boolean) => void;
  resetGame: (isRemote?: boolean) => void;
  
  // Callback for broadcasting moves
  onMoveMade: ((col: number) => void) | null;
  onResetMade: (() => void) | null;
  setOnMoveMade: (callback: ((col: number) => void) | null) => void;
  setOnResetMade: (callback: (() => void) | null) => void;
}

export const useGameStore = create<GameState>((set) => ({
  board: createEmptyBoard(),
  currentPlayer: 1,
  winner: null,
  isGameOver: false,

  mode: null,
  myPlayerId: null,
  peerId: null,
  opponentConnected: false,

  onMoveMade: null,
  onResetMade: null,

  setMode: (mode) => set({ mode }),
  setMyPlayerId: (myPlayerId) => set({ myPlayerId }),
  setPeerId: (peerId) => set({ peerId }),
  setOpponentConnected: (opponentConnected) => set({ opponentConnected }),
  setOnMoveMade: (onMoveMade) => set({ onMoveMade }),
  setOnResetMade: (onResetMade) => set({ onResetMade }),

  dropToken: (col: number, isRemote = false) => set((state) => {
    if (state.isGameOver) return state;
    
    // In multiplayer, only allow moves on your turn unless it's a remote move
    if (state.mode !== 'local' && !isRemote && state.currentPlayer !== state.myPlayerId) {
      return state;
    }

    const row = findLowestEmptyRow(state.board, col);
    if (row === null) return state;

    const newBoard = state.board.map(r => [...r]);
    newBoard[row][col] = state.currentPlayer;

    const winner = checkWinner(newBoard);
    const isGameOver = winner !== null;
    const nextPlayer = state.currentPlayer === 1 ? 2 : 1;

    // Broadcast the move if it's a local move in multiplayer mode
    if (!isRemote && state.onMoveMade) {
      state.onMoveMade(col);
    }

    return {
      board: newBoard,
      currentPlayer: isGameOver ? state.currentPlayer : nextPlayer,
      winner,
      isGameOver,
    };
  }),

  resetGame: (isRemote = false) => set((state) => {
    if (!isRemote && state.onResetMade) {
      state.onResetMade();
    }
    return {
      board: createEmptyBoard(),
      currentPlayer: 1,
      winner: null,
      isGameOver: false,
    };
  }),
}));
