import express from "express";
import morgan from "morgan"; //middleware for logging, a logger for node.js and the browser, it simplifies the process of logging requests to your application such as method, url, status code, response time, etc.
import authRouter from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";

const app = express();

app.use(morgan("dev")); //dev is for development mode
app.use(express.json()); //middleware for json data
app.use(cookieParser()); //middleware for cookies

app.use("/api/auth", authRouter); //use the authRouter for the /api/auth route

export default app;
