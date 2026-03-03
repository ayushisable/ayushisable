// async function getname() {
//     // setTimeout(function(){
//         //await this use when coumpute the this line then move to next line
//         let response = await fetch('https://jsonplaceholder.typicode.com/todos/2');
//          //parse json asyn
//          let data = await response.json(); 
//         console.log(data); 
        
         
//    //)}


// }
//getname();

const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");

const url="https://jsonplaceholder.typicode.com/posts";
const options ={
    method: "POST",
    body: JSON.stringify({ username: "iuc" }),
    headers: myHeaders,
  };

async function postdata() {
    const response = await fetch(url,options);
    let data = await response.json();
    console.log("My data",data);
}

async function getdata() {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    let data = await response.json();
    console.log("My data",data);
}

getdata();
postdata();
