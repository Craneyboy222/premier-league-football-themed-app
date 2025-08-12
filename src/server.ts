import app from './app';
import http from 'http';
import { Server } from 'socket.io';
import { PORT, SOCKET_OPTIONS } from './config';

const server = http.createServer(app);
const io = new Server(server, SOCKET_OPTIONS);

io.on('connection', (socket) => {
  console.log('New WebSocket connection');
  // Handle WebSocket events
});

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});