const http = require('http');
const message = () => 'Hello World! (test)';

if (require.main === module) {
  http.createServer((req, res) => res.end(message() + '\n')).listen(3000);
}
module.exports = { message };
