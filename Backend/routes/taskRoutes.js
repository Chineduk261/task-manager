const router= require('express').Router();
const upload=require('../middleWare/upload')

const taskController= require('../controller/taskController')
router.post('/',upload.single('image'),taskController.createTaskController)
router.get('/',taskController.getTaskController)
router.put('/:id', upload.single('image'),taskController.updateTaskController)
router.delete('/:id',taskController.deleteTaskController)

module.exports=router;