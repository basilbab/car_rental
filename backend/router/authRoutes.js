const express=require('express')
const { UserSignup, UserSignin } = require('../controller/authController')
const authRouter=express.Router()
authRouter.post('/signup',UserSignup)
authRouter.post('/signin',UserSignin)
module.exports={
    authRouter
}