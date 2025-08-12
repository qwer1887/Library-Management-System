import userModel from "../../DB/models/user.model.js";
import {
  Hash,
  Compare,
  generateToken,
  verifyToken,
} from "../../utils/index.js";
//================user Register==========
export const userRegister = async (req, res, next) => {
  const { email, name, password, role } = req.body;
  if (await userModel.findOne({ email })) {
    throw new Error("Email already exists", { cause: 400 });
  }
  const hash = await Hash({ plainText: password });
  const user = await userModel.create({
    name,
    email,
    password: hash,
    role,
  });
  return res.status(201).json({ message: "User created successfully", user });
};
//============== login ==================
export const userLogin = async (req, res, next) => {
  const { email, password } = req.body;
  const user = await userModel.findOne({ email });
  if (!user) {
    throw new Error("User not found", { cause: 400 });
  }
  const match = await Compare({
    plainText: password,
    hashedText: user.password,
  });
  if (!match) {
    throw new Error("Invalid password", { cause: 400 });
  }

  // Use role-specific JWT secret
  let signature;
  if (user.role === "admin") {
    signature = process.env.JWT_SECRET_ADMIN;
  } else {
    signature = process.env.JWT_SECRET_USER;
  }

  const token = generateToken({
    payload: { id: user._id, role: user.role },
    signature: signature,
    options: { expiresIn: "1d" },
  });

  return res
    .status(200)
    .json({ message: "User signed in successfully", user, token });
};
//================= get  Profile=========
export const getProfile = async (req, res, next) => {
  return res.status(200).json({ message: "grt successfully", user: req.user });
};
