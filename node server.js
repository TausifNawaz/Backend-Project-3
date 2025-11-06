// Import the http module
const http = require('http');

// Create an HTTP server
const server = http.createServer((req, res) => {
  // Set the response header
  res.writeHead(200, { 'Content-Type': 'text/plain' });

  // Handle different URL routes
  if (req.url === '/') {
    res.end('Welcome to the Home Page!');
  } else if (req.url === '/about') {
    res.end('This is the About Page.');
  } else if (req.url === '/contact') {
    res.end('Contact us at: contact@example.com');
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('404 Not Found');
  }
});

// Define the port number
const PORT = 3000;

// Start the server and listen on the port
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});
