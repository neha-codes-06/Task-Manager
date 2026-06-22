const User=require("../models/userModels")
const jwt=require("jsonwebtoken")
const getRegisterPage=(req,res)=>{
    res.render("register")
}
const RegisterUser=async(req,res)=>{
    const user=await User.create(req.body)
    // console.log(user)
    res.send("User Created")
   
}

const getLoginPage=async(req,res)=>{
    res.render("login")
}

const LoginUser=async(req,res)=>{
    const {email,password}=req.body
    const user=await User.findOne({email})
    console.log(user)
    if(!user){
        return res.send("User not found")
    }
    if(password!==user.password){
        return res.send("Wrong Password")
    }
    const token=jwt.sign(
        {userId:user._id},
        "mysecretkey",
        {expiresIn:"1h"}
    )
    res.cookie("token",token)
     res.redirect("/")
    console.log(token)
    // req.session.userId=user._id
    // console.log(req.session)
   
}

const LogoutUser=async(req,res)=>{
    res.clearCookie("token")
    res.redirect("/login")
   
        
    
}


module.exports={
    getRegisterPage,
    RegisterUser,
    getLoginPage,
    LoginUser,
    LogoutUser,
    
  
}