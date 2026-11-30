const mongoose=require("mongoose")

const StudentSchema=new mongoose.Schema({

  fullName:String,
  email:String,
  rollNo:String,
  department:String,
  year:String,
  semester:String,
  password:String

})
const StaffSchema=new mongoose.Schema({
      fullName:String,
      email:String,
      staffId:String,
      department:String,
      staffSignupCode: String,
      password:String
})

module.exports = {
  Student: mongoose.model("Student", StudentSchema),
  Staff: mongoose.model("Staff", StaffSchema),
};