var express = require("express");
var app = express();

app.get("/", function (req, res) {
  res.send("Hello World!");
}); 
app.get('/time', function (req, resp) {
    var time = new Date().toLocaleTimeString();
    resp.send('Time is: ${time}' );
});
app.listen('/date', function (req,resp) {
    var date = new Date().toLocaleDateString();
    resp.send('Date is: ${date}' );
});
app.listen(9000, ()=> console.log("Server is running on port 9000"));