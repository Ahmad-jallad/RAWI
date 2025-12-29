import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import LoginModal from "./auth/LoginModal";
import SignUpModal from "./auth/SignUpModal";

const Navbar: React.FC = () => {
  const [openLogin, setOpenLogin] = useState(false);
  const [openSignUp, setOpenSignUp] = useState(false);
  const [user, setUser] = useState<{ email: string } | null>(null);
  const [openMenu, setOpenMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const navigate = useNavigate();

  // Load user when component mounts
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Close menu on outside click or Esc
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenu(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setOpenMenu(false);
    navigate("/");
  };

  const displayName = user?.email?.split("@")[0] || "";
  const avatarInitial = displayName?.[0]?.toUpperCase() || "U";

  return (
    <>
      <nav className="bg-white shadow-md py-4 px-6 flex justify-between items-center">
        {/* Logo */}
        <Link to="/">
          <img
            src="/assets/logo.jpeg"
            alt="RawCourses Logo"
            className="h-16 w-auto"
          />
        </Link>

        {/* Navigation */}
        <div className="hidden md:flex flex-1 justify-center space-x-6">
          <Link to="/" className="text-gray-700 hover:text-turquoise">Home</Link>
          <Link to="/courses" className="text-gray-700 hover:text-turquoise">Courses</Link>
          <Link to="/dashboard" className="text-gray-700 hover:text-turquoise">Dashboard</Link>
          <Link to="/about" className="text-gray-700 hover:text-turquoise">About</Link>
        </div>

        {/* Right side */}
        {user ? (
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setOpenMenu(!openMenu)}
              className="flex items-center gap-3 rounded-xl bg-gray-100 px-3 py-2 hover:bg-gray-200 transition"
              aria-haspopup="menu"
              aria-expanded={openMenu}
            >
              {/* Avatar */}
              <div className="h-9 w-9 rounded-full bg-turquoise text-white grid place-items-center font-semibold">
                {avatarInitial}
              </div>
              {/* Name */}
              <span className="hidden sm:inline text-gray-800 font-medium">
                {displayName}
              </span>
              {/* Chevron */}
              <svg
                className={`h-4 w-4 text-gray-500 transition-transform ${openMenu ? "rotate-180" : ""}`}
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 10.585l3.71-3.355a.75.75 0 111.02 1.1l-4.2 3.8a.75.75 0 01-1.02 0l-4.2-3.8a.75.75 0 01-.02-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            </button>

            {openMenu && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-56 rounded-2xl border border-gray-100 bg-white shadow-xl overflow-hidden"
              >
                <div className="px-4 py-3">
                  <p className="text-sm text-gray-500">Signed in as</p>
                  <p className="text-sm font-semibold text-gray-800 truncate">{user.email}</p>
                </div>
                <div className="h-px bg-gray-100" />
                <button
                  onClick={() => {
                    setOpenMenu(false);
                    navigate("/profile");
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-gray-50"
                >
                  My Profile
                </button>
                <button
                  onClick={() => {
                    setOpenMenu(false);
                    navigate("/settings");
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-gray-50"
                >
                  Settings
                </button>
                <div className="h-px bg-gray-100" />
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 hover:bg-gray-50 text-red-600"
                >
                  Log out
                </button>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={() => setOpenLogin(true)}
            className="bg-black text-white font-semibold px-6 py-3 rounded-xl shadow hover:bg-gray-800 transition"
          >
            Log in
          </button>
        )}
      </nav>

      {/* Modals */}
      <LoginModal
        open={openLogin}
        onClose={() => setOpenLogin(false)}
        onSignUp={() => {
          setOpenLogin(false);
          setOpenSignUp(true);
        }}
        onSuccess={(email) => setUser({ email })}
      />
      <SignUpModal
        open={openSignUp}
        onClose={() => setOpenSignUp(false)}
        onSuccess={(u) => {
          // immediately update Navbar without reload
          setUser({ email: u.email });
          setOpenSignUp(false);
        }}
      />
    </>
  );
};

export default Navbar;
