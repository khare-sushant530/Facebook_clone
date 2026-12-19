const jwt = require("jsonwebtoken");

//->fetch the token from the request , and Read the token to tell which user has requested
async function identifyUser(req, res, next) {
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

  //set the user data in req.user
  req.user = decoded;

  //forward the request next
  next();
}

module.exports = identifyUser;
