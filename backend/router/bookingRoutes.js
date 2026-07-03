const express=require('express')
const { UserSignup } = require('../controller/authController')
const { authMiddleware } = require('../middleware/auth_middleware')
const { UserBooking, GetUserBooking, GetUserBookingById, EditUserBookingById, DeleteUserBookingById } = require('../controller/bookingController')
const bookingRouter=express.Router()
bookingRouter.post('/bookings',authMiddleware,UserBooking)
bookingRouter.get('/bookings/:bookingid',authMiddleware,GetUserBookingById)
bookingRouter.get('/bookings',authMiddleware,GetUserBooking)
bookingRouter.put('/bookings/:bookingid',authMiddleware,EditUserBookingById)
bookingRouter.delete('/bookings/:bookingid',authMiddleware,DeleteUserBookingById)

module.exports={
    bookingRouter
}