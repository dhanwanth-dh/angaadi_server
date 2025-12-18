import mongoose from "mongoose";

const productschema = mongoose.Schema({
    imag: {
        type: String,
        require: true,
    },
    name: {
        type: String,
        require: true,
    },
    rating: {
        type: Number,
        require: true,
    },
    description: {
        type: String,
        require: true,
    }
})

const productCollection = mongoose.model("products", productschema)

export default productCollection