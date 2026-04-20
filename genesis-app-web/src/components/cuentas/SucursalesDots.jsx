const SucursalesDots = ({ sucursales }) => {
  if (!sucursales?.length) return <span className="text-muted">—</span>;
  return (
    <div className="d-flex flex-wrap gap-1">
      {sucursales.map((s) => (
        <span
          key={s.id_sucursal}
          className="badge"
          style={{ backgroundColor: s.codigo_css || "#6c757d", fontSize: "0.75rem" }}
          title={s.nombre}
        >
          {s.nombre}
        </span>
      ))}
    </div>
  );
};

export default SucursalesDots;