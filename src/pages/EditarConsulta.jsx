import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function EditarConsulta() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [paciente, setPaciente] = useState("");
  const [medico, setMedico] = useState("");
  const [data, setData] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function carregar() {
      try {
        const res = await api.get(`/consulta/${id}`);
        const c = res.data;
        setPaciente(c.paciente);
        setMedico(c.medico);
        setData(c.data.slice(0, 16));
      } catch {
        alert("Erro ao carregar consulta");
        navigate("/consultas");
      }
    }
    carregar();
  }, [id, navigate]);

  const salvar = async (e) => {
    e.preventDefault();

    if (!paciente || !medico || !data) {
      alert("Preencha todos os campos");
      return;
    }

    try {
      setLoading(true);

      await api.put(`/consulta/${id}`, {
        paciente,
        medico,
        data
      });

      alert("Consulta atualizada!");
      navigate("/consultas");
    } catch {
      alert("Erro ao salvar");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 bg-slate-100 min-h-screen p-6 md:p-10">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-black text-slate-800">
          Editar Consulta
        </h1>

        <button
          onClick={() => navigate("/consultas")}
          className="bg-slate-600 text-white px-6 py-3 rounded-xl font-bold shadow hover:bg-slate-700 transition"
        >
          Voltar
        </button>
      </div>

      {/* CARD */}
      <div className="bg-white p-8 rounded-2xl shadow max-w-xl">

        <form onSubmit={salvar} className="flex flex-col gap-4">

          <input
            placeholder="Paciente"
            value={paciente}
            onChange={(e) => setPaciente(e.target.value)}
            className="border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <input
            placeholder="Médico"
            value={medico}
            onChange={(e) => setMedico(e.target.value)}
            className="border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <input
            type="datetime-local"
            value={data}
            onChange={(e) => setData(e.target.value)}
            className="border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <button
            type="submit"
            disabled={loading}
            className="mt-4 bg-indigo-600 text-white py-3 rounded-xl font-bold shadow hover:bg-indigo-700 transition disabled:opacity-60"
          >
            {loading ? "Salvando..." : "Salvar Alterações"}
          </button>

        </form>
      </div>
    </div>
  );
}