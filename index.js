const express=require("express")

const connectToMongodB=require("./config/db")
const Task=require("./models/task")
const cookieParser=require("cookie-parser")

const app=express()
app.set("view engine","ejs")
connectToMongodB()
const taskRoutes=require("./routes/taskRoutes")
const userRoutes=require("./routes/userRoutes")
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cookieParser());

// const session=require("express-session")
// app.use(session({
//     secret:"mysecretkey",
//     resave:false,
//     saveUninitialized:false,
// }))

app.get("/",async (req,res)=>{
    const tasks=await Task.find()
    res.render("home",{tasks})
})

app.post("/tasks/:id/delete",async (req,res)=>{
    await Task.findByIdAndDelete(req.params.id)
    // res.json({
    //     message:"hello"
    // })
    res.redirect("/")
})

app.get("/tasks/:id/edit",async(req,res)=>{
    const task=await Task.findById(req.params.id)
    res.render("edit",{task})
})
app.post("/tasks/:id/update",async(req,res)=>{
    await Task.findByIdAndUpdate(req.params.id,{
        title:req.body.title,

    })
    res.redirect("/")
})
app.get("/tasks/stats",async(req,res)=>{
    const totalTasks=await Task.countDocuments()
    const pendingTasks=await Task.countDocuments({status:"pending"})
    const completedTasks=await Task.countDocuments({status:"completed"})
    res.render("stats",{totalTasks,pendingTasks,completedTasks})
})

app.get("/tasks/status",async(req,res)=>{
    const completedtasks=await Task.find({status:"completed"})
    const pendingtasks=await Task.find({status:"pending"})
    
    res.render("status",{completedtasks,pendingtasks})
})
app.use("/",userRoutes)
app.use("/",taskRoutes)






app.listen(5000,()=>{
    console.log("Server running on port 5000")


})
