import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import generateToken from "../config/token.js";

export const signup = async (req, res) => {
    try {
        const {name, email, password, image} = req.body;
        if(!name || !email || !password){
            return res.status(400).json({ message: "All fields are required" }); 
        }
        // user validation 
        let user = await User.findOne({email});
        if(user){
            return res.status(400).json({ message: "User already exists" });
        }
        // password hash 
        const hashedPassword = await bcrypt.hash(password, 10);

        // User Create 
        user = await User.create({
            name,
            email,
            password: hashedPassword,
            image
        });

        // Token Create
        let token;
        try {
            token = await generateToken(user._id);
        } catch (error) {
            return res.status(500).json({ message: error.message });
        };
        



        //Cookie parser
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 24 * 60 * 60 * 1000
        });

        return res.status(201).json({ 
            message: "User created successfully",
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                image: user.image
            }
        });
        
    } catch (error) {
        return res.status(500).json({ message: error.message });
        
    }

};

// Login 
export const login = async (req, res) => {
    try {
        let {email, password} = req.body;

        let existUser = await User.findOne({email});
        if(!existUser){
            return res.status(400).json({ message: "User does not exist" });
        }

        const isMatch = await bcrypt.compare(password, existUser.password);
        if(!isMatch){
            return res.status(400).json({ message: "Invalid credentials" });
        }
        // Token Create
        let token;
        try {
            token = await generateToken(existUser._id);
        } catch (error) {
            return res.status(500).json({ message: error.message });
        };
        
        //Cookie parser
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 24 * 60 * 60 * 1000
        });

        return res.status(200).json({ message: "User logged in successfully" });
        
    } catch (error) {
        return res.status(500).json({ message: error.message });
        
    }
};

//logout
export const logout = async (req, res) => {
    try {
        await res.clearCookie("token");
        return res.status(200).json({ message: "User logged out successfully" });
        
    } catch (error) {
        return res.status(500).json({ message: error.message });
        
    }
};