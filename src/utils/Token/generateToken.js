import jwt from "jsonwebtoken";

export const generateToken = ({ payload, signature, options } = {}) => {
  // Use the provided signature or fall back to default JWT_SECRET
  const secret = signature || process.env.JWT_SECRET;
  return jwt.sign(payload, secret, options);
};
