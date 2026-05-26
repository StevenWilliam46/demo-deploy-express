var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Saya sudah di deploy' });
});

const port = process.env.PORT || 3000;
router.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

const http = require('node:http');

const server = http.createServer((req, res) => {
  // Set response headers
  res.writeHead(200, { 'Content-Type': 'text/plain' });

  // Send response body
  res.end('Hello, World!\n');
});

// Start server on port 3000
server.listen(3000, () => {
  console.log('Server running at http://localhost:3000/');
});

module.exports = router;
