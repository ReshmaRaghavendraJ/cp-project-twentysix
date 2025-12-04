import { Link, Outlet, useLocation } from "react-router-dom";

export default function Userdashboard() {
  const location = useLocation();

  const menuItems = [
    { name: "Register for Pension", path: "Registerpension", icon: "📝" },
    { name: "View Pension Status", path: "Viewpensionstatus", icon: "📊" },
     { name: "Upload Pension Renewal", path: "Uploadrenewals", icon: "📊" },
      { name: "View Pension Renewal Status", path: "Viewrenewalstatus", icon: "📊" },
    { name: "Update Password", path: "Updatepaswd", icon: "🔐" },
  ];

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-blue-200 via-purple-100 to-indigo-200">

      {/* SIDEBAR */}
      <aside className="w-72 bg-white/80 backdrop-blur-xl shadow-2xl border-r border-gray-200 flex flex-col rounded-r-3xl">

           {/* LOGO */}
        <div className="p-6 border-b bg-gradient-to-r from-indigo-500 to-blue-600 text-white shadow-lg rounded-tr-xl">
          <h1 className="text-lg font-bold tracking-wide">
            User Dashboard
          </h1>
        </div>

        {/* MENU OPTIONS */}
        <nav className="p-5 flex flex-col gap-3 flex-grow">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-4 p-3 rounded-xl text-sm font-medium transition-all duration-300 shadow-sm
                ${
                  location.pathname.includes(item.path)
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-300 scale-[1.03]"
                    : "text-gray-700 bg-white hover:bg-indigo-100 hover:text-indigo-700 hover:scale-[1.02] shadow-sm"
                }
              `}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="tracking-wide">{item.name}</span>
            </Link>
          ))}

          {/* LOGOUT */}
          <Link
            to="/"
            className="flex items-center gap-4 p-3 rounded-xl font-medium text-red-600 bg-white/60 hover:bg-red-100 hover:text-red-800 shadow-sm transition-all duration-300 hover:scale-[1.03]"
          >
            🔓 Logout
          </Link>
        </nav>

        {/* FOOTER */}
        <div className="p-4 text-center text-gray-500 text-xs border-t border-indigo-200/40">
          © 2025 Pension System
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-8 overflow-auto">
        <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl p-8 min-h-[85vh] border border-indigo-200/30 transition-all">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
