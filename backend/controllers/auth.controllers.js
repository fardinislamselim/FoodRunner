import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import genToken from "../utils/token.js";

const singUp = async (req, res) => {
  try {
    const { name, email, password, mobile, role } = req.body;
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "User already exist!" });
    }
    if (password.leangth < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 charactrs long",
      });
    }
    if (mobile.leangth < 11) {
      return res.status(400).json({
        message: "Mobile number must be at least 11 charactrs long",
      });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    user = await User.create({
      name,
      email,
      password: hashedPassword,
      mobile,
      role,
    });

    return res.status(201).json({ user });
  } catch (error) {
    return res.sstatus(500).json({ message: "Internal Server Error" });
  }
};

const singIn = async (req, res) => {
  try {
    const { email, password } = req.body;
    let user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found!" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return (res, status(400).json({ message: "Invalid credentials!" }));
    }
    const token = genToken(user._id);
    res.cookie("token", token, {
      secure: false,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    return res.status(200).json({ user });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const singOut = (req, res) => {
  try {
    res.clearCookie("token");
    return res.status(200).json({ message: "Logged out successfully!" });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export { singUp, singIn, singOut };
