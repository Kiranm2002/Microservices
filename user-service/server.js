import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import userRoutes from "./routes/userRoutes.js";

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));


mongoose.connect("mongodb://user-db:27017/userdb")
  .then(() => console.log("User DB Connected"))
  .catch(err => console.log(err));

app.use("/api/users", userRoutes);

app.listen(4000, () => console.log("User Service running on 4000"));
