require("dotenv").config();
const express=require("express");
const cors=require("cors");
const connectDB=require("./config/db");
const Product=require("./models/Product");
const sampleProducts=require("./data/sampleProducts");
const app=express();
app.use(cors({origin:"http://localhost:5173"}));
app.use(express.json());
app.get("/",(req,res)=>res.send("ShopEase API is running"));
app.use("/api/products",require("./routes/productRoutes"));
app.use("/api/auth",require("./routes/authRoutes"));
async function startServer() {
    try {
        await connectDB();
        if (await Product.countDocuments()===0) {
            await Product.insertMany(sampleProducts);
            console.log("Sample products added");
        }
        const port=process.env.PORT||5000;
        app.listen(port,()=>console.log(`Server running at http://localhost:${port}`));
    } catch(error) {
        console.error("Server could not start:",error.message);
        process.exit(1);
    }
}
startServer();
