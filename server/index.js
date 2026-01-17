const express = require("express");
const app = express();
const StuRoutes = require("./routes/stuRoutes");
const bodyParser = require('body-parser')
const cors = require("cors");
const mongoose = require("mongoose");


mongoose.connect("mongodb://localhost:27017/studentcrud").then(()=>{
    console.log("db runing ");
    
})


app.use(bodyParser.urlencoded())
app.use(bodyParser.json())

app.use(cors())
app.use("/students", StuRoutes);



app.listen(8000, () => {
    console.log("server run on port 8000 port");
    
})