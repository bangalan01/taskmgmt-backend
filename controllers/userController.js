const User = require('../models/userModel')


async function createUser(req, res) {


    try {

        console.log(req.body)
        newUser = await User.create(req.body)
        console.log(newUser)
        res.status(200).send({ success: true, msg: "User created successfully" })


    } catch (error) {
        res.status(500).send({ success: false, msg: " Error" })

    }




}






module.exports = {
createUser
}