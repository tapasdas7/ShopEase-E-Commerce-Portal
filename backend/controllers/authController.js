const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
function makeToken(id) { return jwt.sign({id},process.env.JWT_SECRET,{expiresIn:"1d"}); }
async function signup(req,res) {
    try {
        const name = req.body.name?.trim();
        const email = req.body.email?.trim().toLowerCase();
        const {password} = req.body;
        if (!name || !email || !password) return res.status(400).json({message:"Please fill all fields"});
        if (password.length < 6) return res.status(400).json({message:"Password must have at least 6 characters"});
        if (await User.findOne({email})) return res.status(409).json({message:"Email is already registered"});
        const user = await User.create({name,email,password:await bcrypt.hash(password,10)});
        res.status(201).json({message:"Account created successfully",token:makeToken(user._id),user:{id:user._id,name:user.name,email:user.email}});
    } catch(error) { res.status(500).json({message:"Signup failed"}); }
}
async function login(req,res) {
    try {
        const email = req.body.email?.trim().toLowerCase();
        const {password} = req.body;
        if (!email || !password) return res.status(400).json({message:"Please fill all fields"});
        const user = await User.findOne({email});
        if (!user || !(await bcrypt.compare(password,user.password))) return res.status(400).json({message:"Email or password is incorrect"});
        res.json({message:"Login successful",token:makeToken(user._id),user:{id:user._id,name:user.name,email:user.email}});
    } catch(error) { res.status(500).json({message:"Login failed"}); }
}
module.exports = {signup,login};
