import express from "express";
import dotenv from "dotenv";
dotenv.config();
import path from "path";
import { fileURLToPath } from "url";
import { connectDB } from "./config/db.js";
import productRoutes from "./routes/product.routes.js";




const app = express();
const PORT = process.env.PORT || 5000;

// app.use(cors({
//   origin: "http://localhost:5173", // Vite frontend dev server
//   credentials: true
// }));

// ESM me __dirname generate karna
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API routes
app.use("/api/products", productRoutes);


app.get("/api", (req, res) => {
  res.send("API is running...");
});

app.get("/", (req, res) => {
  
      const distPath = path.resolve(__dirname, "../frontend/dist");
      res.sendFile(path.join(distPath , "index.html"))
    
});

console.log("NODE_ENV:", process.env.NODE_ENV);
console.log("Serving dist from:", path.join(__dirname, "../frontend/dist")); //D:mernproject/frontend/dist

connectDB()
  .then(() => {
    if (process.env.NODE_ENV === "production" || process.env.NODE_ENV === "development") {
  
        const distPath = path.resolve(__dirname, "../frontend/dist");
      app.use(express.static(distPath));
     
      console.log("📦 Serving frontend from:", distPath);
      console.log("hello world")
      
    }

    app.listen(PORT, () => {
      console.log(` Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("DB connection failed:", err.message);
    process.exit(1);
  });

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({ message: err.message || "Server Error" });
});
