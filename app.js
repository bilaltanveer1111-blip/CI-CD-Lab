const http = require("http");

http.createServer((req, res) => {
    res.end("Bilal's CI/CD Pipeline Updated Successfully!");
}).listen(3000, "0.0.0.0");
