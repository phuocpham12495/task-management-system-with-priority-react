const http = require('http');
const server = http.createServer((req, res) => res.end('ok'));
server.listen(5000, () => {
  console.log('Plain http server listening on 5000');
});
