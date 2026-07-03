const jwt = require('jsonwebtoken')
const JWT_SECRET = 'SomeRandomString'
function authMiddleware(req,res,next)
{
    try {
        let token = req.headers.token
            let decodedTocken = jwt.verify(token, JWT_SECRET)
          
            
            if (decodedTocken.userId) {
                req.userId=decodedTocken.userId
                next();
            }
            else {
                return res.json({
                    success: false,
                    data: "Not an authorized user!"
                })
            }
    } catch (error) {
            return res.json({
            success: false,
            data: "Not an authorized user!"
        })
    }
}
module.exports={
    authMiddleware
}