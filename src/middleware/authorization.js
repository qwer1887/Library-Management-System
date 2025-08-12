import { userRole } from "../DB/models/user.model.js";

export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      throw new Error("User not authenticated", { cause: 401 });
    }
    if (!roles.includes(req.user.role)) {
      throw new Error("Access denied. Insufficient permissions", {
        cause: 403,}); }

    next();
  };
};

export const adminOnly = authorize(userRole.admin);
export const memberOrAdmin = authorize(userRole.member, userRole.admin);

export default authorize;
