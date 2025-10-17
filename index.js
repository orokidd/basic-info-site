const express = require('express');
const path = require('path');
const app = express();

app.get('/', (req, res) => {
  res.header('Content-Type', 'text/html');
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/about', (req, res) => {
  res.header('Content-Type', 'text/html');
  res.sendFile(path.join(__dirname, 'about.html'));
});

app.get('/contact-me', (req, res) => {
  res.header('Content-Type', 'text/html');
  res.sendFile(path.join(__dirname, 'contact.html'));
});

app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, '404.html'));
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

// Alternative implementation using Node.js built-in 'http' module
// import http from "http";
// import fs from "fs";

// const server = http.createServer((req, res) => {
//   res.writeHead(200, { "Content-Type": "text/html" });
  
//   if (req.method === "GET" && req.url === "/") {
//     res.end(fs.readFileSync("index.html"));
//   } 
//   else if (req.method === "GET" && req.url === "/about") {
//     res.end(fs.readFileSync("about.html"));
//   } 
//   else if (req.method === "GET" && req.url === "/contact-me") {
//     res.end(fs.readFileSync("contact.html"));
//   } 
//   else {
//     res.end(fs.readFileSync("404.html"));
//   }
// });

// const PORT = 3000;
// server.listen(PORT, () => {
//   console.log(`Server is running on http://localhost:${PORT}`);
// });
