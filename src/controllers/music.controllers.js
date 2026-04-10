const musicModel = require("../models/music.model");
const albumModel = require("../models/album.model");
const { uploadFile } = require("../services/storage.service");
const jwt = require("jsonwebtoken");

async function createMusic(req, res) {
  // const token = req.cookies.token;

  // if (!token) {
  //   return res.status(401).json({
  //     message: "Unauthorized",
  //   });
  // }

  // try {
  //   const decoded = jwt.verify(token, process.env.JWT_SECRET);

  //   if (decoded.role !== "artist") {
  //     return res.status(403).json({
  //       message: "You dont have access to create music",
  //     });
  //   }

  const { title } = req.body;
  const file = req.file;

  // ✅ file validation
  if (!file) {
    return res.status(400).json({
      message: "Music file is required",
    });
  }

  const result = await uploadFile(file.buffer.toString("base64"));

  const music = await musicModel.create({
    uri: result.uri,
    title,
    artist: req.user.id,
  });

  res.status(201).json({
    message: "Music created successfully",
    music: {
      id: music._id,
      uri: music.uri,
      title: music.title,
      artist: music.artist,
    },
  });
  // } catch (err) {
  //   console.log(err);
  //   return res.status(401).json({
  //     message: "Unauthorized",
  //   });
  // }
}

async function createAlbum(req, res) {
  const token = req.cookies.token;

  // if (!token) {
  //   return res.status(401).json({ message: "Unauthorised" });
  // }

  // try {
  //   const decoded = jwt.verify(token, process.env.JWT_SECRET);

  //   if (decoded.role !== "artist") {
  //     return res
  //       .status(403)
  //       .json({ message: "You dont have access to create a music" });
  //   }

  const { title, musics } = req.body;
  const album = await albumModel.create({
    title,
    artist: req.user.id,
    musics: musics,
  });

  res.status(201).json({
    message: "Album created successfully",
    album: {
      id: album._id,
      title: album.title,
      artist: album.artist,
      music: album.musics,
    },
  });
  // } catch (err) {
  //   return res.status(401).json({ message: "Unauthorised" });
  // }
}

async function getAllMusics(req, res) {
  const musics = await musicModel
    .find()
    .limit(20)
    .populate("artist", "username email");

  res.status(200).json({
    message: "Musics fetched successfully",
    musics: musics,
  });
}

async function getAllAlbums(req, res) {
  const albums = await musicModel
    .find()
    .select("title artist")
    .populate("artists", "username email")
    .populate("musics");

  res.status(200).json({
    message: "Musics fetched successfully",
    albums: albums,
  });
}

async function getAlbumById(req, res) {
  const albumId = req.params.albumId;

  const album = await albumModel
    .findById(albumId)
    .populate("artists", "username email")
    .populate("musics");

  return res.status(200).json({
    message: "Musics fetched successfully",
    album: album,
  });
}

module.exports = {
  createMusic,
  createAlbum,
  getAllMusics,
  getAllAlbums,
  getAlbumById,
};
