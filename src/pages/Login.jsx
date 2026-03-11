import { useState } from "react";
import api from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);

  async function entrar(e) {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await api.post("/auth/login", {
        email,
        senha
      });

      // salva token
      localStorage.setItem("token", response.data.token);

      // salva dados do usuário pra sidebar
      localStorage.setItem("user", JSON.stringify({
        nome: response.data.nome || email.split("@")[0],
        email: email
      }));

      window.location.href = "/dashboard";
    } catch (err) {
      alert("Login inválido");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-6">

      <form
        onSubmit={entrar}
        className="w-full max-w-md bg-white p-10 rounded-3xl shadow-2xl border border-slate-200"
      >

        <h2 className="text-3xl font-black text-slate-800 mb-8 text-center">
          Acessar Sistema
        </h2>

        <div className="flex flex-col gap-4">

          <input
            placeholder="Email"
            className="px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />

          <input
            placeholder="Senha"
            type="password"
            className="px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none"
            value={senha}
            onChange={e => setSenha(e.target.value)}
          />

          <button
            disabled={loading}
            className="mt-4 bg-indigo-600 hover:bg-indigo-700 transition text-white py-3 rounded-xl font-bold shadow-lg active:scale-95"
          >
            {loading ? "Entrando..." : "Entrar"}
          </button>

        </div>

      </form>
    </div>
  );
}