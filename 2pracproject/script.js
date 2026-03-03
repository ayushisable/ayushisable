let main = document.getElementById("main");
let arr =["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTX1jsLlO7NfP3f3ldW7SzUqKIEnWF8qF0XmA&s" ,
    "https://akm-img-a-in.tosshub.com/indiatoday/images/story/202209/HHVM.jpg?VersionId=dOZdTAb0oYqXqvDRrE5Is2FNtitYy15j&size=690:388",
    "https://cdn.123telugu.com/content/wp-content/uploads/2024/01/OG.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDcJ5IC4MdUb6kCe-RKZlP1B_02L9VT-uUbd_DbLbbzjipECe2OyXZF2n9QIzCSBD8A1A&usqp=CAU"
    ,"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfTJgypkk3BEv_S5fekMtFy4-x2k5yPps19g&s"
];
let s="";
for(let i=0;i<=55;i++){
  let r =Math.floor(Math.random()*6);
  s+=` <div class="card"><img src=${arr[r]}></div>`
}
main.innerHTML =s;