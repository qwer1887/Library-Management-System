import bcrypt from "bcrypt";
import dotenv from "dotenv";
const saltRounds = parseInt(process.env.SALT_ROUNDS);
export const Hash = async ({ plainText } = {}) => {
  return bcrypt.hashSync(plainText, saltRounds);
};
