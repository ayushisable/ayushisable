const mongoose = require('mongoose');
const songSchema = mongoose.Schema({

    image : Buffer,
    title : String,
    artist : String,
    song : String,
})

module.exports =mongoose.model("song",songSchema)