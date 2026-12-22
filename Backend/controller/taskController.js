const taskService = require('../service/TaskService');


async function createTaskController(req, res) {
    try {
        const { title, description, userId } = req.body;

       // console.log("UPLOADED FILE:", req.file);

        const task = await taskService.createTask({
            title,
            description,
            file: req.file,
            userId
        });

       // console.log("SAVED IMAGE URL:", task.imageUrl);

        res.status(201).json(task);

    } catch (error) {
        console.log("CREATE TASK ERROR:", error);
        res.status(400).json({ message: error.message });
    }
}

async function getTaskController(req,res) {
  try {
    const {status, userId} =req.query;
    const tasks = await taskService.getTaskService({status,userId})
    res.json(tasks)
  } catch (error) {
    res.status(400).json({message:error.message});
  }  
}
async function updateTaskController(req, res) {
    try {
       const {id}= req.params;
       const { title, description, status, userId } = req.body;
    const task= await taskService.updateTaskService({id,title, description, status,
      file:req.file, userId});
        res.json(task)
    
    } catch (error) {
        res.status(400).json({message:error.message})
        
    }
}
async function deleteTaskController(req,res) {
    try {
       const {id }= req.params;
       const {userId}=req.body;
    const result= await taskService.deleteTaskService({id,userId}) 
    res.json(result)
    } catch (error) {
        res.status(400).json({message:error.message})
        
    }
}
module.exports={createTaskController,getTaskController,updateTaskController,deleteTaskController}