const express = require("express");
const postController = require("../controllers/post.controller");
const postRouter = express.Router();
const multer = require("multer");
const upload = multer({stourage:multer.memoryStorage()})

// post api/post
postRouter.post(
  "/",
  upload.single("image"),
  postController.creatPostController,
);

module.exports = postRouter;
