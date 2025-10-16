import http from "http";
import fs from "fs";

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });
  
  if (req.method === "GET" && req.url === "/") {
    res.end(fs.readFileSync("index.html"));
  } 
  else if (req.method === "GET" && req.url === "/about") {
    res.end(fs.readFileSync("about.html"));
  } 
  else if (req.method === "GET" && req.url === "/contact-me") {
    res.end(fs.readFileSync("contact.html"));
  } 
  else {
    res.end(fs.readFileSync("404.html"));
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
