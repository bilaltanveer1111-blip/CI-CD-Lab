const http = require("http");

http.createServer((req, res) => {
    res.end("Hello from Bilal's CI/CD Pipeline!");
}).listen(3000, "0.0.0.0");
