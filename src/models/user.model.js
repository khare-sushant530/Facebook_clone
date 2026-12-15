const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    unique: [true, "user name already exists"],
    required: [true, "Username required"],
  },
  email: {
    type: String,
    unique: [true, "email name already exists"],
    required: [true, "email required"],
  },
  password: {
    type: String,
    required: [true, "PAssword is required"],
  },
  bio: String,
  profileImage: {
    type: String,
    default:
      "user-https://ik.imagekit.io/sushantimage/Test_vZ79vZ7K0?updatedAt=1796996126096.jpg",
  },
});

const userModel = mongoose.model("user",userSchema)

module.exports = userModel