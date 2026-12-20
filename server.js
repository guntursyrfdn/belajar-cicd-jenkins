const http = require('http');
http.createServer((req, res) => {
  res.end(`Hello World (${process.env.APP_ENV || 'local'})\n`);
}).listen(3000);
