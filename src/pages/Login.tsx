import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    // mock login
    if (email === "admin@rawlearning.com" && password === "123456") {
      localStorage.setItem("user", JSON.stringify({ email }));
      navigate("/dashboard");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col justify-between bg-cover bg-center "
      style={{ backgroundImage: "linear-gradient(rgba(10, 186, 180, 0.13), rgba(10, 186, 180, 0.31)), url('/assets/loginBg.jpeg')" }}
    >
      {/* Form Container */}
      <div className="flex justify-center items-center flex-1 m-4">
        <form
          onSubmit={handleLogin}
          className="bg-turquoiseTransparent p-10 rounded-xl shadow-xl w-full max-w-md space-y-4"
        >
          <div className="text-center p-4">
            <img src="/assets/logo.svg" alt="Logo" className="mx-auto" />
          </div>

          <div>
            <label className="block text-sm font-semibold text-white">Username</label>
            <input
              type="email"
              required
              className="w-full mt-1 p-2 rounded bg-white text-black"
              placeholder="email@rawlearning.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-white">Password</label>
            <input
              type="password"
              required
              className="w-full mt-1 p-2 rounded bg-white text-black"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-2 rounded-xl hover:bg-gray-800 transition"
          >
            Sign In
          </button>

          <div className="text-center text-white text-sm">or</div>

          <button
            type="button"
            onClick={() => navigate("/register")}
            className="w-full bg-black text-white py-2 rounded-xl hover:bg-gray-800 transition"
          >
            Join now
          </button>
        </form>
      </div>

    </div>
  );
};

export default Login;
