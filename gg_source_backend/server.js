import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import db from "./models/index.js";
import authRoutes from "./routes/authLogin.js"
import adminRoutes from "./routes/usersAddRoutes.js"
import registerAdmin from "./controllers/registerAdmin.js"
import superRoutes from "./routes/superDistributorRoutes.js"
import distributorRoutes from "./routes/distributorRoutes.js"
import dealerRoutes from "./routes/dealerRoutes.js"
import reportRoutes from "./routes/reportRoutes.js"


dotenv.config();
await db.sequelize.sync();
console.log("All models synced successfully!");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: "http://localhost:5173", // ✅ frontend origin specify
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true // ✅ allow credentials (cookies, tokens)
}));
app.use(express.json());

// Routes

//auth
app.use("/api", authRoutes);
app.use("/api/register",registerAdmin)

//admin
app.use("/api/admin",adminRoutes);

//superdistributor
app.use("/api/superdistributor",superRoutes);

//distributor
app.use("/api/distributor",distributorRoutes);

//dealer
app.use("/api/dealer",dealerRoutes)

//report
app.use("/api/report",reportRoutes)



// Start Server + Connect DB
app.listen(PORT, async () => {
  console.log(`Server running on http://localhost:${PORT}`);
  await connectDB(); // Database connection when server starts
});

