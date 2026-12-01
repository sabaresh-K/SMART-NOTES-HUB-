const express=require("express");
const router=express.Router();
const {RegisterStaff, loginStaff,loginStudent,RegisterStudent, getStudent, getStaff}=require("../controller/usercontroller")

router.post("/registerstaff",RegisterStaff)
router.post("/registerstudent",RegisterStudent)
router.post("/loginstaff",loginStaff)
router.post("/loginstudent",loginStudent)
router.get("/getstudent",getStudent)
router.get("/getstaff",getStaff)



module.exports=router; 
