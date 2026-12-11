const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type : String ,
        required : true ,
        minlength : [3,"The name should be minlength of 3"]
    },
    email: {
        type : String ,
        required : true,
        unique : true,
        lowercase : true
    },
    password: {
        type : String,
        required : true ,
        minlength : [8,"The password should contain mi   n of 8 characters"]
    },
    age: {
        type :Number,
        required : true,
    },
    role: {
        type : String,
        enum: ["user", "admin"],
        default : "user"
    },
    profilePhotoKey:{
        type : String,
        default : null
    }
})

module.exports = mongoose.model("User", userSchema);
