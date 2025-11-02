import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get("file") as File;

  if (!file) {
    return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
  }

  // Save to local "uploads" folder
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  const uploadPath = path.join(process.cwd(), "uploads");

  const publicUploadPath = path.join(process.cwd(), "public", "uploads");
  if (!fs.existsSync(publicUploadPath)) {
    fs.mkdirSync(publicUploadPath, { recursive: true });
  }

  if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath);
  }

  const filePath = path.join(uploadPath, file.name);
  fs.writeFileSync(filePath, buffer);

  const publicFilePath = path.join(publicUploadPath, file.name);
  fs.writeFileSync(publicFilePath, buffer);

  // Save file metadata
  const metadataPath = path.join(uploadPath, "files.json");
  let files: any[] = [];
  if (fs.existsSync(metadataPath)) {
    files = JSON.parse(fs.readFileSync(metadataPath, "utf-8"));
  }

  const fileData = {
    name: file.name,
    size: (file.size / (1024 * 1024)).toFixed(2) + " MB",
    date: new Date().toISOString().split("T")[0],
    url: `/uploads/${file.name}`,
  };

  files.push(fileData);
  fs.writeFileSync(metadataPath, JSON.stringify(files, null, 2));

  return NextResponse.json({ message: `Uploaded ${file.name}`, file: fileData });
}

export async function GET() {
  const uploadPath = path.join(process.cwd(), "uploads", "files.json");
  if (!fs.existsSync(uploadPath)) {
    return NextResponse.json([]);
  }

  const data = JSON.parse(fs.readFileSync(uploadPath, "utf-8"));
  return NextResponse.json(data);
}