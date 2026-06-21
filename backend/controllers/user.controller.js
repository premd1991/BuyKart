import User from "../models/user.model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const saltRounds = 12;

export async function handleCreateNewUser(req, res) {
  try {
    const { firstName, lastName, email, password, role } = req.body;

    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({ message: "Required fields are missing" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists with this email" });
    }

    const salt = await bcrypt.genSalt(saltRounds);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await User.create({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      role: role || "user"
    });

    return res.status(201).json({ message: "User created successfully", user: { id: newUser._id, email: newUser.email, role: newUser.role } });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function handleLoginUser(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const dbUser = await User.findOne({ email });
    if (!dbUser) {
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, dbUser.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const accessToken = jwt.sign(
      {
        _id: dbUser._id,
        email: dbUser.email,
        role: dbUser.role,
        name: `${dbUser.firstName} ${dbUser.lastName}`
      },
      process.env.JWT_PRIVATE_KEY,
      { expiresIn: '2h' }
    );

    const refreshToken = jwt.sign(
      { _id: dbUser._id },
      process.env.JWT_PRIVATE_KEY,
      { expiresIn: '7d' }
    );

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 1000 * 60 * 60 * 2, // 2 hours
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
    });

    return res.status(200).json({
      message: "Login successful",
      user: {
        _id: dbUser._id,
        email: dbUser.email,
        role: dbUser.role,
        name: `${dbUser.firstName} ${dbUser.lastName}`
      },
      accessToken
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function handleLogoutUser(req, res) {
  try {
    res.clearCookie("accessToken");
    res.clearCookie("refreshToken");
    return res.status(200).json({ message: "Logged out successfully" });
  } catch (err) {
    return res.status(500).json({ error: "Logout failed" });
  }
}

export async function handleUpdateUser(req, res) {
    try {
        const userId = req.user?._id;
        if (!userId) {
            return res.status(401).json({ message: "Not authorized" });
        }
        const updatedUser = await User.findByIdAndUpdate(userId, req.body, { new: true }).select("-password");
        res.status(200).json(updatedUser);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export async function handleDeleteUser(req, res) {
    try {
        const userId = req.user?._id;
        if (!userId) {
            return res.status(401).json({ message: "Not authorized" });
        }
        await User.findByIdAndDelete(userId);
        res.status(200).json({ message: "User deleted" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export async function handleGetAllUsers(req, res) {
  try {
    const users = await User.find({}).select("-password");
    return res.status(200).json(users);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function handleAdminDeleteUser(req, res) {
  try {
    const userId = req.params.id;
    await User.findByIdAndDelete(userId);
    return res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

