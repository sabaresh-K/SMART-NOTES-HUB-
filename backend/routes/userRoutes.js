const express=require("express");
const router=express.Router();
const {RegisterStaff, loginStaff,loginStudent,RegisterStudent, getStudent, getStaff}=require("../controller/usercontroller");
const authmiddleware=require("../middleware/authmiddleware")
const authorizedroles=require("../middleware/rolemiddleware")

router.post("/registerstaff",RegisterStaff)
router.post("/registerstudent",RegisterStudent)
router.post("/loginstaff",loginStaff)
router.post("/loginstudent",loginStudent)
router.get("/getstudent",
    authmiddleware,
    authorizedroles("staff","student"),
    getStudent)
router.get("/getstaff",
    authmiddleware,
    authorizedroles("staff"),
    getStaff)



module.exports=router; 
