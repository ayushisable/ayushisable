const promiseOne = new  Promise(function(resolve ,reject){
  setTimeout(function(){
    console.log("Asygn task is complete")
    resolve ();;
  },1000);
}) 
promiseOne.then (function(){
    console.log("promise consumed");
})

 new Promise (function(resolve,reject){
  setTimeout(function(){
    console.log("Asygn task2 is complete")
    resolve ();;
  },1000);
}).then(function(){
  console.log("Async task2");
})

const promisethree = new Promise(function (resolve,reject){
  setTimeout(function(){
    resolve({username: "chai", email:"chai@gmail.com"})
  },1000)
})
promisethree.then(function(user){
  console.log(user);
})

const promiseFour = new Promise(function(resolve ,reject){
  setTimeout(function(){
    let error = false;
    if(!error){
      resolve({username : "hetesh",password:"123"})
    } else{
      reject('ERROR: somthing went wrong');
    }
  },1000)
})
const username = promiseFour.then((user)=>{
  console.log(user);
  return user.username
}).then((username)=>{
  console.log(username);
}).catch(function(error){
  console.log(error);
}).finally(()=>console.log("the promise is either resolve or rejected"))


const promisefive = new Promise(function(resolve,reject){
  setTimeout(function(){
    let error = false;
    if(!error){
      resolve({username : "hetesh",password:"123"})
    } else{
      reject('ERROR: somthing went wrong');
    }
  },1000)
})
promisefive.then