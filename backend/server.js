import express from "express";
import multer from "multer";
import cors from "cors";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Local upload path
const uploadPath = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath, { recursive: true });

// Multer storage setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadPath),
  filename: (req, file, cb) => cb(null, file.originalname),
});
const upload = multer({ storage });

// Upload route
app.post("/upload", upload.single("file"), (req, res) => {
  const file = req.file;
  if (!file) return res.status(400).json({ error: "No file uploaded" });

  const fileData = {
    name: file.originalname,
    size: (file.size / (1024 * 1024)).toFixed(2) + " MB",
    path: `/uploads/${file.originalname}`,
    date: new Date().toLocaleString(),
  };

  // Save metadata
  const metaPath = path.join(uploadPath, "files.json");
  let files = [];
  if (fs.existsSync(metaPath)) files = JSON.parse(fs.readFileSync(metaPath, "utf8"));
  files.push(fileData);
  fs.writeFileSync(metaPath, JSON.stringify(files, null, 2));

  res.json({ message: "File uploaded successfully", file: fileData });
});

// Route to list all uploaded files
app.get("/files", (req, res) => {
  const metaPath = path.join(uploadPath, "files.json");
  if (!fs.existsSync(metaPath)) return res.json([]);
  const files = JSON.parse(fs.readFileSync(metaPath, "utf8"));
  res.json(files);
});

// Serve static files (for direct access)
app.use("/uploads", express.static(uploadPath));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));