import { Server as HttpServer } from 'http';
import { Server, Socket } from 'socket.io';

let io: Server | undefined;

// Socket.io event names centralized here so modules don't hardcode strings.
export const SOCKET_EVENTS = {
  INPUT_CREATED: 'input:created',
  INPUT_STATUS_UPDATED: 'input:status-updated',
  DASHBOARD_WIP_UPDATED: 'dashboard:wip-updated',
} as const;

export const initSocket = (server: HttpServer): Server => {
  io = new Server(server, {
    cors: { origin: '*', credentials: true }, // tighten to real frontend origin in production
  });

  io.on('connection', (socket: Socket) => {
    // eslint-disable-next-line no-console
    console.log('🔌 Client connected:', socket.id);

    // Clients join a room per role so admins/users can be targeted
    // separately (e.g. only Admins get "new pending input" pings).
    socket.on('join', (room: string) => {
      socket.join(room);
    });

    socket.on('disconnect', () => {
      // eslint-disable-next-line no-console
      console.log('🔌 Client disconnected:', socket.id);
    });
  });

  return io;
};

// Used by input.service.ts / dashboard.service.ts to push updates after a
// DB write, without those services needing to know about HTTP at all.
export const getIO = (): Server => {
  if (!io) {
    throw new Error('Socket.io not initialized. Call initSocket(server) first.');
  }
  return io;
};
