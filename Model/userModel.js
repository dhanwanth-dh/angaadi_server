import mongoose from "mongoose";

const schema = mongoose.Schema({
    firstname: {
        type: String,
        require: true,
    },
    lastname: {
        type: String,
        require: true,
    },
    shopname: {
        type: String,
    },
    address: {
        type: String,
        require: true,
    },
    phone: {
        type: Number,
        require: true,
    },
    username: {
        type: String,
        require: true,
        unique: true
    },
    email: {
        type: String,
        require: true,
        unique: true
    },
    password: {
        type: String,
        require: true,
    },
    role: {
        type: String,
        default: "public"
    }
})

const userCollection = mongoose.model("users", schema)
// const productCollection = mongoose.model("byes", schema)
export default userCollection;