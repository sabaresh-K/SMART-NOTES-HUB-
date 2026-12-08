
const dns=require("node:dns")
dns.setServers(["8.8.8.8","1.1.1.1"])


const express=require("express")
const cors=require("cors")
const connectDB = require("./config/db")
const dotenv=require("dotenv")
dotenv.config()
connectDB()
const app = express()

const allowedorigins=[
    "http://localhost:5173","https://smart-notes-hub-dun.vercel.app"
]

const corsOptions={
    origin:function(origin,callback)
    {
        if(!origin)
        {
            return callback(null,true)
        }
        if(allowedorigins.includes(origin))
        {
            return callback(null,true)
        }
        else{
            return callback(new error("Not allowed by cors"))
        }
    },
    methods:["GET","PUT","POST","PATCH","DELETE"],
    AllowedHeader:["content-type","Authorization"]
}

app.use(cors(corsOptions))
app.use(express.json())

const errormiddleware=require("./middleware/errormiddleware")
const limiter=require("./middleware/ratelimitmiddleware")
const userRoutes=require("./routes/userRoutes")
const authRoutes=require("./routes/authRoutes")


app.use("/api/users",limiter,userRoutes)
app.use("/api/auth",limiter,authRoutes)
app.use(errormiddleware)

app.listen(5000,()=>
{
    console.log("the backend is running on the port 5000")
})
