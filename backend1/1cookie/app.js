const express = require('express');
const app = express();
const bycrpt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');
const path = require('path');
const userModel = require("./models/user");

app.set("view engine","ejs");
app.use(express.json());
app.use(express.urlencoded({ extended:true}));
app.use(express.static(path.join(__dirname,'public')));
app.use(cookieParser());

 
 
// // this all for setting cookies 
// app.use (cookieParser());
// app.get("/",function(req,res){
//     res.cookie("name","harshita");
//     res.send("done");
// })
// app.get("/in",function(req,res) {
//     bycrpt.genSalt(10,function(err, salt){
//        bycrpt.hash("iuc", salt, function(err,hash) {
//        console.log(hash);
//        }) 
        
//     })
// })
// app.get("/di",function(req,res){
//    bycrpt.compare("iuc","$2b$10$T3W1Uzvpz3GnZ3nZqLl4t.yldUHxcf2T4eRFTLJxbJ1Cg2rSAFTPu",function(err, result){
//     console.log(result);
//    }) 
// })

// app.get("/token",function(req,res){
//     let token = jwt.sign({email: "harsh@123"} ,"secret");
//     res.cookie("token",token);
//     res.send("done token");
// })

// app.get("/read",function(req,res){
//     let data = jwt.verify(req.cookies.token, "secret");
//     console.log(data);
// })


// we are performing authentication and authorization and authoriztion 


app.get('/',(req,res)=>{
    res.render('index');
})

app.post('/create', (req,res)=>{
    let{username,email,password,age} = req.body;
    
    bycrpt.genSalt(10,function(err, salt){
       bycrpt.hash(password, salt, async function(err,hash) {
         let createdUser = await userModel.create({
        username,
        email,
        password : hash ,
        age
    })
       
       res.send(createdUser); 
        
       }) 
        
    })
    
   
})

app.get("/profile", (req,res) => {
    res.render("profile");
})

app.get("/logout",(req,res) =>{
    res.cookie("token","");
    res.redirect("/");
})

app.get("/login",function(req,res){
    res.render('login');
})

app.post("/login",async function (req , res) {
    let user = await userModel.findOne ({email: req.body.email});
    if(!user) return res.send("something went wrong");

   bycrpt.compare(req.body.password,user.password , function(err,result){
      if(result){
         let token = jwt.sign({email:user.email},"shhhh");
       res.cookie("token",token);
       console.log(token);
         res.send("yes you can login");
      }
        
      else res.send ("something went wrong") 
    })
});

 app.listen(3000);   
