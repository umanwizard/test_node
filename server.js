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

  if (url.pathname === '/printkeys') {
    const labelPairs = [];
    url.searchParams.forEach((value, key) => {
      labelPairs.push(key, value);
    });

      await withLabels(async () => {
          console.log('hi');
      const result = fib(40);
      console.log(`fib(40) = ${result}`);

      const targetUrl = `http://localhost:12346/doprintkeys?${url.searchParams.toString()}`;

      http.get(targetUrl, (proxyRes) => {
        res.writeHead(proxyRes.statusCode, proxyRes.headers);
        proxyRes.pipe(res);
      }).on('error', (err) => {
        res.writeHead(500);
        res.end();
      });
    }, ...labelPairs);
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(12345, '0.0.0.0', () => {
  console.log('Server listening on 0.0.0.0:12345');
});
