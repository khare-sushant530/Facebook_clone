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
  //->can't store id in array coz it required large storage(maximun goes in GB) and the maximum size of mongoDb atlas is 16MB
  //->Edge collection : An Edge Collection (set of document) is a separate collection that stores relationships between two documents.
  //->Storage is not the problem in DataBsase Read and write operations are get more costly for us if not manage properly
});

const userModel = mongoose.model("user", userSchema);

module.exports = userModel;
