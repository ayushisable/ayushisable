
const express = require('express');
const app = express();

const userModel = require('./usermodel');

app.get('/',(req,res) =>{
    res.send("iuc");
})

app.get('/create', async(req,res) => {
    let createduser = await userModel.create({
        name: "harsh",
        email:"email@gmail.com",
        username: "harsh"
    })

    res.send(createduser);
})

app.get('/update', async(req,res) => {
     let updateuser = await userModel.findOneAndUpdate({name:'harsh'}, {email:"iuc"},{new:true})
     res.send(updateuser);
})

app.get('/read', async(req,res) =>{
    let readuser = await userModel.find();
    res.send(readuser);
})
app.listen(3000);
