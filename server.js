const http = require('http');

function handler(req, res) {
  if (req.url === '/health') {
    res.writeHead(200);
    return res.end('OK');
  }
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello from my first container! v1\n');
}

// Start the server only when run directly (not during tests)
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  http.createServer(handler).listen(PORT, () => console.log(`Listening on port ${PORT}`));
}

module.exports = { handler };
