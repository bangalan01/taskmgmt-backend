const express = require('express')
const taskController = require('../controllers/taskController')

const router = express.Router()

router.post('/create', taskController.createTask)
router.get("/getAllTask",taskController.getAllTasks)



module.exports = router