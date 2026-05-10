import React from 'react';
import styles from './styles/Game.module.css';
import { Board } from './components/Board';
import { GameInfo } from './components/GameInfo';
import { Lobby } from './components/Lobby';
import { useGameStore } from './store/useGameStore';
import { networkManager } from './store/networkManager';

export const App: React.FC = () => {
  const { mode, opponentConnected, setMode } = useGameStore();

  const handleBackToLobby = () => {
    networkManager.cleanup();
    setMode(null);
  };

  const showGame = mode === 'local' || (mode !== null && opponentConnected);

  return (
    <div className={styles.gameContainer}>
      {!showGame ? (
        <Lobby />
      ) : (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <h1>Connect Four</h1>
            <button className={styles.backButton} onClick={handleBackToLobby}>
              Exit to Lobby
            </button>
          </div>
          <Board />
          <GameInfo />
          {mode !== 'local' && (
            <p className={styles.connectionStatus}>
              Online Session - Connected to Opponent
            </p>
          )}
        </>
      )}
    </div>
  );
};
