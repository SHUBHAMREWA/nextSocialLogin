
import mongoose, { Schema , models } from "mongoose";  


const userSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    address: { type: String, required: false }, // Optional for OAuth users
    password: { type: String, required: false }, // Optional for OAuth users
    image: { type: String, required: false }, // For OAuth profile images
    provider: { type: String, required: false } // Track login provider
  },
  {
    timestamps: true
  }
)


 export  const User = models.User || mongoose.model("User" , userSchema)  ;
