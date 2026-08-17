import http from 'http';
import app from './app.js';
import { connectDB } from './config/database.js';
import { env } from './config/env.js';
import { setupSocket } from './config/socket.js';

const server = http.createServer(app);

connectDB();
setupSocket(server);

server.listen(env.port, () => {
  console.log(`LifeLink server running on http://localhost:${env.port}`);
});
