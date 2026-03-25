
import userModel from "../models/user.model.js";
import crypto from "crypto";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

export async function register(req, res) {

    const { username, email, password } = req.body;

    const isAlreadyExist = await userModel.findOne({
        
        $or: [          //if username or email is already exist then it will return true
            { username },
            { email }
        ]
    });

    if (isAlreadyExist) {
        return res.status(400).json({
            message: "Username or email already exists"
        });
    }

    const hashedPassword = crypto.creteHash("sha256").update(password).digest("hex");

    const user = await userModel.create({ //create a new user
        username,
        email,
        password: hashedPassword
    });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });

    res.status(201).json({
        message: "User registered successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        },
        token
    });
}