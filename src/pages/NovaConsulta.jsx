import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function NovaConsulta() {
  const navigate = useNavigate();

  const [paciente, setPaciente] = useState("");
  const [medico, setMedico] = useState("");
  const [data, setData] = useState("");
  const [loading, setLoading] = useState(false);

  async function salvar(e) {
    e.preventDefault();

    if (!paciente || !medico || !data) {
      alert("Preencha todos os campos");
      return;
    }

    try {
      setLoading(true);

      await api.post("/consulta", {
        paciente,
        medico,
        data
      });

      alert("Consulta criada com sucesso!");
      navigate("/consultas");
    } catch (err) {
      console.error(err);
      alert("Erro ao criar consulta");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex-1 bg-slate-100 min-h-screen p-6 md:p-10">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-black text-slate-800">
          Nova Consulta
        </h1>

        <button
          onClick={() => navigate("/consultas")}
          className="bg-slate-600 text-white px-6 py-3 rounded-xl font-bold shadow hover:bg-slate-700 transition"
        >
          Voltar
        </button>
      </div>

      {/* FORM CARD */}
      <div className="bg-white p-8 rounded-2xl shadow max-w-xl">

        <form onSubmit={salvar} className="flex flex-col gap-4">

          <input
            placeholder="Paciente"
            value={paciente}
            onChange={e => setPaciente(e.target.value)}
            className="border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <input
            placeholder="Médico"
            value={medico}
            onChange={e => setMedico(e.target.value)}
            className="border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <input
            type="datetime-local"
            value={data}
            onChange={e => setData(e.target.value)}
            className="border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <button
            type="submit"
            disabled={loading}
            className="mt-4 bg-indigo-600 text-white py-3 rounded-xl font-bold shadow hover:bg-indigo-700 transition disabled:opacity-60"
          >
            {loading ? "Salvando..." : "Salvar Consulta"}
          </button>

        </form>
      </div>
    </div>
  );
}