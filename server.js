import express from "express";
import orderRoutes from "./src/routes/order.route.js";
import headsetRoutes from "./src/routes/headset.route.js";
import mongoose from "mongoose";
import dotenv from "dotenv";



dotenv.config();



const app = express();
app.use(express.json());




const mongoUri = process.env.MONGO_URI;
const dbName = process.env.DB_NAME;

if (!mongoUri || !dbName) {
  console.error("Error: Missing MONGO_URI or DB_NAME in environment variables.");
  process.exit(1);
}

mongoose
  .connect(mongoUri, { dbName })
  .then(() => console.log(`MongoDB Connected to database`))
  .catch((err) => console.error(err));



app.use("/api", orderRoutes);
app.use("/api", headsetRoutes);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
