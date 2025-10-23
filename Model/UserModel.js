const mongoose = require("mongoose");

const user = {
    name:{
        type:String,
        require:true
    },
    email:{
        type:String,
        require:true,
        unique:true,
    },
    password:{
        type:String,
        require:true
    }
}


const userSchema = new mongoose.Schema(user);

const UserModel = mongoose.model("user",userSchema);

module.exports=UserModel;