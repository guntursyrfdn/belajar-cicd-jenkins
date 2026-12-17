const http = require('http');

http.createServer((req, res) => {
  res.end('Hello World\n');
}).listen(3000, () => console.log('Running on port 3000'));
