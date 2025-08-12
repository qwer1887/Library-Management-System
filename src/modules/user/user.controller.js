import { Router } from "express";
import * as UC from "./user.service.js";
import validation from "../../middleware/validation.js"
import * as UV from "./user.validation.js"
import authentication from "../../middleware/authentication.js"
const userRouter = Router();
userRouter.post("/register",validation(UV.userRegisterScheme),UC.userRegister)
userRouter.post("/login" ,validation(UV.userLoginScheme),UC.userLogin)
userRouter.get("/profile",authentication,UC.getProfile)
export default userRouter;