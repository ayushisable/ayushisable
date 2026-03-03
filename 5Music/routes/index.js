const express = require('express');
const router = express.Router();
const userModel = require("../model/userModel");




router.get("/",function(req,res) {
    let error = req.flash("error");
    res.render("login",{error,loggedin:false});
});
