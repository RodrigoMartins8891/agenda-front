import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Consultas() {
  const [consultas, setConsultas] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function carregar() {
      try {
        const res = await api.get("/consulta/minhas");
        setConsultas(res.data || []);
      } catch {
        alert("Erro ao carregar consultas");
      }
    }
    carregar();
  }, []);

  const excluirConsulta = async (id) => {
    if (!confirm("Deseja realmente excluir?")) return;

    try {
      await api.delete(`/consulta/${id}`);
      setConsultas((prev) => prev.filter((c) => c.id !== id));
    } catch {
      alert("Erro ao excluir consulta");
    }
  };

  return (
    <div className="flex-1 bg-slate-100 min-h-screen p-6 md:p-10">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-black text-slate-800">
          Minhas Consultas
        </h1>

        <button
          onClick={() => navigate("/nova-consulta")}
          className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold shadow hover:bg-indigo-700 transition"
        >
          + Nova Consulta
        </button>
      </div>

      {/* LISTA */}
      <div className="grid gap-4">

        {consultas.length === 0 && (
          <div className="bg-white p-8 rounded-2xl shadow text-center text-slate-500 font-semibold">
            Nenhuma consulta cadastrada
          </div>
        )}

        {consultas.map((c) => (
          <div
            key={c.id}
            className="bg-white p-6 rounded-2xl shadow flex flex-col md:flex-row md:items-center md:justify-between gap-4 hover:shadow-lg transition"
          >
            <div>
              <p className="font-black text-lg text-slate-800 uppercase">
                {c.paciente}
              </p>
              <p className="text-slate-500 font-semibold text-sm">
                Médico: {c.medico}
              </p>
              <p className="text-slate-400 text-sm">
                {new Date(c.data).toLocaleString("pt-BR")}
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => navigate(`/editar/${c.id}`)}
                className="px-4 py-2 rounded-lg bg-blue-600 text-white font-bold hover:bg-blue-700 transition"
              >
                Editar
              </button>

              <button
                onClick={() => excluirConsulta(c.id)}
                className="px-4 py-2 rounded-lg bg-red-600 text-white font-bold hover:bg-red-700 transition"
              >
                Excluir
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}