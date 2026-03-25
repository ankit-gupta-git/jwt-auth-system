import app from "./src/app.js";
import connectDB from "./src/config/database.js";
import authRoutes from "./src/routes/authRoutes.js"; 

const PORT = process.env.PORT || 8000;

connectDB();

app.get("/", (req, res) => {
  res.send("API is working fine");
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});