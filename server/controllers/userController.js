const User = require("../models/User");
const generateToken = require("../utils/generateToken.js");

// @desc    Auth user & get token
// @route   POST /api/users/auth
// @access  Public
const authUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      generateToken(res, user._id);
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
      });
    } else {
      res.status(401);
      throw new Error("Invalid email or password");
    }
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Register a new user
// @route   POST /api/users/register
// @access  Public
const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  const userExists = await User.findOne({ email });

  if (userExists) {
    res.status(400);
    throw new Error("User already exists");
  }

  const user = await User.create({
    name,
    email,
    password,
  });

  if (user) {
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
    });
  } else {
    res.status(400);
    throw new Error("Invalid user data");
  }
};

// @desc    Register a new user
// @route   POST /api/users/register
// @access  Public
const  getUsers  = async (req, res, next) => {
  const { pagenumber, perpage} = req.params;

  try {
    const itemsperpage = perpage || 20;
    let total;
     
    total = await User.find().count();
     
    const pages = Math.ceil(total / itemsperpage);
    const page = pagenumber || 1;
    const startfrom = (page - 1) * itemsperpage;
 
      data = await User.find()
        .sort({ _id: -1 })
        .skip(startfrom)
        .limit(itemsperpage);
    

    return res.status(200).json({
      success: true,
      data,
      pages,
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Logout user / clear cookie
// @route   POST /api/users/logout
// @access  Public
const logoutUser = (req, res) => {
  res.cookie("jwt", "", {
    httpOnly: true,
    expires: new Date(0),
  });
  res.status(200).json({ message: "Logged out successfully" });
};

module.exports = {
  authUser,
  logoutUser,
  registerUser,
  getUsers
};
