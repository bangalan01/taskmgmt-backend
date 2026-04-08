const express = require("express")
const router =express.Router()
const userController = require('../controllers/userController')
const {auth} = require('../middleware/auth')
const upload = require('../middleware/multer')

//const { Model } = require("sequelize");

// router.post ("/createUser",userController.)
router.get('/getAllUsers',userController.getAllUsers)
router.post('/login',userController.login)
router.post('/register',upload.single('myFile'),userController.register)
router.get('/getUserInfo', auth, userController.getUserInfo)
router.patch('/updateUser/:user_ID',auth,userController.updateUser)
router.delete('/deleteUser/:user_ID',userController.deleteUser)



module.exports = router