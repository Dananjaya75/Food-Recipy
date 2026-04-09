const express = require("express");
const { getrecipies } = require("../controller/recipicontroller");
const router=express.Router();

router.get("/", getrecipies) 

module.exports=router;