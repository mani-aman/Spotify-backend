const express = require("express");
const musicController = require("../controllers/music.controllers");
const authMiddleware = require("../middlewares/auth.middleware");
const multer = require("multer");

const upload = multer({
  storage: multer.memoryStorage(),
});

const router = express.Router();

router.post(
  "/upload",
  authMiddleware.authArtist,
  upload.single("music"),
  musicController.createMusic,
);

router.post("/album", authMiddleware.authArtist, musicController.createAlbum);

router.get("/", authMiddleware.authUser, musicControllers.getAllMusics);

router.get("/album", authMiddleware.authUser, musicControllers.getAllAlbums);

router.get(
  "/album/:albumId",
  authMiddleware.authUser,
  musicControllers.getAlbumById,
);

module.exports = router;
