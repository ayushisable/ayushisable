// let x =document.querySelector("h2");
// x.style.color="red";


//y.style.backgroundColor ="yellow";
// setTimeout(function(){
//     y.innerHTML="how are you";
// },2000)
 

let x = document.getElementById("ele1");
x.innerHTML="Saktiman";
x.addEventListener("click",function(){
    x.style.color ="yellow";
    x.style.backgroundColor="red";
})

let y = document.getElementById("ele2");

y.addEventListener("mouseenter",function(){
    y.style.color ="green";
    y.style.backgroundColor="black";
})

let z = document.getElementById("ele3");

z.addEventListener("click",function(){
    z.style.color ="blue";
    z.style.backgroundColor="purple";
})

z.addEventListener("click",function(){
    x.style.color ="Bulbasaur";
    x.style.backgroundColor="green";
})




