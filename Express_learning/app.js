const express = require("express");
const app = express();

const auth = ((req , res , next) => {
    console.log("Checking User...");
    next();
});


app.get("/" , (req , res) => {
    res.send("Home Page");
});

app.get("/about" , (req , res) => {
    res.send("About page");
});

app.get("/admin" , auth , (req , res) => {
    res.send("Admin Page");
});

app.listen(3000);