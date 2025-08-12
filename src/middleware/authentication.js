import jwt from "jsonwebtoken";
import userModel from "../DB/models/user.model.js";
import { verifyToken } from "../utils/index.js";

export const authentication = async (req, res, next) => {
  try {
    const { authorization } = req.headers;
    if (!authorization) {
      throw new Error("Authorization header missing", { cause: 401 });
    }

    const [prefix, token] = authorization.split(" ");
    if (!prefix || !token) {
      throw new Error("Token not provided", { cause: 401 });
    }

    let signature = "";
    if (prefix === "member") {
      signature = process.env.JWT_SECRET_USER;
    } else if (prefix === "admin") {
      signature = process.env.JWT_SECRET_ADMIN;
    } else {
      throw new Error("Invalid token prefix. Use 'member' or 'admin'", {
        cause: 400,
      });
    }

    const decoded = await verifyToken({ token, SIGNATURE: signature });
    if (!decoded?.id) {
      throw new Error("Invalid token payload", { cause: 401 });
    }

    const user = await userModel.findById(decoded.id).select("-password");
    if (!user) {
      throw new Error("User not found", { cause: 404 });
    }

    req.user = user;
    return next();
  } catch (error) {
    // Handle JWT-specific errors
    if (error.name === "JsonWebTokenError") {
      return next(new Error("Invalid token signature", { cause: 401 }));
    }
    if (error.name === "TokenExpiredError") {
      return next(new Error("Token has expired", { cause: 401 }));
    }
    return next(error);
  }
};

export default authentication;
