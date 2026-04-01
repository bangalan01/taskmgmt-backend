const express = require("express")
const router =express.Router()

const userController = require ('../controllers/userController');
const { Model } = require("sequelize");

// router.post ("/createUser",userController.)
router.get('/getAllUsers',userController.getAllUsers)
router.post('/login',userController.login)
router.post('/register',userController.register)




module.exports = router