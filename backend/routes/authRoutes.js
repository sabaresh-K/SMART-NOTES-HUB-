const express=require("express");
const router=express.Router();
const {RegisterStaff, loginStaff,loginStudent,RegisterStudent}=require("../controller/authcontroller");


router.post("/registerstaff",RegisterStaff)
router.post("/registerstudent",RegisterStudent)
router.post("/loginstaff",loginStaff)
router.post("/loginstudent",loginStudent)

module.exports=router; 
