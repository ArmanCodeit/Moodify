const songModel = require("../models/song.models");
const id3 = require("node-id3");
const storageService = require("../services/storage.service");

async function uploadSong(req,res){

    const songBuffer = req.file.buffer;
    const { mood } = req.body;

    const tags = id3.read(songBuffer)
    
    const [songFile, posterFile] = await Promise.all([
        storageService.uploadFile({
            buffer: songBuffer,
            filename: tags.title + ".mp3",
            folder: "/cohort-2/moodify/songs"
        }),
        storageService.uploadFile({
            buffer: tags.image.imageBuffer,
            filename: tags.title + ".jpeg",
            folder: "/cohort-2/moodify/posters"
        })
    ]);

    const song = await songModel.create({
        title: tags.title,
        url: songFile.url,
        posterUrl: posterFile.url,
        mood: mood
    })

    return res.status(201).json({
        message: "song created successfyully !",
        song
    })
    
    // console.log(tags);
    // console.log(req.file);
}

async function getSong(req, res) {
    const { mood } = req.query;

    const song = await songModel.aggregate([
        { $match: { mood: mood } },
        { $sample: { size: 1 } }
    ]);

    res.status(200).json({
        message: "song fetched successfully !",
        song: song[0]
    });
}

module.exports = {
    uploadSong,
    getSong
}