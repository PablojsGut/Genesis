// Texto blanco por defecto (así vienen los badges de Bootstrap), pero si el
// color de fondo es claro (p.ej. amarillo) el contraste queda ilegible, así
// que ahí forzamos el texto a negro.
const getTextColor = (hex) => {
  const clean = (hex || "").replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  if (full.length !== 6) return "#fff";

  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  const brillo = (r * 299 + g * 587 + b * 114) / 1000;
  return brillo >= 150 ? "#000" : "#fff";
};

const SucursalesDots = ({ sucursales }) => {
  if (!sucursales?.length) return <span className="text-muted">—</span>;
  return (
    <div className="d-flex flex-wrap gap-1">
      {sucursales.map((s) => {
        const bg = s.codigo_css || "#6c757d";
        return (
          <span
            key={s.id_sucursal}
            className="badge"
            style={{ backgroundColor: bg, color: getTextColor(bg), fontSize: "0.75rem" }}
            title={s.nombre}
          >
            {s.nombre}
          </span>
        );
      })}
    </div>
  );
};

export default SucursalesDots;