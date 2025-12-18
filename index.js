import express from "express";
import cors from "cors"
import dotenv from "dotenv"
import connectDb from "./Db/db.js";
import router from "./Routes/routes.js";

dotenv.config()

const PORT = process.env.PORT || 5000
const app = express()
connectDb();

app.use(cors())
app.use(express.json())
app.use('/sps', router)

app.listen(PORT, () => {
    console.log(`Server running @ ${PORT}`);
})
