/**
 * WebSocket Service for Real-time Updates
 * Connects to backend Socket.IO server for live game events
 */

import { io } from 'socket.io-client';

const WS_URL = process.env.REACT_APP_WS_URL || 'http://localhost:3000';

class WebSocketService {
  constructor() {
    this.socket = null;
    this.connected = false;
    this.listeners = new Map();
  }

  connect() {
    if (this.socket?.connected) {
      return this.socket;
    }

    this.socket = io(`${WS_URL}/events`, {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5,
    });

    this.socket.on('connect', () => {
      this.connected = true;
      console.log('✅ Connected to backend WebSocket');
    });

    this.socket.on('disconnect', () => {
      this.connected = false;
      console.log('❌ Disconnected from backend WebSocket');
    });

    this.socket.on('connect_error', (error) => {
      console.error('WebSocket connection error:', error);
    });

    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.connected = false;
    }
  }

  /**
   * Subscribe to a specific room for updates
   * @param {string} roomId - Room ID to subscribe to
   */
  subscribeToRoom(roomId) {
    if (!this.socket) this.connect();
    this.socket.emit('subscribe:room', { roomId });
    console.log(`📡 Subscribed to room ${roomId}`);
  }

  /**
   * Unsubscribe from a specific room
   * @param {string} roomId - Room ID to unsubscribe from
   */
  unsubscribeFromRoom(roomId) {
    if (!this.socket) return;
    this.socket.emit('unsubscribe:room', { roomId });
    console.log(`📴 Unsubscribed from room ${roomId}`);
  }

  /**
   * Subscribe to lobby for all room updates
   */
  subscribeToLobby() {
    if (!this.socket) this.connect();
    this.socket.emit('subscribe:lobby', {});
    console.log('📡 Subscribed to lobby');
  }

  /**
   * Unsubscribe from lobby
   */
  unsubscribeFromLobby() {
    if (!this.socket) return;
    this.socket.emit('unsubscribe:lobby', {});
    console.log('📴 Unsubscribed from lobby');
  }

  /**
   * Listen to room created events
   * @param {Function} callback - Callback function (data) => void
   */
  onRoomCreated(callback) {
    if (!this.socket) this.connect();
    this.socket.on('room:created', callback);
    this.listeners.set('room:created', callback);
  }

  /**
   * Listen to player joined events
   * @param {Function} callback - Callback function (data) => void
   */
  onPlayerJoined(callback) {
    if (!this.socket) this.connect();
    this.socket.on('room:player-joined', callback);
    this.listeners.set('room:player-joined', callback);
  }

  /**
   * Listen to game started events
   * @param {Function} callback - Callback function (data) => void
   */
  onGameStarted(callback) {
    if (!this.socket) this.connect();
    this.socket.on('game:started', callback);
    this.listeners.set('game:started', callback);
  }

  /**
   * Listen to game completed events
   * @param {Function} callback - Callback function (data) => void
   */
  onGameCompleted(callback) {
    if (!this.socket) this.connect();
    this.socket.on('game:completed', callback);
    this.listeners.set('game:completed', callback);
  }

  /**
   * Remove all event listeners
   */
  removeAllListeners() {
    if (!this.socket) return;
    
    this.listeners.forEach((callback, event) => {
      this.socket.off(event, callback);
    });
    
    this.listeners.clear();
  }

  /**
   * Check if connected
   * @returns {boolean}
   */
  isConnected() {
    return this.connected && this.socket?.connected;
  }
}

export default new WebSocketService();
