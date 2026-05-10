import React, { useState } from 'react';
import styles from '../styles/Game.module.css';
import { useGameStore } from '../store/useGameStore';
import { networkManager } from '../store/networkManager';

export const Lobby: React.FC = () => {
  const { 
    mode, setMode, setMyPlayerId, 
    peerId, opponentConnected 
  } = useGameStore();
  const [joinCode, setJoinSection] = useState('');

  const handleHost = () => {
    setMode('host');
    setMyPlayerId(1);
    networkManager.initializeHost();
  };

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!joinCode.trim()) return;
    setMode('client');
    setMyPlayerId(2);
    networkManager.initializeClient(joinCode.trim());
  };

  const handleLocal = () => {
    setMode('local');
    setMyPlayerId(null);
  };

  const handleBack = () => {
    networkManager.cleanup();
    setMode(null);
  };

  if (mode === 'host' && !opponentConnected) {
    return (
      <div className={styles.lobby}>
        <h2>Hosting Game</h2>
        <div className={styles.hostInfo}>
          <p>Share this code with your friend:</p>
          <div className={styles.codeBox}>{peerId || 'Generating...'}</div>
          <p className={styles.connectionStatus}>Waiting for opponent to join...</p>
        </div>
        <button className={styles.backButton} onClick={handleBack}>Cancel</button>
      </div>
    );
  }

  if (mode === 'client' && !opponentConnected) {
    return (
      <div className={styles.lobby}>
        <h2>Joining Game</h2>
        <p className={styles.connectionStatus}>Connecting to host...</p>
        <button className={styles.backButton} onClick={handleBack}>Cancel</button>
      </div>
    );
  }

  return (
    <div className={styles.lobby}>
      <h2>Connect Four</h2>
      <button className={styles.lobbyButton} onClick={handleLocal}>
        Play Local (2 Players)
      </button>
      <button className={styles.lobbyButton} onClick={handleHost}>
        Host Online Game
      </button>
      
      <form onSubmit={handleJoin} className={styles.joinSection}>
        <input 
          type="text" 
          placeholder="Enter host code" 
          className={styles.input}
          value={joinCode}
          onChange={(e) => setJoinSection(e.target.value)}
        />
        <button type="submit" className={styles.lobbyButton}>
          Join Online Game
        </button>
      </form>
    </div>
  );
};
