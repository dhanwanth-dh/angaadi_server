import mongoose, { connect } from 'mongoose'
import dotenv from 'dotenv'

dotenv.config();

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("Server running:Sucessful")
    } catch (err) {
        console.log(err)
    }
}
export default connectDb