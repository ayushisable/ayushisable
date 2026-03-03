const userModel = require("../model/userModel");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { generateToken } = require("../utils/generateToken");

module.exports.registerUser  = async (req,res) => {
    try {
        let { username,name,email,age,password} = req.body;
        let user  = await userModel.findOne({email:email});
        if(user)
           // return res.status(401).send("you already have an account, please login");
            req.flash("error", "You already have an account! Please login");
           return res.redirect("/");
       
        
        bcrypt.genSalt(10, function(err, salt){
            bcrypt.hash(password,salt,async function (err, hash) {
                if(err) return res.send(err.message);
                else{
                    let user = await userModel.create({
                       name,
                       username,
                       age,
                       email,
                       password :hash
                    });
                   
                   // let token = jwt.sign({email:user.email,id:user._id},"heyhey"); 
                   let token =  generateToken(user);
                   res.cookie("token",token,{
                              httpOnly: true,   
                               secure: false,     
                             sameSite: "strict" 
                              });
                   req.flash("success", "🎉 Registered successfully! login  " + user.name);           
                   res.redirect("/");
                   //console.log("token: "+token) ;
                   
                   //res.render("login");

                }
            })
        })
       

    } catch (error) {
          console.log(error.message);
    }
}

module.exports.loginUser = async (req,res)=>{
try {
   let {email,password} = req.body;
   let user = await userModel.findOne({email:email});
   if(!user) res.send("email or password is wrong");
   bcrypt.compare(password,user.password,(err,result) =>{
    if(result){
        //let token  = jwt.sign({email:user.email,id:user._id},"heyhey");
         let token =  generateToken(user);
        res.cookie("token",token,{
                              httpOnly: true,   
                               secure: false,     
                             sameSite: "strict" 
                              });
        //console.log("login token "+req.cookie.token)
       
        res.redirect("/home");
    }
   })

} catch (error) {
    console.log(error.message);
}
}

module.exports.logout =(req,res) =>{
    res.cookie("token","");
    res.redirect("/");
}