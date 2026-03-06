require('dotenv').config();

const app = require('./src/app');

const BASE_PORT = Number(process.env.PORT) || 5001;
let server;

const startServer = (port) => {
  server = app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  });

  server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
      const nextPort = port + 1;
      console.log(`Port ${port} in use. Retrying on ${nextPort}...`);
      startServer(nextPort);
      return;
    }

    console.error('Failed to start server:', error.message);
    process.exit(1);
  });
};

startServer(BASE_PORT);

process.on('SIGTERM', () => {
  if (!server) {
    process.exit(0);
  }

  server.close(() => {
    process.exit(0);
  });
});
