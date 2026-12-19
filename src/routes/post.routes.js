const express = require("express");
const postController = require("../controllers/post.controller");
const postRouter = express.Router();
const multer = require("multer");
const upload = multer({ stourage: multer.memoryStorage() });
const identifyUser = require("../middlewares/auth.middleware");

// post api/post
postRouter.post(
  "/",
  upload.single("image"),
  identifyUser,
  postController.creatPostController,
);

//GET  api/posts/[protected] -onlu authorize can access
postRouter.get("/", identifyUser, postController.getPostController);

//GET api.posts/details/:postid
//-return an detail bout specific post withthe id. also check whether the post belong to the user that is requesting

postRouter.get(
  "/details/:postId",
  identifyUser,
  postController.getPostDetailsController,
);

module.exports = postRouter;
