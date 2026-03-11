import { useLoading } from "../context/LoadingContext";

export default function GlobalLoading() {
  const { loading } = useLoading();

  if (!loading) return null;

  return (
    <div style={overlay}>
      <div style={box}>
        <div className="spinner" />
        <p>Carregando...</p>
      </div>
    </div>
  );
}

const overlay = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.35)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 9999,
};

const box = {
  background: "white",
  padding: 25,
  borderRadius: 12,
  textAlign: "center",
};