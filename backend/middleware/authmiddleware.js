const jwt = require("jsonwebtoken")
const { Student, Staff } = require("../models/user")

const authmiddleware = async (req, res, next) => {
  try {
    const authheader = req.headers.authorization
    if (!authheader || !authheader.startsWith("Bearer ")) {
    return res.status(401).json({
        success: false,
        message: "Access Denied, Token required"
    })
    }

    const token = authheader.split(" ")[1]
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    const foundUser =(await Student.findById(decoded.user).select("_id role")) || (await Staff.findById(decoded.user).select("_id role"))

    if (!foundUser) {
    return res.status(401).json({
        success: false,
        message: "user not found"
    })
    }

    req.user = {
       id: foundUser._id,
       role: foundUser.role 
      }
    next()
  } catch (error) {
    if (error.name === "TokenExpiredError" || error.name === "JsonWebTokenError") {
    return res.status(401).json({
        success: false,
        message: "Invalid or Expired Token"
      })
    }
    return res.status(500).json({
      success: false,
        message: "Authentication failed."
    } )
  }
}

module.exports = authmiddleware