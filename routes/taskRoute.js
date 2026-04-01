const express = require('express')
const taskController = require('../controllers/taskController')

const router = express.Router()

router.post('/create', taskController.createTask)
router.get("/getAllTasks",taskController.findALLTasks)
router.get('/getTask/:id',taskController.getAllTasks)
router.put('/updateTask',taskController.updateTask)



module.exports = router