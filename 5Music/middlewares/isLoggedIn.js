const jwt = require("jsonwebtoken");
const userModel = require("../model/userModel");

module.exports = async function (req,res,next) {
   // console.log("isloffedin :"+req.cookies.token)
    if(!req.cookies.token){
        req.flash("error" ,"you neeed to login first");
        return res.redirect("/");
    }

    try {
        let decoded = jwt.verify(req.cookies.token,process.env.JWT_KEY);
        let user = await userModel
        .findOne({email:decoded.email})
        .select("-password");
        req.user = user ;
        next();
    } catch (error) {
        req.flash("error","something went wrong");
        res.redirect("/");
    }
}