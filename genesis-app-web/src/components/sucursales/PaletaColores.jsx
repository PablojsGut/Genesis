const PaletaColores = ({ colores = [], colorSeleccionado, onChange }) => {
  return (
    <div>
      <strong>Color:</strong>
      <div className="d-flex flex-wrap gap-2 mt-2">
        {colores.map((c) => {
          const seleccionado = colorSeleccionado === c.id_color;
          return (
            <button
              key={c.id_color}
              type="button"
              title={c.nombre}
              onClick={() => onChange(c.id_color)}
              style={{
                width: 36,
                height: 36,
                backgroundColor: c.codigo_css,
                border: seleccionado ? "3px solid #000" : "2px solid #ccc",
                borderRadius: 6,
                cursor: "pointer",
                boxShadow: seleccionado ? "0 0 0 2px #fff inset" : "none",
                transition: "transform 0.1s",
                transform: seleccionado ? "scale(1.2)" : "scale(1)",
              }}
            />
          );
        })}
      </div>
      {colorSeleccionado && (
        <small className="text-muted mt-1 d-block">
          Seleccionado: {colores.find((c) => c.id_color === colorSeleccionado)?.nombre ?? "—"}
        </small>
      )}
    </div>
  );
};

export default PaletaColores;