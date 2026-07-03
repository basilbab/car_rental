const { pool } = require("../db/db");
const { requiredBookingBody } = require("../types/types")

async function UserBooking(req, res) {
    const parsedDataWithSuccess = requiredBookingBody.safeParse(req.body)
    if (!parsedDataWithSuccess.success) {
        return res.json({
            message: "Message incorrect format",
            error: parsedDataWithSuccess.error.issues.map(e => e.message)
        })
    }

    let userId = req.userId

    const query1 = `
INSERT INTO bookings 
(car_name, days, rent_per_day, status,user_id)
VALUES($1,$2,$3,$4,$5)
RETURNING id
`;

    const response = await pool.query(query1, [
        parsedDataWithSuccess.data.carName,
        parsedDataWithSuccess.data.days,
        parsedDataWithSuccess.data.rentPerDay,
        "booked",
        userId
    ]);


    const bookingId = response.rows[0].id;
    if (bookingId) {
        res.status(201).json(
            {
                success: true,
                data: {
                    "message": "Booking created successfully",
                    "bookingId": bookingId,
                    "totalCost": parsedDataWithSuccess.data.days * parsedDataWithSuccess.data.rentPerDay
                }
            }
        )
    }
}

async function GetUserBooking(req, res) {



    let userId = req.userId

    const query1 = `SELECT * FROM bookings WHERE user_id='${userId}'`;

    const response = await pool.query(query1);



    if (response) {
        res.status(201).json(
            {
                success: true,
                data: response.rows
            }
        )
    }
}

async function GetUserBookingById(req, res) {

    let bookingId = parseInt(req.params.bookingid)

    let userId = req.userId

    const query1 = `SELECT * FROM bookings WHERE user_id='${userId}' AND id='${bookingId}'`;

    const response = await pool.query(query1);

    const data = {
        "id": bookingId,
        "car_name": response.rows[0].car_name,
        "days": response.rows[0].days,
        "rent_per_day": response.rows[0].rent_per_day,
        "status": response.rows[0].status,
        "totalCost": response.rows[0].rent_per_day * response.rows[0].days
    }

    if (response) {
        res.status(201).json(
            {
                success: true,
                data: data
            }
        )
    }
}
async function EditUserBookingById(req, res) {

    const parsedDataWithSuccess = requiredBookingBody.safeParse(req.body)
    if (parsedDataWithSuccess.success) {
        let bookingId = parseInt(req.params.bookingid)

        let userId = req.userId


        const query1 = `UPDATE bookings SET car_name='${parsedDataWithSuccess.data.carName}', days='${parsedDataWithSuccess.data.days}',  rent_per_day='${parsedDataWithSuccess.data.rentPerDay} 'WHERE user_id='${userId}' AND id='${bookingId}'`;

        const response = await pool.query(query1);

        const query2 = `SELECT * FROM bookings WHERE user_id='${userId}' AND id='${bookingId}'`;

        const response2 = await pool.query(query2);


        const data = {
            success: true,
            data: {
                "message": "Booking updated successfully",
                "booking": {
                    "id": bookingId,
                    "car_name": response2.rows[0].car_name,
                    "days": response2.rows[0].days,
                    "rent_per_day": response2.rows[0].rent_per_day,
                    "status": response2.rows[0].status,
                    "totalCost": response2.rows[0].rent_per_day * response2.rows[0].days
                }
            }
        }
        if (response) {
            res.status(201).json(
                {
                    success: true,
                    data: data
                }
            )
        }
    }
    else {
        res.status(201).json(
            {
                success: true,
                data: {
                    "message": "Booking created successfully",
                    "bookingId": bookingId,
                    "totalCost": parsedDataWithSuccess.data.days * parsedDataWithSuccess.data.rentPerDay
                }
            }
        )
    }


}
async function DeleteUserBookingById(req, res) {

    let bookingId = parseInt(req.params.bookingid)

    let userId = req.userId

    const query1 = `DELETE FROM bookings WHERE user_id='${userId}' AND id='${bookingId}'`;

    const response = await pool.query(query1);

    const data = {
        success: true,
        data: {
            "message": "Booking deleted successfully"
        }
    }

    if (response) {
        res.status(201).json(
            {
                success: true,
                data: data
            }
        )
    }
}

module.exports = {
    UserBooking,
    GetUserBooking,
    GetUserBookingById,
    EditUserBookingById,
    DeleteUserBookingById
}