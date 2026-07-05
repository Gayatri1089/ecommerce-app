import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    cartData: {
        type: Object,
        default: {}
    }
}, {minimize: false})

const userModel = mongoose.models.user || mongoose.model("user", userSchema);

export default userModel;

// Whenever user is created, because it has empty object (cartData), mongoDB ignores it but we want cartData to be created To achieve this, use minimize property 