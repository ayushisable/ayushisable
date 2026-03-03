console.log("hello dunia")
// function fun(){
   
//     console.log("hello fun")
// }
//fun();

// function num(){
//     for(let i=0;i<10;i++){
//         console.log(i)
//     }
// }

// setTimeout(num,2*1000)

let t1 =performance.now();
for(let i=0;i<50;i++){
    let para = document.createElement('p');
    para.textContent = "this is para"+i;
    document.body.appendChild(para);
}
let t2 =performance.now();
console.log(t2-t1);

let newpara = document.createElement('div');
for(let i=50;i<100;i++){
    let para = document.createElement('p');
    para.textContent = "this is para"+i;
    newpara.appendChild(para);
   
}
 document.body.appendChild(newpara);
 let t3 =performance.now();
 console.log(t3-t2);