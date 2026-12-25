// login karege token cookies me dal denge
// logout me token cokies se delete karege

import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import genToken from "../util/token.js";

export const signUp = async (req, res) => {
  try {
    const { fullName, email, password, mobile, role } = req.body;
    // ab check karo ki email pehele se hai to login karne bolo;

    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({
        message: "user already exist",
      });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: "Password atleast 6 Character" });
    }
    if (mobile.length < 10) {
      return res.status(400).json({ message: "Password atleast 10 digits" });
    }
    const hashPassword = await bcrypt.hash(password, 10);
    user = await User.create({
      fullName,
      email,
      mobile,
      role,
      password: hashPassword, //iski value change hui isliye bakio ki value same hi hai isliey jab key or value ki value same hi hai to ek hi likhte hai.
    });

    const token = await genToken(user._id);
    res.cookie("token", token, {
      // sabse pehle kis naam se cookie me token ko rkhege, cookie ek bht bada obj hai to key or value ke form me rahega isliey ek key jo ki abhi token hai or uski value token jo ki upar dekho thik upar const token likha hoga wahi se ayega ban  ke ab property den ahoga kuch ki kab expire hogi oe security ye sab
      secure: false,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, //7d nahi likh sakte milisec me rakhte hai
      httpOnly: true,
    });

    return res.status(201).json({
      user,
    });
  } catch (error) {
    return res.status(500).json(`sign up error ${error}`);
  }
};

export const signIn = async (req, res) => {
  try {
    const { email, password } = req.body;
    // ab check karo ki email pehele se hai to login karne bolo;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        message: "user not found",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "incorrect Password" });
    }

    // ab agar sahi hoga to sign hoga or ek token gen hoga or cookies me store hoga.

    const token = await genToken(user._id);
    res.cookie("token", token, {
      // sabse pehle kis naam se cookie me token ko rkhege, cookie ek bht bada obj hai to key or value ke form me rahega isliey ek key jo ki abhi token hai or uski value token jo ki upar dekho thik upar const token likha hoga wahi se ayega ban  ke ab property den ahoga kuch ki kab expire hogi oe security ye sab
      secure: false,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, //7d nahi likh sakte milisec me rakhte hai
      httpOnly: true,
    });

    return res.status(200).json({
      user,
    });
  } catch (error) {
    return res.status(500).json(`sign In error ${error}`);
  }
};

export const signOut = async (req, res) => {
  try {
    res.clearCookie("token");
    return res.status(200).json({ message: "Logged out" });
  } catch (error) {
    res.status(500).json(`sign out error ${error}`);
  }
};