const mongoose=require("mongoose")
const connectToMongodB=async ()=>{
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/taskManager")
        console.log("MongoDB connected")
    }
    catch (error){
        console.log(error)
    }

}

module.exports=connectToMongodB