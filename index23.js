var express = require("express");
var app = express();
app.get("/", function (req, resp) {
    resp.send("Hello World!");
});
app.get('/wishes/:name', function (req, resp) {
    var name = req.params.name;
    resp.send(`Hello ${name}, have a nice day!` );
});
app.listen(9000, ()=> console.log("API Started listening....."));