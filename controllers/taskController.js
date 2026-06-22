const Task=require("../models/task")
const createTask=async (req,res)=>{
    const userId=req.user.userId
    console.log(req.user)
    const task=await Task.create({
        
        title:req.body.title,
        priority:req.body.priority,
        category:req.body.category,
        description:req.body.description,
        status:req.body.status,
        user:userId,


    })
    res.redirect("/")
}

// app.post("/tasks",async (req,res)=>{
//     const userId=req.user.userId
//     console.log(req.user)
//     const task=await Task.create({
        
//         title:req.body.title,
//         priority:req.body.priority,
//         category:req.body.category,
//         description:req.body.description,
//         status:req.body.status,
//         user:userId,


//     })
//     res.redirect("/")
// })

const getTasks=async (req,res)=>{
    console.log(req.query)
    try{
        // const filter={}
        // filter.user=req.user.userId
        // if(req.query.status){
        //     filter.status=req.query.status
        // }
        // if(req.query.priority){
        //     filter.priority=req.query.priority
        // }
        // if(req.query.category){
        //     filter.category=req.query.category
        // }
        const search=req.query.search ||"";
        const priority=req.query.priority ||"";
        const status=req.query.status ||""
        const query={
            user:req.user.userId
        }
        if(search){
            query.title={
                $regex:search,
                $options:"i"
            };
        
        }
         if(priority){
            query.priority=priority
        }
        if(status){
            query.status=status
        }

       



        const tasks=await Task.find(query)
           
    // priority:priority,
    // status:status

        res.render("tasks",{tasks})


    }
    catch(error){
        res.status(500).json({
            message:error.message
        })
    }
}

const getTaskbyId=async (req,res)=>{
    try{
        const task=await Task.findById(req.params.id)
        if(!task){
            return res.status(404).json({
                message:"Task not found"
            })
        }
        res.status(200).json(task)
    }
    catch(error){
        res.status(500).json({
            message:error.message
        })
    }
}

const updateTask=async (req,res)=>{
    try{
        const task=await Task.findByIdAndUpdate(req.params.id,req.body,{new:true})
        res.status(200).json(task)
    }
    catch(error){
        res.status(500).json({
            message:error.message
        })
    }
}

const deleteTask=async (req,res)=>{
    try{
        const task=await Task.findByIdAndDelete(req.params.id)
        res.status(200).json({
            message:"Task deleted successfully"
        })
    }
    catch(error){
        res.status(500).json({
            message:error.message
        })
    }
}

const getTasksStats=async (req,res)=>{
    try{
        const totalTasks=await Task.countDocuments({
            user:req.user.userId
        })
        const completedTasks=await Task.countDocuments({
             user:req.user.userId,
            status:"completed"})
        const pendingTasks=await Task.countDocuments({
             user:req.user.userId,
            status:"pending"})
        res.status(200).json({
            totalTasks,
            completedTasks,
            pendingTasks,
        })
    }catch(error){
        res.status(500).json({
            message:error.message
        })
          
        
    }
}


module.exports={
    createTask,
    getTasks,
    getTaskbyId,
    updateTask,
    deleteTask,
    getTasksStats,
    
}

