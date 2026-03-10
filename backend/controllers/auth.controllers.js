import User from "../models/user.model.js";
import bcript from "bcryptjs";

const singUp = async (req, res) => {
  try {
    const { name, email, password, mobile, role } = req.body;
    const user = await User.findOne({ email });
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

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      mobaile,
      role,
    });
    return res.status(201).json({ message: "User created successfully" });
  } catch (error) {
    return res.sstatus(500).json({ message: "Internal Server Error" });
  }
};
