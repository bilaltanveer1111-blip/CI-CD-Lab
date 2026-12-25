const http = require("http");

http.createServer((req, res) => {
    res.end("Hello Bilal! CI/CD Pipeline Version 2");
}).listen(3000, "0.0.0.0");
