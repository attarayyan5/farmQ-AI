import mongoose from 'mongoose';
import bcrypt from 'bcryptjs'
const userSchema=new mongoose.Schema({
    username:{
        type:String,

    },
    email:{
        type:String,
        required:[true,"EMAIL IS REQUIRED"]
    },
    phone:{
        type:Number,
        required:[true,"Moccbile No IS REQUIRED"]
    },
    password:{
        type:String,
        required:[true,"PASSWORD IS REQUIRED"]
    },
    role: {
        type: String,
        enum: ["super-admin", "admin", "farmer"],
        default: "farmer",
    },

    refreshToken: {
        type: String,
        default:null
    },
    profileImage: {
    type: String,
    default: "",
},

profileImageId: {
    type: String,
    default: "",
},
},{timestamps:true})

userSchema.pre("save",async function(next){
    if(!this.isModified("password")){
        return 
    }
    this.password=await bcrypt.hash(this.password,10);

    return
})

userSchema.methods.comparePassword=async function(password){
    return await bcrypt.compare(password,this.password);
}


const User=mongoose.model("User",userSchema);

export default User;
