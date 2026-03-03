const express = require('express');
const mongoose = require('mongoose');
const Song = require('../model/songModel')
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const router = express.Router();
const upload = require('../config/multerconfig')
const uploadrout = require('../routes/upload')


router.post('/upload', upload.fields([
  { name: 'song', maxCount: 1 },
  { name: 'image', maxCount: 1 }
]), async (req, res) => {
  try {
    // Access the uploaded files from req.files
    const songFile = req.files['song'] ? req.files['song'][0] : null;
    const imageFile = req.files['image'] ? req.files['image'][0] : null;

    if (!songFile) {
      //return res.status(400).send('Song file is required');
      req.flash("error", "Song is reruired");
    res.redirect("/upload");

    }

    let { title, artist } = req.body;

    // Path for song file
    let songPath = `/music/${songFile.filename}`;

    // Read image file buffer if image uploaded
    let imageBuffer = null;
    if (imageFile) {
      imageBuffer = fs.readFileSync(imageFile.path);
    }

    const newSong = await Song.create({
      title,
      artist,
      song: songPath,
      image: imageBuffer,
    });

    req.flash('success', '🎵 Song uploaded and saved to MongoDB!');
    res.redirect('/upload'); 
  } catch (err) {
    console.error(err);
    res.status(500).send('Error uploading song');
  }
});


module.exports = router;