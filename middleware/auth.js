const jwt=require("jsonwebtoken")
const isLoggedIn=(req,res,next)=>{
    const token=req.cookies.token
    console.log("Middleware Running")
    if(!token){
        return res.send("Please Login first")
    }
    const decoded=jwt.verify(token,"mysecretkey")
    req.user=decoded
    console.log("token:",req.cookies.token)
    console.log("decoded:",decoded)

    next()
}

module.exports=isLoggedIn