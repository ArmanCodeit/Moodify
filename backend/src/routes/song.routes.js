const express = require('express');
const router = express.Router();
const songModel = require('../models/song.models');
const upload = require('../middlewares/upload.middleware');
const songController = require('../controllers/song.controller');


/**
 * POST /api/songs/
 */
router.post("/",upload.single("song"),songController.uploadSong)


router.get("/", songController.getSong)

module.exports = router;