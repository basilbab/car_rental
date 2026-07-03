const express=require('express')
const { authRouter } = require('../router/authRoutes')
const { bookingRouter } = require('../router/bookingRoutes')
const app=express()
app.use(express.json())
app.use('/auth',authRouter)
app.use('/',bookingRouter)

app.listen(3000,()=>{
    console.log('Car rental system working at port 3000');
    
})