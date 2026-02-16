var express = require("express");
var app = express();

app.get('/', function (req, res) {
    res.send("Hello World!");
});

app.get('/square/:n', function (req, res) {
    var n = parseInt(req.params.n);
    res.send(`Square of ${n} is ${n * n}`);
});

app.get('/addition/:a/:b', function (req, res) {
    var a = parseInt(req.params.a);
    var b = parseInt(req.params.b);
    var c = a + b;
    res.send(`Addition of ${a} and ${b} is ${c}`);
});

app.listen(3000, function () {
   console.log("Server running on port 3000");
});