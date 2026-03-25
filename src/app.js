import express from "express";
import morgan from "morgan"; //middleware for logging, a logger for node.js and the browser, it simplifies the process of logging requests to your application such as method, url, status code, response time, etc.
import authRouter from "./routes/auth.routes.js";

const app = express();

app.use(morgan("dev")); //dev is for development mode
app.use(express.json()); //middleware for json data

app.use("/api/auth", authRouter); //use the authRouter for the /api/auth route

export default app;
