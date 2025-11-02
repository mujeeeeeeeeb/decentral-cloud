"use client";

import React from "react";
import { useEffect, useState } from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
ChartJS.register(ArcElement, Tooltip, Legend);

const handleUpload = async (fileList: FileList | File[], setFiles: React.Dispatch<React.SetStateAction<FileItem[]>>) => {
  const file = fileList[0];
  if (!file) return;

  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch("http://localhost:5000/upload", {
  method: "POST",
  body: formData,
});

  const data = await res.json();
  alert(data.message || "Upload complete!");
  if (data.file) {
    const fixedFile = {
      ...data.file,
      url: `/uploads/${data.file.name}`, // ensure public URL
    };
    setFiles((prev) => [...prev, fixedFile]);
  }
};

interface FileItem {
  name: string;
  size: string;
  date: string;
  url: string;
  favorite?: boolean;
}

const Dashboard: React.FC = () => {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [chartData, setChartData] = useState<any>({
    labels: ["Documents", "Images", "Videos", "Others"],
    datasets: [
      {
        data: [0, 0, 0, 0],
        backgroundColor: ["#60a5fa", "#34d399", "#fbbf24", "#f87171"],
        borderColor: "#111827",
        borderWidth: 1,
      },
    ],
  });
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const fetchFiles = async () => {
      const res = await fetch("/api/upload");
      const data = await res.json();
      setFiles(data);
    };
    fetchFiles();
  }, []);

  useEffect(() => {
    if (files.length === 0) return;

    let counts = { Documents: 0, Images: 0, Videos: 0, Others: 0 };

    files.forEach((file) => {
      const ext = file.name.split(".").pop()?.toLowerCase() || "";

      if (["pdf", "doc", "docx", "txt"].includes(ext)) counts.Documents++;
      else if (["jpg", "jpeg", "png", "gif", "svg"].includes(ext)) counts.Images++;
      else if (["mp4", "mkv", "mov", "avi"].includes(ext)) counts.Videos++;
      else counts.Others++;
    });

    setChartData({
      labels: ["Documents", "Images", "Videos", "Others"],
      datasets: [
        {
          data: [
            counts.Documents,
            counts.Images,
            counts.Videos,
            counts.Others,
          ],
          backgroundColor: ["#60a5fa", "#34d399", "#fbbf24", "#f87171"],
          borderColor: "#111827",
          borderWidth: 1,
        },
      ],
    });
  }, [files]);

  const totalStorage = files.reduce((sum, file) => {
    const numeric = parseFloat(file.size);
    return sum + (isNaN(numeric) ? 0 : numeric);
  }, 0);

  const used = Math.round(totalStorage);
  const remaining = 100 - used;

  return (
    <main className="flex min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 text-white border-t border-gray-800">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 p-6 flex flex-col hover:shadow-[0_0_15px_#1e3a8a] transition-all duration-500">
        <h1 className="text-2xl font-bold mb-8">Decentral</h1>

        <nav className="flex flex-col space-y-4">
          <a href="/" className="hover:text-gray-300 transition-all duration-300">
            Home
          </a>
          <a href="/dashboard" className="hover:text-gray-300 transition-all duration-300">
            My Files
          </a>
          <a href="/favorites" className="hover:text-gray-300 transition-all duration-300">
            Favorites
          </a>
          <a href="#" className="hover:text-gray-300 transition-all duration-300">
            Upload
          </a>
          <a href="#" className="hover:text-gray-300 transition-all duration-300">
            Settings
          </a>
        </nav>

        <div className="mt-auto pt-8 border-t border-gray-700">
          <button className="w-full bg-gray-100 text-black py-2 rounded-md hover:bg-gray-300 transform hover:scale-105 transition-all duration-300">
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <section className="flex-1 p-10">
        <h2 className="text-3xl font-bold mb-6 hover:text-gray-300 transition-colors duration-300">My Files</h2>

        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-400">
            Welcome back! Here are your stored files.
          </p>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="bg-gray-100 text-black px-4 py-2 rounded-md font-semibold hover:bg-gray-300 transform hover:scale-105 transition-all duration-300"
          >
            Upload File
          </button>
        </div>

        {/* Drag and Drop Upload Area */}
        <div
          className="border-2 border-dashed border-gray-700 rounded-lg p-10 text-center hover:border-gray-500 hover:bg-gray-800 transition-all duration-300 cursor-pointer mb-10"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            handleUpload(e.dataTransfer.files, setFiles);
          }}
        >
          <p className="text-gray-400 mb-2">Drag & drop files here, or click to browse</p>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            className="hidden"
            onChange={(e) => {
              if (e.target.files) handleUpload(e.target.files, setFiles);
            }}
          />
          <button className="bg-gray-100 text-black px-6 py-2 rounded-md font-semibold hover:bg-gray-300 transition-all duration-300">
            Browse Files
          </button>
        </div>

        {/* Files Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-800">
            <thead>
              <tr className="bg-gray-800 text-gray-300 text-left">
                <th className="px-4 py-3 border-b border-gray-700">File Name</th>
                <th className="px-4 py-3 border-b border-gray-700">Size</th>
                <th className="px-4 py-3 border-b border-gray-700">
                  Date Uploaded
                </th>
                <th className="px-4 py-3 border-b border-gray-700 text-right">Favorite</th>
              </tr>
            </thead>
            <tbody>
              {files.map((file, index) => (
                <tr
                  key={index}
                  className="hover:bg-gray-800 hover:shadow-[0_0_10px_#333] hover:border-gray-500 transition-all duration-300 cursor-pointer"
                >
                  <td className="px-4 py-3 border-b border-gray-800">
                    {file.name}
                  </td>
                  <td className="px-4 py-3 border-b border-gray-800">
                    {file.size}
                  </td>
                  <td className="px-4 py-3 border-b border-gray-800">
                    {file.date}
                  </td>
                  <td className="px-4 py-3 border-b border-gray-800 text-right">
                    <button
                      onClick={() => {
                        alert(`Added ${file.name} to favorites (feature coming soon!)`);
                      }}
                      className="text-gray-400 hover:text-red-400 transition-colors duration-300"
                    >
                      ♥
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <section className="mt-16">
          <h3 className="text-2xl font-bold mb-4 hover:text-gray-300 transition-colors duration-300">
            Storage Summary
          </h3>

          <div className="max-w-md mx-auto bg-gray-900 p-6 rounded-lg shadow-md">
            <Pie
              data={chartData}
              options={{
                plugins: {
                  legend: { labels: { color: "white" } },
                },
              }}
            />
            <p className="text-gray-400 mt-4 text-center">
              Storage Used: {used}% | Remaining: {remaining}%
            </p>
          </div>
        </section>

        <section className="mt-16">
          <h3 className="text-2xl font-bold mb-4 hover:text-gray-300 transition-colors duration-300">
            View Uploaded Files
          </h3>
          <ul className="max-w-md mx-auto bg-gray-900 p-6 rounded-lg shadow-md space-y-3">
            {files.map((file, index) => (
              <li
                key={index}
                onClick={() => window.open(file.url, "_blank")}
                className="flex justify-between items-center border border-gray-700 rounded-md p-3 hover:bg-gray-800 transition-all duration-300 cursor-pointer text-blue-400 hover:text-blue-600 break-all"
              >
                {file.name}
              </li>
            ))}
          </ul>
        </section>
      </section>
    </main>
  );
};

export default Dashboard;