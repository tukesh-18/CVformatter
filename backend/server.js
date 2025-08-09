import express from "express";
import cors from "cors";
import dotenv from "dotenv";
//import UploadRoute, { upload } from "./Routes/Upload.js"
import Uplo from "./Routes/UploadRoute.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api", Uplo);

app.get("/", (req,res)=>{
    res.send("Server is live now!");
})

const PORT = process.env.PORT || 8200;

app.listen(PORT, () =>{
    console.log(`server is listening on ${PORT}`);
})