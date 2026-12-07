const express=require("express");
const router=express.Router();
const { getStudent, getStaff,updatestaffprofile,updatestudentprofile}=require("../controller/usercontroller");
const authmiddleware=require("../middleware/authmiddleware")
const authorizedroles=require("../middleware/rolemiddleware")

router.get("/getstudent",
    authmiddleware,
    authorizedroles("staff","student"),
    getStudent)

router.get("/getstaff",
    authmiddleware,
    authorizedroles("staff"),
    getStaff)

router.patch("/updatestudent",
    authmiddleware,
    authorizedroles("staff","student"),
    updatestudentprofile)

router.patch("/updatestaff",
    authmiddleware,
    authorizedroles("staff"),
    updatestaffprofile)

module.exports=router; 
