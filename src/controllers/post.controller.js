const postModel = require("../models/post.model");
const ImageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");
const jwt = require("jsonwebtoken");

const imagekit = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

async function creatPostController(req, res) {
  console.log(req.body, req.file);

  const token = req.cookies.token;

  if (!token) {
    return req.status(401).json({
      message: "token is not valid, Un authorized access",
    });
  }

  let decoded = null;

  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    return res.status(401).json({
      message: "user not authorize ",
    });
  }

  console.log(decoded);

  const file = await imagekit.files.upload({
    file: await toFile(Buffer.from(req.file.buffer), "file"),
    fileName: "Test",
    folder: "FaceBook_Clone_Post",
  });

  //->Post creation based on above data caption imageurl ,,
  const post = await postModel.create({
    caption: req.body.caption,
    imgUrl: file.url,
    user: decoded.id,
  });

  //-> a request has succeeded and led to the creation of a new resource on the server.
  res.status(201).json({
    message: "post created Successfully",
    post,
  });
}

//-Get post Controller
async function getPostController(req, res) {
  const token = req.cookies.token;

  //->in decoded we get user id
  let decoded;

  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    return trs.status(401).json({
      message: "Token Invalid ",
    });
  }

  const userId = decoded.id;

  //return the post as per user request based on user id
  const posts = await postModel.find({
    user: userId,
  });

  res.status(200).json({
    message: "post fetch succesfully",
    posts,
  });
}

//GET api.posts/details/:postid
//-return an detail bout specific post withthe id. also check whether the post belong to the user that is requesting
async function getPostDetailsController(req, res) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "UnAuthorized token",
    });
  }

  let decoded;

  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    return re.status(401).json({
      message: "Invalid Token",
    });
  }

  const userId = decoded.id;
  const postId = req.params.postId;

  //fetch post by ID
  const post = await postModel.findById(postId);

  //if not get the post
  if (!post) {
    return res.status(404).jaon({
      message: "post Not found.",
    });
  }

  //check is the post id and user id is valid or not
  const isValidUser = post.user.toString() === userId;

  if (!isValidUser) {
    return res.status(403).json({
      message: "Forbidden content",
    });
  }

  //if the requested user has created the post
  return res.status(200).json({
    message: "Post fetched successfully",
    post,
  });
}

module.exports = {
  creatPostController,
  getPostController,
  getPostDetailsController,
};
