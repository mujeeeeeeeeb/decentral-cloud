"use client";

import React, { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSignUp = async () => {
    setMessage("User signed up (mock)!");
  };

  const handleLogin = async () => {
    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage("Login successful!");
      } else {
        setMessage(data.error || "Invalid credentials");
      }
    } catch (err) {
      setMessage("Error connecting to backend");
    }
  };

  const handleLogout = async () => {
    setMessage("User logged out (mock)!");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#0b001a] text-black">
      <div className="bg-[#d1c4f3] p-8 rounded-xl shadow-lg w-96 text-center">
        <h1 className="text-2xl font-bold mb-6">Decentral Login</h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 p-2 rounded border border-gray-400 focus:outline-none focus:border-[#4b0082]"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-4 p-2 rounded border border-gray-400 focus:outline-none focus:border-[#4b0082]"
        />

        <div className="flex flex-col gap-2">
          <button
            onClick={handleLogin}
            className="bg-[#1a001f] hover:bg-[#330033] text-white font-semibold py-2 rounded transition w-full"
          >
            Login
          </button>
          <p className="text-sm text-gray-700 mt-4">
            Don't have an account?{" "}
            <a
              href="/signup"
              className="text-[#4b0082] font-semibold hover:underline"
            >
              Sign Up
            </a>
          </p>
        </div>

        {message && <p className="mt-4 text-gray-700 text-sm">{message}</p>}
      </div>
    </div>
  );
}