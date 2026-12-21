const http = require('http');
http.createServer((req, res) => {
  res.end(`Hello World (testing 2) (${process.env.APP_ENV || 'local'})\n`);
}).listen(3000);
