const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const blacklistModel = require("../models/blacklist.model");
const redis = require("../config/cache");


async function registerUser(req,res) {
    const { username, email, password } = req.body;

    const isAlredyRegistered = await userModel.findOne({
        $or: [
            {
                username: username 
            },
            {
                email: email
            }
        ]
    });

    if(isAlredyRegistered) {
        return res.status(400).json({ message: "User already exists" });
    }


    const hash = bcrypt.hashSync(password, 10);

    const user = await userModel.create({
        username,
        email,
        password: hash
    });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET,{ expiresIn: "1d" });

    res.cookie("token", token);

    return res.status(201).json({ 
        message: "User registered successfully",
        user:{
            id: user._id,
            username: user.username,
            email: user.email
        } 
    });
}

async function loginUser(req,res) {
    const { username, email, password } = req.body;

    const user = await userModel.findOne({
        $or: [
            {
                username: username
            },
            {
                email: email
            }
        ]
    }).select("+password");

    if(!user) {
        return res.status(400).json({ message: "Invalid credentials" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if(!isPasswordValid) {
        return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET,{ expiresIn: "1d" });

    res.cookie("token", token);

    return res.status(200).json({
        message: "User logged in successfully",
        user:{ 
            id: user._id,
            username: user.username,
            email: user.email
        }
    });
}

async function getMe(req,res) {
    const user = await userModel.findById(req.user.id);

    return res.status(200).json({
        message: "User fetched successfully",
        user
    });
}

async function logoutUser(req,res){
    
    const token = req.cookies.token;

    res.clearCookie("token");

    await redis.set(token, Date.now().toString(),"EX",60*60); 
    // await blacklistModel.create({ token });

    return res.status(200).json({ message: "User logged out successfully" });
}



module.exports = {
    registerUser,
    loginUser,
    getMe,
    logoutUser
}