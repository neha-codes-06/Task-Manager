const express=require("express")
const router=express.Router()

const {getRegisterPage,RegisterUser,getLoginPage,LoginUser,LogoutUser,showallTask}=require("../controllers/userController")


router.get("/register",getRegisterPage)
router.post("/register",RegisterUser)
router.get("/login",getLoginPage)
router.post("/login",LoginUser)
router.get("/logout",LogoutUser)


module.exports=router