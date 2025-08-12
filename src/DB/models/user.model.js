import mongoose from "mongoose";
export const userRole={
    member:"member",
    admin:"admin"
}
const userScheme = new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:Object.values(userRole),
        default:userRole.member,
        required:true
    },
    createdAt:{
        type:Date,
        default: Date.now
    }
},{
    timestamps:true
})
const userModel = mongoose.models.User || mongoose.model("User",userScheme);
export default userModel;