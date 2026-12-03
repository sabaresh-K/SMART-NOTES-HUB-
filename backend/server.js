const express=require("express")
const cors=require("cors")
const connectDB = require("./config/db")
const dotenv=require("dotenv")
dotenv.config()
connectDB()
const app = express()
app.use(cors())
app.use(express.json())

const userRoutes=require("./routes/userRoutes")
const authRoutes=require("./routes/authRoutes")
app.use("/api/users",userRoutes)
app.use("/api/auth",authRoutes)


app.listen(5000,()=>
{
    console.log("the backend is running on the port 5000")
})
