const express=require("express");
const router=express.Router();
const { getStudent, getStaff,updatestaffprofile,updatestudentprofile,uploadstaffprofilephoto,uploadstudentprofilephoto,getstaffprofilephoto,getstudentprofilephoto}=require("../controller/usercontroller");
const authmiddleware=require("../middleware/authmiddleware")
const authorizedroles=require("../middleware/rolemiddleware")

const upload = require("../middleware/uploadimagemiddleware");

router.get("/getstudent",
    authmiddleware,
    authorizedroles("staff","student"),
    getStudent
)

router.get("/getstaff",
    authmiddleware,
    authorizedroles("staff"),
    getStaff
)

router.patch("/updatestudent",
    authmiddleware,
    authorizedroles("staff","student"),
    updatestudentprofile
)

router.patch("/updatestaff",
    authmiddleware,
    authorizedroles("staff"),
    updatestaffprofile
)

router.post("/uploadstudentprofilephoto",
    authmiddleware,
    authorizedroles("student"),
    upload.single("profilePhotoKey"),
    uploadstudentprofilephoto
)

router.post("/uploadstaffprofilephoto",
    authmiddleware,
    authorizedroles("staff"),
    upload.single("profilePhotoKey"),
    uploadstaffprofilephoto
)

router.get("/getstudentprofilephoto",
    authmiddleware,
    getstudentprofilephoto
)

router.get("/getstaffprofilephoto",
    authmiddleware,
    getstaffprofilephoto
)



module.exports=router; 
