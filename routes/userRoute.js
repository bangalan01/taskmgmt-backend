const express = require("express")
const router =express.Router()

const userController = require ('../controllers/userController');
const { Model } = require("sequelize");

router.post ("/createUser",userController.createUser)





Model.exports = router