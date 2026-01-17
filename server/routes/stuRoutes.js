const express = require("express");
const route = express.Router();
const StuController = require("../controller/stuController")

route.post("/ssave", StuController.stuSave);
route.get("/display" , StuController.DataDisplay);
route.delete("/deletdata" , StuController.dataDelte);
route.get("/editshow" , StuController.ShowEdit);
route.post("/editsave" , StuController.saveEdit);
route.post("/editsave" , StuController.saveEdit);
route.get("/searchdata" , StuController.searchData);


module.exports = route;