const Task = require('../model/Task');

async function createTask({title, description,file,userId}) {
   if(!title || !userId)throw new Error("the field is required");
    
 const newTask = {title, description,imageUrl:null, userId}
 if(file){
    newTask.imageUrl =file.path;
 }
   const task = await Task.create(newTask)
   return task;
}

async function getTaskService({ status, userId }) {
    if (!userId) {
        throw new Error("userId is required");
    }

    const where = { userId };

    if (status) {
        where.status = status;
    }

    const tasks = await Task.findAll({
        where,
        order: [['createdAt', 'DESC']]
    });

    return tasks;
}

async function updateTaskService({
    id,
    title,
    description,
    status,
    file,
    userId
}) {
    const task = await Task.findByPk(id);

    if (!task || String(task.userId) !== String(userId)) {
        throw new Error("Task not found");
    }

    if (
        status !== undefined &&
        status !== '' &&
        status !== 'Pending' &&
        status !== 'Completed'
    ) {
        throw new Error("Status must be Pending or Completed");
    }

    const updates = {};

    if (title !== undefined) updates.title = title;
    if (description !== undefined) updates.description = description;
    if (status !== undefined && status !== '') updates.status = status;
    if (file) updates.imageUrl = file.path;

    await task.update(updates);

    return task;
}

async function deleteTaskService({ id, userId }) {
    const task = await Task.findByPk(id);

    if (!task) {
        throw new Error("Task not found");
    }

    if (String(task.userId) !== String(userId)) {
        throw new Error("Not allowed");
    }

    await task.destroy();

    return { message: 'deleted' };
}
module.exports= { createTask,getTaskService,updateTaskService,deleteTaskService};


