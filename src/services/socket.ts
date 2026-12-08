import { io } from 'socket.io-client';
import { SOCKET_URL } from '@/constants';

// Одне з'єднання на застосунок; токен передається в момент connect()
export const socket = io(SOCKET_URL, { autoConnect: false, transports: ['websocket'] });

export function connectSocket(token: string) {
  socket.auth = { token };
  if (!socket.connected) socket.connect();
}

export function disconnectSocket() {
  socket.disconnect();
}
