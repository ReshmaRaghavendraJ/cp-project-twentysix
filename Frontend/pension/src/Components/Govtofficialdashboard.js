import { Link, Outlet, useLocation } from "react-router-dom";

export default function Govtofficialdashboard() {
  const location = useLocation();

  const menuItems = [
    { name: "View Pension Applied Users", path: "Viewappliedpension", icon: "📋" },
    { name: "Approve Pension Application", path: "Approvepension", icon: "✔️" },
    { name: "Send Renewal Email Notification", path: "Sendemailnotify", icon: "📧" },
    { name: "Update Renewal Status", path: "Updaterenewalstatus", icon: "📌" },
    { name: "Update Password", path: "Updatepassword", icon: "🔐" },
  ];

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-blue-200 via-purple-100 to-indigo-200">

      {/* SIDEBAR */}
      <aside className="w-72 bg-white/80 backdrop-blur-xl shadow-2xl border-r border-gray-200 flex flex-col rounded-r-xl">

      {/* LOGO */}
        <div className="p-6 border-b bg-gradient-to-r from-indigo-500 to-blue-600 text-white shadow-lg rounded-tr-xl">
          <h1 className="text-lg font-bold tracking-wide">
          Govt Officials Dashboard
          </h1>
        </div>

        {/* MENU */}
        <nav className="p-5 flex flex-col gap-3 flex-grow">
          {menuItems.map((item) => {
            const active = location.pathname.includes(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 p-3 rounded-xl text-sm font-medium transition-all duration-300
                  ${
                    active
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-300 scale-[1.03]"
                      : "text-gray-700 bg-white hover:bg-indigo-100 hover:text-indigo-700 hover:scale-[1.02] shadow-sm"
                  }
                `}
              >
                <span className="text-lg">{item.icon}</span>
                {item.name}
              </Link>
            );
          })}

          {/* LOGOUT */}
          <Link
            to="/"
            className="flex items-center gap-3 p-3 mt-6 rounded-xl text-red-600 bg-white shadow hover:bg-red-100 hover:text-red-800 hover:scale-[1.02] transition-all duration-300"
          >
            🔓 Logout
          </Link>
        </nav>

        {/* FOOTER */}
        <div className="p-4 text-center text-gray-500 text-xs border-t bg-white/60">
          © 2025 Pension System
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-8 overflow-y-auto custom-scroll">
        <div className="bg-white/80 backdrop-blur-xl rounded-xl shadow-xl p-8 min-h-[85vh] border border-gray-300">
          <Outlet />
        </div>
      </main>

    </div>
  );
}
