const { pool } = require("../db/db")
const { requiredSigninBody } = require("../types/types")
const bcrypt = require("bcrypt");
const jwt = require('jsonwebtoken')
const JWT_SECRET = 'SomeRandomString'
async function UserSignup(req,res)
{
    const parsedDataWithSuccess=requiredSigninBody.safeParse(req.body)
    if (!parsedDataWithSuccess.success) {
        return res.json({
            message: "Message incorrect format",
            error: parsedDataWithSuccess.error.issues.map(e => e.message)
        })
    }
    
    const query1 = `
    SELECT * FROM users WHERE username='${parsedDataWithSuccess.data.username}'`
    const response = await pool.query(query1)
    
    if (response.rows.length == 1) {
        return res.status(400).json({
            success: false,
            data: "User already exists!"
        })
    }
    const hashedPassword = await bcrypt.hash(parsedDataWithSuccess.data.password, 10);
    const query2 = `
    INSERT INTO users (username, password)
    VALUES ('${parsedDataWithSuccess.data.username}', '${hashedPassword}')`
    await pool.query(query2)
    res.status(200).json({
        success: true,
        data: "User added successfully!"
    })
}
async function UserSignin(req,res)
{
   const parsedDataWithSuccess=requiredSigninBody.safeParse(req.body)
    if (!parsedDataWithSuccess.success) {
        return res.json({
            message: "Message incorrect format",
            error: parsedDataWithSuccess.error.issues.map(e => e.message)
        })
    }
    
    const query1 = `
    SELECT * FROM users WHERE username='${parsedDataWithSuccess.data.username}'`
    const response = await pool.query(query1)
    
    if (response.rows.length == 0) {
        return res.status(400).json({
            success: false,
            data: "Invalid Login Credentials!"
        })
    }
    const user=response.rows[0]
    const passwordMatch = await bcrypt.compare(
         parsedDataWithSuccess.data.password,
        user.password
    );
    if(!passwordMatch)
    {
        return res.status(400).json({
            success: false,
            data: "Invalid Login Credentials!"
        })
    }
    const userId = response.rows[0].id; 
    let token = ''
        token = jwt.sign({
            userId: userId
        }, JWT_SECRET)
         res.status(200).json({
            success: true,
            token: token
        })
    
    
}
module.exports={
    UserSignup,
    UserSignin
}