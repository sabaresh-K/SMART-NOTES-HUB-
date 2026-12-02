const { Student, Staff } = require("../models/user")
const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")
const dotenv=require("dotenv")
dotenv.config()

const RegisterStudent = async (req, res) => {
    try {
        const { fullName, email, password, rollNo, department, year, semester } = req.body

        if (!fullName || !email || !password || !rollNo || !department || !year || !semester) {
            return res.status(400).json({
                success: false,
                message: "Please fill all the required fields"
            })
        }

        const existingStudent = await Student.findOne({ email })

        if (existingStudent) {
            return res.status(409).json({
                success: false,
                message: "user already exists"
            })
        }
        
        const hashedpassword=await bcrypt.hash(password,10)
        const data = new Student({
            fullName,
            email,
            password:hashedpassword,
            rollNo,
            department,
            year,
            semester
        })

        await data.save()
        res.status(200).json({
            success: true,
            message: "Registered successfully"
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Registration failed"
        })
    }
}

const RegisterStaff = async (req, res) => {
    try {
        const { fullName, email, password, staffId, department, staffSignupCode } = req.body

        if (!fullName || !email || !password || !staffId || !department || !staffSignupCode) {
            return res.status(400).json({
                success: false,
                message: "Please fill all the required fields"
            })
        }


        const existingStaff = await Staff.findOne({ email })

        if (existingStaff) {
            return res.status(409).json({
                success: false,
                message: "user already exists"
            })
        }
        const hashedpassword=await bcrypt.hash(password,10)
        const data = new Staff({
            fullName,
            email,
            password:hashedpassword,
            department,
            staffId
        })

        await data.save()
        res.status(200).json({
            success: true,
            message: "Registered successfully"
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Registration failed"
        })
    }
}

const loginStudent = async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please enter email and password"
            })
        }

        const user = await Student.findOne({ email })

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "the user not found"
            })
        }
        const isvalid=await bcrypt.compare(password,user.password)

        if (!isvalid) {
            return res.status(400).json({
                success: false,
                message: "the password is wrong"
            })
        }
        const token=jwt.sign({
            user:user._id,
            role:"student"
        },
        process.env.JWT_SECRET,{
            expiresIn:process.env.JWT_EXPIRES
        })


        return res.status(200).json({
            success: true,
            message: "the login successful",
            token:token,
            userdata: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
                department: user.department,
                rollNo: user.rollNo,
                year: user.year,
                semester: user.semester,
                role: "student"
            }
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: "Login failed"
        })
    }
}

const loginStaff = async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please enter email and password"
            })
        }

        const user = await Staff.findOne({ email })

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "the user not found"
            })
        }
        
        const isvalid=await bcrypt.compare(password,user.password)

        if (!isvalid) {
            return res.status(400).json({
                success: false,
                message: "the password is wrong"
            })
        }

        const token=jwt.sign({
            user:user._id,
            role:"staff"
        },
        process.env.JWT_SECRET,{
            expiresIn:process.env.JWT_EXPIRES
        })


        return res.status(200).json({
            success: true,
            message: "the login successful",
            token:token,
            userdata: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
                department: user.department,
                staffId: user.staffId,
                role: "staff"
            }
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: "Login failed"
        })
    }
}

const getStudent=async(req,res)=>
{
    try{
        const users=await Student.find().select("-password")
        res.status(200).json({
            success: true,
            message: "Data fetched",
            data: users
    }) 
}catch(error)
    {
        res.status(500).json({
            success:false,
            message:"Data not Fetched",
            data:error
        })
    }
}

const getStaff=async(req,res)=>
{
    try{
        const users=await Staff.find().select("-password")
        res.status(200).json({
            success: true,
            message: "Data fetched",
            data: users
    }) 
}catch(error)
    {
        res.status(500).json({
            success:false,
            message:"Data not Fetched",
            data:error
        })
    }
}

module.exports = { RegisterStudent, loginStaff, loginStudent, RegisterStaff,getStudent,getStaff}