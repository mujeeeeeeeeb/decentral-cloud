"use client";

import React, { useState } from "react";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSignup = async () => {
    if (password !== confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage("Account created successfully!");
      } else {
        setMessage(data.error || "Signup failed");
      }
    } catch (err) {
      setMessage("Error connecting to backend");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#0b001a] text-black">
      <div className="bg-[#d1c4f3] p-8 rounded-xl shadow-lg w-96 text-center">
        <h1 className="text-2xl font-bold mb-6">Create Your Account</h1>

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

        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full mb-6 p-2 rounded border border-gray-400 focus:outline-none focus:border-[#4b0082]"
        />

        <button
          onClick={handleSignup}
          className="bg-[#1a001f] hover:bg-[#330033] text-white font-semibold py-2 rounded transition w-full"
        >
          Sign Up
        </button>

        {message && <p className="mt-4 text-gray-700 text-sm">{message}</p>}

        <p className="text-sm text-gray-700 mt-4">
          Already have an account?{" "}
          <a
            href="/login"
            className="text-[#4b0082] font-semibold hover:underline"
          >
            Login
          </a>
        </p>
      </div>
    </div>
  );
}