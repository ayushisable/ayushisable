const express = require("express");

const app = express();

app.get("/",(req,res) =>{
    res.send('server is ready' )
})

app.get('/api/jokes' ,(req,res) =>{
    const jokes =  [
  {
    "id": 1,
    "joke": "Why did the man stop time with just a glance?\nBecause he wanted to finish all his movies in one night!",
    "actor": "Rajinikanth"
  },
  {
    "id": 2,
    "joke": "Why did the hero roundhouse kick the moon?\nBecause he needed some extra light for the night scene!",
    "actor": "Rajinikanth"
  },
  {
    "id": 3,
    "joke": "Why did the man punch the sun?\nBecause it was being too bright for his style!",
    "actor": "Rajinikanth"
  },
  {
    "id": 4,
    "joke": "Why did the hero turn water into whiskey?\nBecause he needed a drink in half a second!",
    "actor": "Rajinikanth"
  },
  {
    "id": 5,
    "joke": "Why did the hero make a laptop bow?\nBecause even technology respects him!",
    "actor": "Rajinikanth"
  }
]
res.send(jokes);

})

app.listen(3000);