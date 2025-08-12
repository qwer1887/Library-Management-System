import Joi from "joi";
import {userRole} from "../../DB/models/user.model.js"
export const userRegisterScheme={
    body:Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().required(),
        name: Joi.string().required(),
        role: Joi.string().valid(userRole.admin,userRole.member).required()        
    })
}
export const userLoginScheme ={
    body:Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().required()
     })
}