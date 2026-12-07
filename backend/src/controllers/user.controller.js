import bcrypt from "bcrypt"
import { User } from "../models/user.model.js"
import { AsyncHandler } from "../middlewares/AsyncHandler.middleware.js"
import { ApiError } from "../utils/ApiError.js"
import ApiResponse from "../utils/ApiResponse.js"
import cookieOptions from "../utils/CookieOptions.js"

export const registerUser = AsyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string" ||
    !name.trim() || !email.trim() || !password
  ) {
    throw new ApiError(400, "Name, email, and password are required");
  }

  if (password.length < 8) {
    throw new ApiError( 400,"Password must be at least 8 characters long")
  }

  const existingUser = await User.findOne({
    email: email.trim().toLowerCase(),
  })

  if (existingUser) {
    throw new ApiError(409, "Email is already registered");
  }

  // Hash the password before saving
  const passwordHash = await bcrypt.hash(password, 12);

  const user = await User.create({
    name: name.trim(),
    email: email.trim().toLowerCase(),
    passwordHash,
  })

  const token = user.generateAuthToken();

  const safeUser = {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
  }

  res.status(201)
  .cookie("accessToken", token, cookieOptions)
  .json(
    new ApiResponse(201, "User registered successfully", {
      user: safeUser,
    })
  )
})

export const loginUser = AsyncHandler(async (req, res) => {
  const { email, password } = req.body || {};

  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() || !password
  ) {
        throw new ApiError(400, "Email and password are required");
    }

  const user = await User.findOne({
    email: email.trim().toLowerCase(),
  })

  if (!user) {
    throw new ApiError(401, "Invalid email or password");
  }

  const isPasswordCorrect = await bcrypt.compare( //Compare entered password with the stored hash
    password, user.passwordHash
  )

  if (!isPasswordCorrect) {
    throw new ApiError(401, "Invalid email or password");
  }

  const token = user.generateAuthToken();

  const safeUser = {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
  }

  res.status(200)
  .cookie("accessToken", token, cookieOptions)
  .json(
    new ApiResponse(200, "Login successful",  {
     user : safeUser
    })
  )

})

export const getCurrentUser = AsyncHandler(async (req, res) => {
  const user = req.user;

  if (!user) {
    throw new ApiError(401, "Unauthorized request");
  }

  return res.status(200).json(
    new ApiResponse(200, "Current user fetched successfully", {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    })
  )
})

export const logoutUser = AsyncHandler(async (req, res) => {
  return res
    .status(200)
    .clearCookie("accessToken", cookieOptions)
    .json(
      new ApiResponse(200, "Logout successful", {})
    )
})

export const getAllUsers = AsyncHandler(async (req, res) => {

  const users = await User.find()
    .select("name email role createdAt")
    .sort({ createdAt: -1 });

  const totalUsers = await User.countDocuments();

  return res.status(200).json(
    new ApiResponse(200, "Users fetched successfully", {
      users,
      totalUsers,
    })
  );
})