import Peer from 'peerjs';
import type { DataConnection } from 'peerjs';
import { useGameStore } from './useGameStore';

class NetworkManager {
  private peer: Peer | null = null;
  private connection: DataConnection | null = null;

  initializeHost() {
    this.cleanup();
    this.peer = new Peer();

    this.peer.on('open', (id) => {
      useGameStore.getState().setPeerId(id);
    });

    this.peer.on('connection', (conn) => {
      if (this.connection) {
        conn.close();
        return;
      }
      this.setupConnection(conn);
    });
  }

  initializeClient(hostId: string) {
    this.cleanup();
    this.peer = new Peer();

    this.peer.on('open', () => {
      const conn = this.peer!.connect(hostId);
      this.setupConnection(conn);
    });
  }

  private setupConnection(conn: DataConnection) {
    this.connection = conn;

    conn.on('open', () => {
      useGameStore.getState().setOpponentConnected(true);
      
      // Wire up store to send moves
      useGameStore.getState().setOnMoveMade((col) => {
        this.connection?.send({ type: 'MOVE', col });
      });
      
      useGameStore.getState().setOnResetMade(() => {
        this.connection?.send({ type: 'RESET' });
      });
    });

    conn.on('data', (data: any) => {
      if (data.type === 'MOVE') {
        useGameStore.getState().dropToken(data.col, true);
      } else if (data.type === 'RESET') {
        useGameStore.getState().resetGame(true);
      }
    });

    conn.on('close', () => {
      this.handleDisconnect();
    });

    conn.on('error', () => {
      this.handleDisconnect();
    });
  }

  private handleDisconnect() {
    useGameStore.getState().setOpponentConnected(false);
    this.connection = null;
  }

  cleanup() {
    if (this.connection) {
      this.connection.close();
      this.connection = null;
    }
    if (this.peer) {
      this.peer.destroy();
      this.peer = null;
    }
    useGameStore.getState().setPeerId(null);
    useGameStore.getState().setOpponentConnected(false);
    useGameStore.getState().setOnMoveMade(null);
    useGameStore.getState().setOnResetMade(null);
  }
}

export const networkManager = new NetworkManager();
