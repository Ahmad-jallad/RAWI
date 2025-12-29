// src/components/auth/LoginModal.tsx
import React, { useState } from "react";
import Modal from "../ui/Modal";
import { useNavigate } from "react-router-dom";

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
  onSignUp?: () => void;
  onSuccess?: (email: string) => void;
  /** NEW: override redirect target after successful login */
  redirectTo?: string;
  /** NEW: optional test account for quick login (e.g., instructor) */
  testAccount?: { email: string; password: string; role?: string };
}

const LoginModal: React.FC<LoginModalProps> = ({
  open,
  onClose,
  onSignUp,
  onSuccess,
  redirectTo = "/dashboard",
  testAccount,
}) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  if (!open) return null;

  const finishLogin = (user: { email: string; role?: string }) => {
    localStorage.setItem("user", JSON.stringify(user));
    // optional user list (if you store them)
    // window.dispatchEvent(new Event("auth"));
    onSuccess?.(user.email);
    setError("");
    onClose();
    navigate(redirectTo);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();

    // 1) Allow test account (e.g., instructor)
    if (
      testAccount &&
      email === testAccount.email &&
      password === testAccount.password
    ) {
      finishLogin({ email, role: testAccount.role || "instructor" });
      return;
    }

    // 2) Try existing saved users (signup flow)
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const found = users.find(
      (u: any) => u.email === email && u.password === password
    );
    if (found) {
      finishLogin({ email: found.email, role: found.role || "student" });
      return;
    }

    // 3) Fallback: your previous hard-coded student test
    if (email === "ahmad.jallad@rawlearning.com" && password === "Asdf.123456") {
      finishLogin({ email, role: "student" });
      return;
    }

    setError("Invalid email or password");
  };

  return (
    <Modal open={open} onClose={onClose}>
      <div className="text-center text-2xl font-semibold text-gray-700 mb-6">
        Welcome Back
      </div>

      <form onSubmit={submit} className="space-y-4 px-2">
        <div className="text-left">
          <label className="block font-semibold mb-1">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            className="w-full rounded-md border border-gray-300 p-3 bg-[#D3F0EB] placeholder-gray-400"
            placeholder="email@domain.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="text-left">
          <label className="block font-semibold mb-1">
            Password <span className="text-red-500">*</span>
          </label>
          <input
            type="password"
            className="w-full rounded-md border border-gray-300 p-3 bg-[#D3F0EB]"
            placeholder="********"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error && <p className="text-red-500 text-sm -mt-2">{error}</p>}

        <div className="text-left">
          <a href="#" className="text-turquoise text-sm font-medium hover:underline">
            Forgot Password?
          </a>
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-turquoise py-3 font-semibold text-white hover:opacity-90 transition"
        >
          Login
        </button>

        <div className="flex items-center justify-center text-sm text-gray-500 py-2">
          <hr className="w-1/4 border-gray-300 mr-2" /> or{" "}
          <hr className="w-1/4 border-gray-300 ml-2" />
        </div>

        <button className="w-full border p-3 rounded-lg font-semibold text-gray-800 hover:bg-gray-100">
          Continue with Google
        </button>
        <button className="w-full border p-3 rounded-lg font-semibold text-gray-800 hover:bg-gray-100">
          Continue with Facebook
        </button>
        <button className="w-full border p-3 rounded-lg font-semibold text-gray-800 hover:bg-gray-100">
          Continue with Apple
        </button>

        {onSignUp && (
          <div className="text-center text-sm text-gray-700 pt-4">
            New to Rawi?{" "}
            <button
              type="button"
              onClick={onSignUp}
              className="text-turquoise hover:underline"
            >
              Sign up
            </button>
          </div>
        )}
      </form>
    </Modal>
  );
};

export default LoginModal;
