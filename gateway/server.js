import express from "express";
import cors from "cors";
import proxyRoutes from "./routes/proxy.js";

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));


// All requests go through /api
app.use("/api", proxyRoutes);

app.get("/", (req, res) => {
  res.send("API Gateway Running");
});

app.listen(3000, () => {
  console.log("Gateway running on port 3000");
});
