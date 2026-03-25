import { Router } from 'express';
import * as authController from '../controllers/auth.controller.js';
import authRouter from "./auth.routes.js";
import userModel from "../models/user.model.js";
import crypto from "crypto";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

const authRouter = Router();

//POST /api/auth/login
authRouter.post('/register', authController.register);

//POST /api/auth/login
authRouter.post('/login', authController.login);

export default authRouter;