const { Student, Staff } = require("../models/user")
const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")
const dotenv=require("dotenv")
dotenv.config()

const { PutObjectCommand,GetObjectCommand } = require("@aws-sdk/client-s3");
const crypto = require("crypto");
const s3 = require("../config/s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");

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


const uploadstaffprofilephoto=async(req,res,next)=>{
    try{
        if(!req.file)
        {
            return res.status(400).json({
                success:false,
                message:"the file is required "
            })
        }
        const fileExtension = req.file.mimetype.split("/")[1];
        const fileName = `profile-photos/${req.user.id}/${crypto.randomUUID()}.${fileExtension}`;

        const command = new PutObjectCommand({
            Bucket: process.env.AWS_S3_BUCKET_NAME,
            Key: fileName,
            Body: req.file.buffer,
            ContentType: req.file.mimetype
        });

        await s3.send(command);

        const updatedUser = await Staff.findByIdAndUpdate(
        req.user.id,
        {
            profilePhotoKey: fileName
        },
        {
            new: true
        }
    );

    if (!updatedUser) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }
    res.status(200).json({
        success: true,
        message: "Profile photo uploaded successfully",
        profileimagekey:fileName
    });
    }
    catch(error)
    {
        next(error);
}
}

const uploadstudentprofilephoto=async(req,res,next)=>{
    try{
        if(!req.file)
        {
            return res.status(400).json({
                success:false,
                message:"the file is required "
            })
        }
        const fileExtension = req.file.mimetype.split("/")[1];
        const fileName = `profile-photos/${req.user.id}/${crypto.randomUUID()}.${fileExtension}`;

        const command = new PutObjectCommand({
            Bucket: process.env.AWS_S3_BUCKET_NAME,
            Key: fileName,
            Body: req.file.buffer,
            ContentType: req.file.mimetype
        });

        await s3.send(command);

        const updatedUser = await Student.findByIdAndUpdate(
        req.user.id,
        {
            profilePhotoKey: fileName
        },
        {
            new: true
        }
    );

    if (!updatedUser) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }
    res.status(200).json({
        success: true,
        message: "Profile photo uploaded successfully",
        profileimagekey:fileName
    });
    }
    catch(error)
    {
        next(error);
}
}

const getstudentprofilephoto=async(req,res,next)=>{
    try{
        const user=await Student.findById(req.user.id)

        if(!user)
        {
            return res.status(404).json({
                success:false,
                message:"user not found"
            })
        }
      if(!user.profilePhotoKey)
        {
            return res.status(404).json({
                success:false,
                message:"profile photo not found"
            })
        }
      const command = new GetObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET_NAME,
      Key: user.profilePhotoKey
});
      const url=await getSignedUrl(s3,
        command,{
            expiresIn:3600
        }
      )

      res.status(200).json({
        success:true,
        message:"profile photo fetched successfully",
        profilephotourl:url
      })
    

    }
    catch(error)
    {
        next(error);
    }
}


const getstaffprofilephoto=async(req,res,next)=>{
    try{
        const user=await Staff.findById(req.user.id)

        if(!user)
        {
            return res.status(404).json({
                success:false,
                message:"user not found"
            })
        }
        if(!user.profilePhotoKey)
        {
            return res.status(404).json({
                success:false,
                message:"profile photo not found"
            })
        }
      const command = new GetObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET_NAME,
      Key: user.profilePhotoKey
});
      const url=await getSignedUrl(s3,
        command,{
            expiresIn:3600
        }
      )

      res.status(200).json({
        success:true,
        message:"profile photo fetched successfully",
        profilephotourl:url
      })
    

    }
    catch(error)
    {
        next(error);
    }
}




module.exports = { getStudent,getStaff,updatestudentprofile,updatestaffprofile,uploadstaffprofilephoto,uploadstudentprofilephoto,getstudentprofilephoto,getstaffprofilephoto}