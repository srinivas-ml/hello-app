const test = require('node:test');
const assert = require('node:assert');
const http = require('node:http');
const { handler } = require('./server');

test('home page says hello', async () => {
  const server = http.createServer(handler);
  await new Promise(resolve => server.listen(0, resolve)); // random free port
  const { port } = server.address();

  const res = await fetch(`http://localhost:${port}/`);
  assert.strictEqual(res.status, 200);
  assert.match(await res.text(), /Hello/);

  server.close();
});
