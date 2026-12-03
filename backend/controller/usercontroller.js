const { Student, Staff } = require("../models/user")
const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")
const dotenv=require("dotenv")
dotenv.config()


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
       next(error);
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
          next(error);
    }
}

module.exports = { getStudent,getStaff}