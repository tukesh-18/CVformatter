import multer from "multer";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // your upload folder
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

export const upload = multer({ storage });

/**
 * Use upload.fields to accept multiple files with different field names:
 * - 'file' for resume
 * - 'photo' for optional photo
 */
export const uploadMiddleware = upload.fields([
  { name: "file", maxCount: 1 },
  { name: "photo", maxCount: 1 },
]);
