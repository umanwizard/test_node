To burn some CPU using Node.js v22 on Alpine:

1. Build the container: `docker build -t test_node .`
2. Run the container, mapping port 12345: `docker run -p 12345:12345 test_node`
3. In another terminal, repeatedly hit the endpoint: `while true; do curl 'http://localhost:12345/printkeys?foo=bar'; done`

This should cause Node to use roughly 100% of a CPU core until killed.
