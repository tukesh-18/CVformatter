import express from "express";
import UploadController from "../Controllers/UploadController.js";
import { uploadMiddleware } from "./Upload.js";

const router = express.Router();

router.post("/upload", uploadMiddleware, UploadController);

export default router;
