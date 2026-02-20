import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import scrapRoutes from "./src/routes/scrapRoutes.js";

dotenv.config();

const app = express();
const PORT = 8003;

app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST"],
  credentials: true
}));

app.use(express.json());

app.use("/api", scrapRoutes);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
