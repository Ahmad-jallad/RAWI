import React, { useState, useEffect, useRef } from "react";
import Modal from "../ui/Modal";
import { useNavigate } from "react-router-dom";

interface SignUpModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess?: (user: { email: string; fullName?: string; userName?: string }) => void;
}

const SignUpModal: React.FC<SignUpModalProps> = ({ open, onClose, onSuccess }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  // Close on Esc key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  // Close on outside click
  const handleClickOutside = (e: MouseEvent) => {
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      onClose();
    }
  };
  useEffect(() => {
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Get existing users from localStorage
    const existingUsers = JSON.parse(localStorage.getItem("users") || "[]");

    // Check if email already exists
    const emailExists = existingUsers.some((user: any) => user.email === email);

    if (emailExists) {
      setError("Email already exists. Please log in instead.");
      return;
    }

    // Save new user
    const newUser = { fullName, userName, email, password };
    localStorage.setItem("users", JSON.stringify([...existingUsers, newUser]));

    // Set as logged in
    const loggedInUser = { email, fullName, userName };
    localStorage.setItem("user", JSON.stringify(loggedInUser));

    // 🔔 Tell parent (Navbar) immediately
    onSuccess?.(loggedInUser);

    setError("");
    onClose();
    navigate("/dashboard");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div ref={modalRef} className="bg-white rounded-2xl p-8 w-full max-w-md relative shadow-xl m-2">
        {/* X button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-2xl font-bold text-gray-600 hover:text-black"
        >
          &times;
        </button>

        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Join us</h2>

        <form onSubmit={handleSubmit} className="space-y-5 mb-10">
          <div>
            <label className="block text-md font-semibold text-gray-700">Full Name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              placeholder="Your full name"
              className="w-full p-3 rounded-md bg-[#D6F2EB] placeholder-white"
            />
          </div>

          <div>
            <label className="block text-md font-semibold text-gray-700">User Name</label>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              required
              placeholder="Username"
              className="w-full p-3 rounded-md bg-[#D6F2EB] placeholder-white"
            />
          </div>

          <div>
            <label className="block text-md font-semibold text-gray-700">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="********"
              className="w-full p-3 rounded-md bg-[#D6F2EB] placeholder-white"
            />
          </div>

          <div>
            <label className="block text-md font-semibold text-gray-700">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="email@domain.com"
              className="w-full p-3 rounded-md bg-[#D6F2EB] placeholder-white"
            />
          </div>

          {/* Error Message */}
          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            className="w-full bg-[#05B9AE] text-white font-semibold py-3 rounded-md hover:bg-[#049b94] transition"
          >
            Sign Up
          </button>
        </form>

        <div className="text-center text-sm text-gray-700 pt-6 mt-4 mb-8">
          Having trouble logging in?{" "}
          <a href="#" className="text-turquoise hover:underline">Help centre</a>
        </div>
      </div>
    </div>
  );
};

export default SignUpModal;
