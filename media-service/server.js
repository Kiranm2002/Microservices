import express from "express";
import cors from "cors";
import mediaRoutes from "./routes/mediaRoutes.js";

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));


app.use("/api/media", mediaRoutes);

app.listen(5000, () => console.log("Media Service running on 5000"));
