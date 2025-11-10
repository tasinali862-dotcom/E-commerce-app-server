import jwt from 'jsonwebtoken'

const adminAuth = (req,res,next) => {
    try {
        const {token} = req.headers;

        if (!token) {
            return res.json({success:false,message:"Not Authorized Login Agin"});           
        }

        const token_decode = jwt.verify(token,process.env.JWT_SECRET);

        if (token_decode !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD) {
            console.log("tasin")
            return res.json({success:false,message:"Not Authorized Login Agin"});
        }

        next();

    } catch (error) {
        console.log(error);
        res.json({success:false,message:error.message})
    }
}


export default adminAuth;