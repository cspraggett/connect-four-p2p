import React from 'react';
import styles from '../styles/Game.module.css';
import { useGameStore } from '../store/useGameStore';
import { Cell } from './Cell';
import { COLS } from '../utils/gameLogic';

export const Board: React.FC = () => {
  const { board, dropToken, isGameOver } = useGameStore();

  return (
    <div className={styles.board}>
      {Array.from({ length: COLS }).map((_, colIndex) => (
        <div 
          key={colIndex} 
          className={styles.columnWrapper}
          onClick={() => !isGameOver && dropToken(colIndex)}
        >
          {board.map((row, rowIndex) => (
            <Cell key={`${rowIndex}-${colIndex}`} value={row[colIndex]} />
          ))}
        </div>
      ))}
    </div>
  );
};
