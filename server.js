const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');

function sendJson(res, fileName) {
  const filePath = path.join(DATA_DIR, fileName);
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: `Missing ${fileName}` }));
      return;
    }
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  if (req.url === '/' || req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true, service: 'igor-test-bridge' }));
    return;
  }

  if (req.url === '/summary.json') return sendJson(res, 'summary.json');
  if (req.url === '/active-trades.json') return sendJson(res, 'active-trades.json');
  if (req.url === '/ledger-status.json') return sendJson(res, 'ledger-status.json');
  if (req.url === '/pulse.json') return sendJson(res, 'pulse.json');

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(PORT, () => {
  console.log(`igor-test-bridge listening on ${PORT}`);
});
