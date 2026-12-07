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

const updatestudentprofile=async(req,res,next)=>{
    try{
        const{id,fullName,email,rollNo,department,year,semester}=req.body

        if(id===undefined)
        {
            return res.status(400).json({
                success:false,
                message:"the user id required "
            })
        }

        const update={}
        if(fullName!==undefined) update.fullName=fullName;
        if(email!==undefined) update.email=email;
        if(rollNo!==undefined) update.rollNo=rollNo;
        if(department!==undefined) update.department=department;
        if(year!==undefined) update.year=year;
        if(semester!==undefined) update.semester=semester;



        if(Object.keys(update).length===0)
        {
            return res.status(400).json({
                success:false,
                message:"no  new updates are made"||"no valid fields are updated"
            })
        }

        const updateduser= await Student.findByIdAndUpdate(
            id,
            update,{
                new:true,
                runValidators:true
            }
        ).select("-password")

        if(!updateduser)
        {
            return res.status(404).json({
                success:false,
                message:"no user found"
            })
        }
        res.status(200).json({
            success:true,
            message:"the new data updated successfully"
        })

    }catch(error)
    {
        next(error);
    }
}


const updatestaffprofile=async(req,res,next)=>{
    try{
        const{id,fullName,email,staffId,department,staffSignupCode,}=req.body

        if(id===undefined)
        {
            return res.status(400).json({
                success:false,
                message:"the user id required "
            })
        }

        const update={}
        if(fullName!==undefined) update.fullName=fullName;
        if(email!==undefined) update.email=email;
        if(staffId!==undefined) update.staffId=staffId;
        if(department!==undefined) update.department=department;
        if(staffSignupCode!==undefined) update.staffSignupCode=staffSignupCode;



        if(Object.keys(update).length===0)
        {
            return res.status(400).json({
                success:false,
                message:"no  new updates are made"||"no valid fields are updated"
            })
        }

        const updateduser=await Staff.findByIdAndUpdate(
            id,
            update,{
                new:true,
                runValidators:true
            }
        ).select("-password")

        if(!updateduser)
        {
            return res.status(404).json({
                success:false,
                message:"no user found"
            })
        }
        res.status(200).json({
            success:true,
            message:"the new data updated successfully"
        })

    }catch(error)
    {
        next(error);
    }
}




module.exports = { getStudent,getStaff,updatestudentprofile,updatestaffprofile}