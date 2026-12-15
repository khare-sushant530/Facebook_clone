const express = require("express");
const authRouter = express.Router();
const authController = require("../src/controllers/auth.controller");
const userModel = require("../src/models/user.model");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");

// post -/api/auth
authRouter.post("/register", authController.registerController);

//post -/api/login
authRouter.post("/login", authController.loginController);

module.exports = authRouter;
