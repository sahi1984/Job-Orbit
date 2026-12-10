// IMPORTS
import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import getDataUri from "../utils/datauri.js";
import cloudinary from "../utils/cloudinary.js";
// CONTROLLER FUNCTIONS
export const register = async (req, res) => {
  try {
    let success = false;
    const { fullname, email, phoneNumber, password, role } = req.body;

    if (!fullname || !email || !phoneNumber || !password || !role) {
      // If any of fields are empty , return an error response
      return res.status(404).json({
        message: "Something is missing",
        success,
      });
    }
    const file = req.file;
    let cloudResponse;
    if (file) {
      const fileUri = getDataUri(file);
      cloudResponse = await cloudinary.uploader.upload(fileUri.content);
    }
    const user = await User.findOne({ email });
    if (user) {
      // If this emailID already exists,then send response 400
      return res.status(400).json({
        message: "User already exists with this email",
        success,
      });
    }
    // Here 10 is the cost factor to convert password to hash..
    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({
      fullname,
      email,
      phoneNumber,
      password: hashedPassword,
      role,
      profile: {
        profilePhoto: cloudResponse?.secure_url || "",
      },
    });
    success = true;
    return res.status(201).json({
      message: "User Created Successfully",
      success,
    });
  } catch (error) {
    console.log(error);
  }
};
export const login = async (req, res) => {
  try {
    let success = false;
    const { email, password, role } = req.body;
    if (!email || !password || !role) {
      // If any of fields are empty , return an error response
      return res.status(404).json({
        message: "Something is missing",
        success,
      });
    }
    let user = await User.findOne({ email });
    // If user not exists, return response..
    if (!user) {
      return res.status(400).json({
        message: "Incorrect Email or Password",
        success,
      });
    }
    // Matches entered password with hashed password stored in DB
    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (isPasswordMatch == false) {
      return res.status(400).json({
        message: "Incorrect Email or Password",
        success,
      });
    }
    // Check Role is Correct or Not...
    if (role !== user.role) {
      return res.status(400).json({
        message: "Account does not exist with current Role",
        success,
      });
    }
    const tokenData = {
      userId: user._id,
    };
    // This token is sent to user so that he does not need to login again and again for each api request..
    const token = jwt.sign(tokenData, process.env.SECRET_KEY, {
      expiresIn: "1d",
    });
    success = true;
    user = {
      _id: user._id,
      fullname: user.fullname,
      email: user.email,
      phoneNumber: user.phoneNumber,
      role: user.role,
      profile: user.profile,
    };
    return res
      .status(200)
      .cookie("token", token, {
        maxAge: 1 * 24 * 60 * 60 * 1000,
        // httpOnly ensures client cannot access cookie using document.cookie
        httpOnly: true,
        // sameSite ensures only same site can send cookie.
        sameSite: "strict",
      })
      .json({
        message: `Welcome back ${user.fullname}`,
        user,
        success,
      });
  } catch (error) {
    console.log(error);
  }
};
export const logout = async (req, res) => {
  try {
    return res.status(200).cookie("token", "", { maxAge: 0 }).json({
      message: "Logged out successfully",
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};
export const updateProfile = async (req, res) => {
  let success = false;
  try {
    const { fullname, email, phoneNumber, bio, skills } = req.body;

    const file = req.file; // For resume
    let cloudResponse;
    // Cloudinary comes here...
    if (file) {
      const fileUri = getDataUri(file);
      cloudResponse = await cloudinary.uploader.upload(fileUri.content);
    }

    // Convert skills string to array
    const skillsArray = skills ? skills.split(",") : [];
    // Authentication middleware..will give user id
    const userId = req.id;
    let user = await User.findById(userId);
    if (!user) {
      return res.status(400).json({
        message: "User Not Found",
        success,
      });
    }
    // Update User Data
    if (fullname) user.fullname = fullname;
    if (phoneNumber) user.phoneNumber = phoneNumber;
    if (email) user.email = email;
    if (bio) user.profile.bio = bio;
    if (skills) user.profile.skills = skillsArray;

    // resume comes later here..
    if (cloudResponse) {
      // saves the clodinary url
      user.profile.resume = cloudResponse.secure_url;
      // save the original file name
      user.profile.resumeOriginalName = file.originalname;
    }
    await user.save();
    success = true;
    user = {
      _id: user._id,
      fullname: user.fullname,
      email: user.email,
      phoneNumber: user.phoneNumber,
      role: user.role,
      profile: user.profile,
    };
    return res.status(200).json({
      message: "Profile updated Successfully",
      user,
      success,
    });
  } catch (error) {
    console.log(error);
  }
};
