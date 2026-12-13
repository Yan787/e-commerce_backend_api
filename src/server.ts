import app from './app.js';
import { readPort } from './config/env.js';

const shutdownTimeoutMs = 10_000;
const port = readPort();

const server = app.listen(port, (error) => {
  if (error) {
    console.error('Failed to start HTTP server:', error);
    process.exitCode = 1;
    return;
  }

  console.info(`HTTP server listening on port ${port}`);
});

let shuttingDown = false;

function shutdown(signal: NodeJS.Signals) {
  if (shuttingDown) return;
  shuttingDown = true;
  console.info(`Received ${signal}, stopping HTTP server`);

  const timeout = setTimeout(() => {
    console.error('Shutdown timed out, closing remaining connections');
    process.exitCode = 1;
    server.closeAllConnections();
  }, shutdownTimeoutMs);
  timeout.unref();

  server.close((error) => {
    clearTimeout(timeout);
    if (error) {
      console.error('Failed to close HTTP server:', error);
      process.exitCode = 1;
      return;
    }
    console.info('HTTP server closed');
  });
}

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
