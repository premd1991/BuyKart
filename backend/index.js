import dotenv  from "dotenv";
import path from "path";
dotenv.config({path: path.resolve("./.env")})

import express from "express";
import connectDB from "./connectDB.js";
import productRouter from "./routes/product.routes.js";
import userRouter from "./routes/user.routes.js";
import orderRouter from "./routes/order.routes.js";
import paymentRouter from "./routes/payment.routes.js";
import cookieParser from "cookie-parser";
import cors from "cors";


const PORT = process.env.PORT || 8000;
const app = express();
const corsOptions = {
    origin: "http://localhost:5173",
    optionsSuccessStatus: 200,
    credentials: true
}
connectDB();

app.use(cors(corsOptions));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use("/api/v1/product", productRouter);
app.use("/api/v1/user", userRouter);
app.use("/api/v1/order", orderRouter);
app.use("/api/v1/payment", paymentRouter);




app.get("/", (req, res)=>{
    return res.status(200).json({message: "Welcome from server!"})
})

app.listen(PORT, ()=>{
    console.log(`server started at http://localhost:${PORT}/`);
})