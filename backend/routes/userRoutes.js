const express=require("express");
const router=express.Router();
const { getStudent, getStaff}=require("../controller/usercontroller");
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

module.exports=router; 
