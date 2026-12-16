require("dotenv").config();
const jwt = require("jsonwebtoken");

const UserModel = require("../models/UserModel");


module.exports.isLoggedIn = async(req, res, next)=>{
    try{
        const authHeader = req.headers.authorization;
        if(!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                message: "Login Required"
            });
        }
        const token = authHeader.split(" ")[1];
        // attach decode info like id to the req for later routes
        const decoded = jwt.verify(token, process.env.TOKEN_KEY);
        req.user = decoded;
        next();
    }catch(error) {
        console.error(error);
        return res.status(401).json({ message: "Invalid or expired token" });
    }
}