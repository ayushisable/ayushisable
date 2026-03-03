const express = require('express');
const app = express();

require("dotenv").config();

const path = require('path');
const db = require("./config/mongoose-connection")
const {registerUser,loginUser,logout} = require("./controllers/authController")
const indexRotes = require("./routes/index");
const userRotes = require("./routes/usersRoutes");
const isLoggedIn = require('./middlewares/isLoggedIn');
const cookieParser = require("cookie-parser");
const flash = require('connect-flash')
const expressSession = require("express-session");
const multer = require('multer');
const crypto = require('crypto');

const upload = require('./config/multerconfig')
const uploadrout = require('./routes/upload')
const songModel = require('./model/songModel');
const userModel = require("./model/userModel") 
const { title } = require('process');



app.use(express.static(path.join(__dirname, 'public')));
app.set ("view engine","ejs");
app.set('views', path.join(__dirname, 'views'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(express.static('public'));
app.use(
  expressSession({
    resave:false,
    saveUninitialized: false,
    secret: process.env.EXPRESS_SESSION_SECRET || "fallbackSecret"
  })
) ;

app.use(flash());
app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});



app.use("/user",userRotes)

app.get('/',(req,res)=>{
    res.render('login');
})
app.get('/signin',(req,res) => {
  res.render('sign');
})

app.post('/signin',registerUser);

app.use((req, res, next) => {
  console.log("Received token:", req.cookies.token);
  next();
});
app.get("/music",isLoggedIn,(req,res) => {
    res.render('music');
})

app.get("/home", isLoggedIn, async (req, res) => {
  try {
    let query = req.query.q?.trim() || "";  // check if search query exists
    let songs;

    if (query) {
      // Search by title or artist
      songs = await songModel.find({
        $or: [
          { title: { $regex: query, $options: "i" } },
          { artist: { $regex: query, $options: "i" } }
        ]
      });
    } else {
      // No query → fetch all songs
      songs = await songModel.find();
    }

    res.render("home", { song: songs, message: songs.length ? null : "❌ No songs found" });
  } catch (error) {
    console.error(error);
    res.status(500).send("Something went wrong!");
  }
});

app.post("/home", isLoggedIn, async (req,res)=>{
    let song = await songModel.find();
    res.render("home",{song:song});
  
})

//app.get("/login",loginUser)
app.get("/login", (req, res) => {
    res.redirect('/home');
});
app.post("/login",loginUser);

app.post('/upload',uploadrout);
app.get("/upload",(req,res)=>{
    res.render("upload");
});



app.get("/logout",logout);
app.listen(3000);

app.get("/header",(req,res) =>{
  res.render("header")
})

app.get('/play/:id', async(req,res) => {
  const song = req.params.id;
  const fullPath = `/music/${song}.mp3`;
  console.log(fullPath)
  const details = await songModel.findOne({song: fullPath});
if(!details) return res.status(404).send('Song not found');

  res.render("play",{song :song,
    title: details.title,
    artist: details.artist,
    image: details.image,
  })
})

app.get('/profile',isLoggedIn, async(req,res)=>{
  let user= await userModel.findOne({email:req.user.email})
  res.render('profile',{user});
})
app.get('/cart',isLoggedIn, async(req,res)=>{
  let user = await userModel.findOne({email:req.user.email})
  .populate("cart");
  res.render('cart',{user});
})

app.get("/addtocart/:musicid", isLoggedIn,async function (req,res) {
   //const productid = req.params.productid;
   let user = await userModel.findOne({email:req.user.email}) ;
     
   if(!req.cart){
    req.cart =[];
   }
   user.cart.push(req.params.musicid);
   await user.save();
   req.flash("success","Added to cart");
   res.redirect("/home");
  
})

app.get("/removecart/:musicid",isLoggedIn,async(req,res)=>{
try {
  const musicid = req.params.musicid;
  await userModel.findByIdAndUpdate(req.user._id, {
      $pull: { cart: musicid }
    });

  res.redirect("/cart");
} catch (error) {
   console.error(err);
    res.status(500).send("Something went wrong!");
}


})




