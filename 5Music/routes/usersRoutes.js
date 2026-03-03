const express = require('express');
const router = express.Router();
const userModel = require("../model/userModel");

const {registerUser} = require("../controllers/authController");
const {loginUser ,logout} = require("../controllers/authController");



// router.post("/sigin", registerUser)

// router.post("/login",loginUser);

// router.get("/logout", logout);



module.exports = router;