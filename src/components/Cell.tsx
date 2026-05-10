import React from 'react';
import styles from '../styles/Game.module.css';
import type { CellValue } from '../utils/gameLogic';

interface CellProps {
  value: CellValue;
}

export const Cell: React.FC<CellProps> = ({ value }) => {
  return (
    <div className={styles.cell}>
      {value !== null && (
        <div 
          className={`${styles.token} ${value === 1 ? styles.player1 : styles.player2}`} 
        />
      )}
    </div>
  );
};
