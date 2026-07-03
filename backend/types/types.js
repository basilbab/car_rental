const { z } = require('zod');

const requiredSigninBody = z.object({
    username: z.string()
        .min(1)
        .max(100),

    password: z.string()
        .min(1)
        .max(100)
});
const requiredBookingBody = z.object({
    carName: z.string()
        .min(1)
        .max(100),

    days: z.number()
        .int()
        .min(1, "Days must be at least 1")
        .max(365, "Days cannot be greater than 365"),

    rentPerDay: z.number()
        .int()
        .positive("Rent per day must be positive")
        .max(2000, "Rent per day cannot exceed 2000")
        
});



module.exports={
    requiredSigninBody,
    requiredBookingBody,
    
}