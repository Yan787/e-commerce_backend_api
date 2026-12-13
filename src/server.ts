import app from './app.js';

const port = 3000;

app.listen(port, (error) => {
  if (error) {
    console.error('Failed to start HTTP server:', error);
    process.exitCode = 1;
    return;
  }

  console.info(`HTTP server listening on port ${port}`);
});
