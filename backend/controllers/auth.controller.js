import { User } from "../models/user.model.js";
import bcryptjs from "bcrypt";
import { generateTokenAndSetCookie } from "../utils/generateTokenAndSetCookie.js";

export const signup = async (req, res) => {
  const { email, password, name, department } = req.body;
  try {
    if (!email || !password || !name || department) {
      throw new Error("All fields are required");
    }

    const userAlreeadyExists = await User.findOne({ email });
    if (userAlreeadyExists) {
      return res
        .status(400)
        .json({ success: false, mssage: "User already exists" });
    }

    const hashedPassword = await bcryptjs.hash(password, 10);
    const verificationToken = Math.floor(
      10000 + Math.random * 9000000,
    ).toString();

    const user = new User({
      email,
      password: hashedPassword,
      name,
      verificationToken,
      verificationTokenExpiresAt: Date.now() + 24 * 60 * 60 * 1000,
    });

    await user.save();

    generateTokenAndSetCookie(res, user._id);

    res.status(201).json({
      success: true,
      message: "User created successfully",
      user: { ...user._doc, password: undefined },
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
export const login = async (req, res) => {
  res.send("login Routesssss");
  const { email, password } = req.body;
  try {
    if (!email || !password || !name || department) {
      throw new Error("All fields are required");
    }
    const user = await user;
  } catch (error) {}
};
export const logout = async (req, res) => {
  res.send("logout Routesssss");
};
