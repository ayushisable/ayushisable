const express = require("express");
const users = require("./MOCK_DATA.json")
const app = express();
const fs = require("fs");

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.get("/home",(req,res)=>{
    res.send(users)
})
app.get("/firstname",(req,res)=>{
    const html = `
    <ul>
    ${users.map((user) =>`<li>${user.first_name}</li>`)}
    </ul>
    `;
    res.send(html);
})
app.get("/user/:id",(req,res)=>{
     const userid = req.params.id;
     const mil = users.find((user) => user.id ==userid);
    res.send(mil);
})

app.post("/api/create", (req, res) => {
    const body = req.body;
    console.log(body);
    users.push({id:users.length+1, ...body});
    fs.writeFile("./MOCK_DATA.json",JSON.stringify(users),(err,data) =>{
    res.send({ status:"User created",id : users.length});
       
})
    
});


app.patch("/api/users/:id",(req,res)=>{
   const userid = parseInt(req.params.id);
 const index = users.findIndex((user) => user.id === userid);

 if (index === -1) {
    return res.status(404).send({ status: "User not found" });
  }

   users[index] = { ...users[index], ...req.body };
   
    fs.writeFile("./MOCK_DATA.json",JSON.stringify(users),(err,data) =>{
    if (err) {
      return res.send({ status: "Error writing file" });
    }
    res.send({ status: "User updated", id: userid });
})
    


})

app.delete("/api/delete/:id",(req,res)=>{
  
const userid = parseInt(req.params.id);
const mil = users.find((user) => user.id ==userid);

if(mil){
    userdel = users.filter((u) => u.id !== userid);
}
fs.writeFile("./MOCK_DATA.json",JSON.stringify(userdel),(err,data) =>{
    res.send({ status:"User deleted",id : users.userid});
       
})

})

app.listen(5000,()=>{
    console.log('server stated')
})
