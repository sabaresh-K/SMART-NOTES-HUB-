const mongoose=require("mongoose")

const StudentSchema=new mongoose.Schema({

  fullName:String,
  email:String,
  rollNo:String,
  department:String,
  year:String,
  semester:String,
  password:String,
  role:{
    type:String,
    default:"student"
  },
  profilephotoKey:{
    type:String,
    default:null
  }

})
const StaffSchema=new mongoose.Schema({
      fullName:String,
      email:String,
      staffId:String,
      department:String,
      staffSignupCode: String,
      password:String,
      role:{
          type:String,
          default:"staff"
  },
  profilephotoKey:{
    type:String,
    default:null
  }
})

module.exports = {
  Student: mongoose.model("Student", StudentSchema),
  Staff: mongoose.model("Staff", StaffSchema),
};