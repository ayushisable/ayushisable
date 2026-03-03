//  const http = require('http')

//  const server = http.createServer((req,res) => {
//     // console.log(req.url);
//     // res.end ('hello world')

//     if(req.url == '/about'){
//         res.end("the about page")
//     }
//     if (req.url == '/profile'){
//         res.end("the profile page")
//     }

//  })

//  server.listen(3000)


const express = require('express');
const app = express()
const userModel = require('./models/user')
const dbConnection = require('./config/db')


app.set("view engine",'ejs')

// built in middleware use when use post method
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(express.static("public"))


app.get('/',(req,res) =>{
    res.render('index')
})
app.get('/about',(req,res) =>{
    res.send('about page')
})

// if method change then its working of this 
// method is also change get route show the page
// post register create the user
app.post('/get-form-data',(req, res) => {
    console.log(req.body)
    res.send('data received')
})

app.get('/register', (req,res)=>{
    res.render('register')
})

app.post('/register', async(req, res) => {
    console.log(req.body)

const {username, email, password,discription} = req.body

await userModel.create({
    username: username,
    email: email,
    password: password,
    discription:discription
    
})

    res.send('user register')
})

app.get('/get-users',(req,res) =>{
    userModel.find({
        username:'gh'
    }).then((users) =>{
        res.send(users)
    })
})

app.get('/update-user',async(req,res) =>{
     await userModel.findOneAndUpdate({
        username:'a'
    }, {
        email:'ayushisabl@gmail.com'
    })
    res.send(" user update")
})


app.get('/delete-user',async(req,res) =>{
    await userModel.findOneAndDelete({
       username:'a'
   })
   res.send(" user delete")
})


app.listen(3000)