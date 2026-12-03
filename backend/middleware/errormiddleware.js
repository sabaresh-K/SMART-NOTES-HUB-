const errormiddleware=async(err,req,res,next)=>{

    const statuscode=err.statuscode()||500
    res.status(statuscode).json({
        message:false,
        message:err.message||"internal server error"
    })
}
module.exports=errormiddleware