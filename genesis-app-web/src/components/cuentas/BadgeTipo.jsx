const BadgeTipo = ({ tipo }) => {
  const mapa = {
    admin:      { bg: "bg-danger",  texto: "Admin" },
    supervisor: { bg: "bg-primary", texto: "Supervisor" },
  };
  const cfg = mapa[tipo?.toLowerCase()] ?? { bg: "bg-secondary", texto: tipo ?? "—" };
  return <span className={`badge ${cfg.bg}`}>{cfg.texto}</span>;
};

export default BadgeTipo;