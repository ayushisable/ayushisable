const fs = require('fs');

// fs.writeFile("hey.txt","aaj hum 5000 ki naye note nikal rahe h",function(err){
//     if(err) console.error(err);
//     else console.log("done");
// }
// )

//// copy file
// fs.copyFile("hey.txt","./copy/chacha.txt",function(err){
//     if(err) console.error(err);
//     else console.log("done");
// }
// )

//// unlink 

// fs.unlink("hey.txt",function(err){
//     if(err) console.error(err);
//     else console.log("done");
// }
// )

//// read file 
fs.readFile("hey.txt",function(err){
    if(err) console.error(err);
    else console.log("done");
}
)