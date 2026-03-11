import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import { logout, getUser } from "../services/auth";
import { LayoutDashboard, Calendar, PlusCircle, LogOut, User } from "lucide-react";

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = getUser(); // espera { nome, email }

  const sair = () => {
    logout();
    navigate("/login");
  };

  const linkClass = (path) =>
    `flex items-center gap-3 px-4 py-2 rounded-lg font-semibold transition ${
      location.pathname.startsWith(path)
        ? "bg-indigo-600 text-white"
        : "text-slate-200 hover:bg-slate-700"
    }`;

  return (
    <div className="flex h-screen">

      {/* SIDEBAR */}
      <aside className="w-72 bg-slate-900 text-white flex flex-col p-6 shadow-2xl">

        {/* PERFIL DO USUÁRIO */}
        <div className="flex items-center gap-4 mb-10">

          {/* AVATAR */}
          <div className="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center font-black text-lg shadow-md">
            {user?.nome?.charAt(0)?.toUpperCase() || <User size={20} />}
          </div>

          {/* INFO */}
          <div>
            <p className="font-black text-sm tracking-wide">
              {user?.nome || "Usuário"}
            </p>
            <p className="text-xs text-slate-400">
              {user?.email || "email@exemplo.com"}
            </p>
          </div>

        </div>

        {/* MENU */}
        <nav className="flex flex-col gap-2">

          <Link to="/dashboard" className={linkClass("/dashboard")}>
            <LayoutDashboard size={18}/>
            Dashboard
          </Link>

          <Link to="/consultas" className={linkClass("/consultas")}>
            <Calendar size={18}/>
            Consultas
          </Link>

          <Link to="/nova-consulta" className={linkClass("/nova-consulta")}>
            <PlusCircle size={18}/>
            Nova Consulta
          </Link>

        </nav>

        {/* RODAPÉ */}
        <div className="mt-auto pt-10 border-t border-slate-700">
          <button
            onClick={sair}
            className="flex items-center justify-center gap-2 w-full bg-red-600 hover:bg-red-700 transition py-2 rounded-lg font-bold"
          >
            <LogOut size={18}/>
            Sair
          </button>
        </div>

      </aside>

      {/* CONTEÚDO */}
      <main className="flex-1 bg-slate-100 p-6 md:p-10 overflow-auto">
        <Outlet />
      </main>

    </div>
  );
}