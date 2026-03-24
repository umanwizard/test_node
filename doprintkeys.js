import http from 'http';
import { URL } from 'url';
import pkg from '@polarsignals/custom-labels';
const { withLabels } = pkg;

function fib(n) {
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === '/doprintkeys') {
    const labels = {};
    const labelPairs = [];
    url.searchParams.forEach((value, key) => {
      labels[key] = value;
      labelPairs.push(key, value);
    });

    await withLabels(async () => {
      const result = fib(40);
      console.log(labels);
      console.log(`fib(40) = ${result}`);
    }, ...labelPairs);

    res.writeHead(200);
    res.end('OK\n');
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(12346, 'localhost', () => {
  console.log('Server listening on localhost:12346');
});
