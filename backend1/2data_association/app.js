const express = require('express');
const app = express ();
const userModel = require("./models/user");
const postModel = require("./models/post");


app.get("/",(req,res)=>{
    res.send ("hey");
})

app.get("/create", async function (req,res){
     let user = await userModel.create({
        username :"harsh" ,
        age: 25,
        email : "harsh@gmail.com"
    });
    res.send(user);
})

app.get("/post/create", async function (req,res ){
    let post = await postModel.create({
        postdata: "hello kese ho",
        user:"68557c37b3fc8b07e82e2a0f"
    })

    let user = await userModel.findOne({_id:"68557c37b3fc8b07e82e2a0f"});
    user.posts.push(post._id);
     await user.save();

    res.send({post,user});
})

app.listen(3000);