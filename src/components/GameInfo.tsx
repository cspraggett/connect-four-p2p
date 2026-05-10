import React from 'react';
import styles from '../styles/Game.module.css';
import { useGameStore } from '../store/useGameStore';

export const GameInfo: React.FC = () => {
  const { currentPlayer, winner, isGameOver, resetGame } = useGameStore();

  const statusText = winner === 'draw' 
    ? "It's a Draw!" 
    : winner 
    ? `Player ${winner} Wins!` 
    : `Player ${currentPlayer}'s Turn`;

  return (
    <div className={styles.gameInfo}>
      <div className={`${styles.status} ${isGameOver ? styles.gameOver : ''}`}>
        {!winner && winner !== 'draw' && (
          <div className={`${styles.playerIndicator} ${currentPlayer === 1 ? styles.player1 : styles.player2}`} />
        )}
        {statusText}
      </div>
      <button className={styles.resetButton} onClick={() => resetGame()}>
        Restart Game
      </button>
    </div>
  );
};
