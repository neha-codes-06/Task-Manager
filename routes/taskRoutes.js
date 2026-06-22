const express=require("express")
const router=express.Router()
const isLoggedIn=require("../middleware/auth")
const {createTask,getTasks,getTaskbyId, updateTask,deleteTask,getTasksStats}=require("../controllers/taskController")
router.post("/tasks",isLoggedIn,createTask)
router.get("/tasks",isLoggedIn,getTasks)

router.post("/",createTask)
router.get("/",getTasks)
router.get("/stats",getTasksStats)
router.get("/:id",getTaskbyId)
router.patch("/:id",updateTask)
router.delete("/:id",deleteTask)



module.exports=router
