// let firstpromise = new Promise((resolve,reject) =>{
//  setTimeout(function saymyname(){
//     console.log("my name is iuc");
//  },1000);
//  resolve(1);
// } );

// let promise1= new( (resolve, reject)=>{
//     let success =true;
//     if(success){
//         resolve("Promise Fulfilled");
//     }
//     else{
//         reject("Promise Rejected");
//     }
// } );
// promise1.then((message) => {
//     console.log("then ka massage is "+message);
// }).catch((err) => {
//     console.log("Error : "+err);
// })

 // third type of promise
// const promisethree = new Promise(function(resolve ,reject){
//     setTimeout(function(){
//         resolve({username : "chai",email:"email@com"})

//     },1000)
// })

// promisethree.then(function(user){
//     console.log(user);
// })


const promiseFour = new Promise(function(resolve,reject){
    setTimeout(function(){
        let error = true
        if(!error){
            resolve({username: 'iuc',password:'123'})

        } else{
            reject ('ERROR: Something went wrong')
        }
    })
})
promiseFour.then((user) =>{
    console.log(user);
    return user.username;
}).then((username)=>{
    console.log(username);
}).catch(function(error){
    console.log(error);
})


const promiseFive = new Promise(function(resolve , reject){
    setTimeout(function(){
        let error = false
        if(!error){
            resolve({username: 'javascript',password:'123'})

        } else{
            reject ('ERROR: javascript went wrong')
        }
    })
})
async function consumepromiseFive() {
    try{
        const response =await promiseFive
        console.log(response)
    }
    catch(error){
        console.log(error);
    }
}

consumepromiseFive();



// geting data from api
// async function getdata() {
//     try{
//        const response  = await fetch('https://dummyapi.online/api/users')
//        const data =  await response.json(); 
//        console.log(data);

//     }
//     catch(error){
//         console.log("E: error");
        
//     }
// }
// getdata();


// geting data with then 

fetch('https://dummyapi.online/api/users')
.then((response)=>{
   const data = response.json();
  return data;
})
.then((data)=>{
    console.log(data);
    
})
.catch((error) =>{
    console.log(Error);
    
})


// more than 1 promis 
// let promise1= new Promise((resolve , reject )=>{
//     setTimeout(resolve,1000,"first");
// })
// let promise2= new Promise((resolve , reject )=>{
//     setTimeout(resolve,2000,"second");
// })
// let promise3= new Promise((resolve , reject )=>{
//     setTimeout(resolve,3000,"third");
// })
// Promise.all([promise1,promise2,promise3])
// .then((values)=>{
//     console.log(values);
// })
// .catch((error)=>{
//     console.log("error : "+error);
// })

