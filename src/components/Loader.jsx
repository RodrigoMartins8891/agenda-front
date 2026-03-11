export default function Loader() {
  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "rgba(0,0,0,0.3)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 9999
    }}>
      <div style={{
        padding: 20,
        background: "white",
        borderRadius: 8,
        fontWeight: "bold"
      }}>
        Carregando...
      </div>
    </div>
  );
}