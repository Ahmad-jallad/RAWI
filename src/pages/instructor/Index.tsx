// src/pages/instructor/Index.tsx
import { Link } from "react-router-dom";
import { useState } from "react";
import LoginModal from "@/components/auth/LoginModal";

export default function InstructorLanding() {
  const [openLogin, setOpenLogin] = useState(false);

  return (
    <div className="min-h-[88vh] flex items-center justify-center px-4">
      <div className="w-full max-w-xl">
        <h1 className="text-2xl md:text-3xl font-semibold text-center mb-3">
          Become a Rawi Instructor
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Discover a supporting community of online instructor. Get instant access
          to all course creation resources.
        </p>

        <div className="rounded-xl border border-gray-200 shadow-sm bg-white p-4 md:p-6">
          <button
            type="button"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 font-medium hover:bg-gray-50 transition"
          >
            Continue with Google
          </button>

          <button
            type="button"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 font-medium mt-3 hover:bg-gray-50 transition"
          >
            Continue with Facebook
          </button>

          <label className="flex items-center gap-2 mt-4 select-none">
            <input type="checkbox" className="h-4 w-4 rounded border-gray-300" />
            <span className="text-sm text-gray-700">
              I want to receive emails from Rawi
            </span>
          </label>

          <button
            type="button"
            onClick={() => setOpenLogin(true)}
            className="w-full bg-turquoise text-white rounded-lg px-4 py-3 font-semibold mt-4 hover:opacity-90 transition"
          >
            Continue with email
          </button>

          <div className="text-center mt-6">
            <Link to="#" className="text-sm text-turquoise hover:underline">
              Log in with your organization
            </Link>
          </div>

          <p className="text-xs text-center text-gray-500 mt-4">
            By signing up, you agree to our{" "}
            <Link to="#" className="text-turquoise hover:underline">Terms of Use</Link>{" "}
            and{" "}
            <Link to="#" className="text-turquoise hover:underline">Privacy Policy</Link>.
          </p>
        </div>

        <div className="mt-4 rounded-xl bg-gray-100 py-4 text-center">
          <span className="text-sm text-gray-700">
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => setOpenLogin(true)}
              className="text-turquoise hover:underline font-medium"
            >
              Log in
            </button>
          </span>
        </div>
      </div>

      {/* Instructor Login Modal */}
      <LoginModal
        open={openLogin}
        onClose={() => setOpenLogin(false)}
        redirectTo="/instructor/dashboard"
        testAccount={{
          email: "instructor@test.com",
          password: "teach123",
          role: "instructor",
        }}
      />
    </div>
  );
}
