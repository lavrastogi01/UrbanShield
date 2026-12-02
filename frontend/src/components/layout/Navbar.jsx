import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaSignOutAlt, FaSun, FaMoon } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";
import Logo from "../common/Logo";

const roleMeta = {
  admin: { label: "Admin", classes: "bg-red-50 text-red-700 ring-red-600/10" },
  citizen: {
    label: "Citizen",
    classes: "bg-emerald-50 text-emerald-700 ring-emerald-600/10",
  },
  unit: { label: "Unit", classes: "bg-[color:var(--color-aurora-100)]/40 text-[color:var(--color-aurora-800)] ring-[color:var(--color-aurora-500)]/15" },
};

const getInitials = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "U";

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const displayName = user?.name || user?.unitName || "";
  const meta = roleMeta[user?.role] || roleMeta.citizen;
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const homePath =
    user?.role === "admin"
      ? "/admin/dashboard"
      : user?.role === "unit"
      ? "/unit/dashboard"
      : user?.role === "citizen"
      ? "/citizen/dashboard"
      : "/";

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-[1100] border-b border-slate-200/80 bg-white/90 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-10">
        <button
          type="button"
          onClick={() => navigate(homePath)}
          className="flex items-center focus:outline-none"
          title="Go to Dashboard"
        >
          <Logo />
        </button>
        <div className="flex items-center gap-3 sm:gap-5">
          <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label="Toggle theme"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            {theme === "dark" ? <FaSun className="text-sm" /> : <FaMoon className="text-sm" />}
          </button>
        {user && (
          <div className="flex items-center gap-3 sm:gap-5">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold leading-tight text-slate-800">
                {displayName}
              </p>
              <span
                className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ring-1 ring-inset ${meta.classes}`}
              >
                {meta.label}
              </span>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[color:var(--color-aurora-300)] to-[color:var(--color-aurora-600)] text-sm font-bold text-white shadow-sm">
              {getInitials(displayName)}
            </div>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-slate-800 hover:shadow-md"
            >
              <FaSignOutAlt className="text-xs" aria-hidden="true" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
