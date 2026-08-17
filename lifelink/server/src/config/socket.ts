import { Server } from 'socket.io';
import type { Server as HttpServer } from 'http';

export const setupSocket = (httpServer: HttpServer) => {
  const io = new Server(httpServer, {
    cors: {
      origin: '*',
      methods: ['GET', 'POST'],
    },
  });

  io.on('connection', (socket) => {
    console.log('Socket connected:', socket.id);

    socket.on('join-room', (roomId: string) => {
      socket.join(roomId);
    });

    socket.on('new-notification', (payload) => {
      io.emit('notification', payload);
    });

    socket.on('disconnect', () => {
      console.log('Socket disconnected:', socket.id);
    });
  });

  return io;
};
