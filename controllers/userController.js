const bcryptjs = require('bcryptjs')
const User = require('../models/userModel')
const jwt = require('jsonwebtoken')


async function register(req, res) {
const {name,email,password,contactNumber}=req.body

    try{
        regUser = await User.findOne({where:{email:email}})
    
      if(!regUser){
      
        res.status(400).send({ msg: "email created already" })
      }else{
         const salt = await bcryptjs.genSalt(8)
            const hashPassword = await bcryptjs.hash(password,salt)

             newUser = await User.create({
                name:name,
                email:email,
                password:hashPassword,
                contactNumber:contactNumber
            })
            res.status(200).send({ success: true, msg: "User registered successfully" })
        }

    } catch (error) {
        res.status(500).send({ success: false, msg: "Server Error" })
    }
}

async function login(req, res){
    const {email,password} = req.body

   const alreadyUser = await User.findOne({where:{email:email}})
   console.log(alreadyUser)

    if(!alreadyUser){
        res.status(400).send({msg:"User not found"})
    }else{
        checkPassword = await bcryptjs.compare(password,alreadyUser.password)
        if(!checkPassword){
            res.status(400).send({msg:"Invalid Password"})
        }else{
            const ID = alreadyUser.id
            const genToken = jwt.sign({ID:ID},"radhey",{expiresIn:"1hr"})
            res.status(202).send({msg:"Login Successfull",token:genToken})
        }
    }
}


async function getAllUsers(req,res) {
    try{
       const allUsers = await User.findAll(req.body)
        res.status(200).send({success:true,User:allUsers});
    }
        catch(error){
            res.status(500).send({success:false,msg:"error"})
        
    }
}




module.exports ={
    register,
getAllUsers,
login
}