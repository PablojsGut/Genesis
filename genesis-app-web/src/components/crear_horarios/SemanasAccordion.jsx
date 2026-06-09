// src/components/SemanasAccordion.jsx
import BotonCubo from "../BotonCubo";

function SemanasAccordion({ semanas, onClickDia, mostrarDias = true, onClickSemana }) {
  return (
    <div className="accordion" id="accordionSemanas">
      {semanas.map((semana, index) => {
        const fechaInicio = semana.fecha_inicio;
        const fechaFin = semana.fecha_termino;

        return (
          <div
            className="accordion-item"
            // key estable por semana: usa el rango o la fecha de inicio
            key={`${fechaInicio ?? index}-${fechaFin ?? index}`}
          >
            <h2 className="accordion-header" id={`semana-${index}`}>
              <button
                className={`accordion-button ${index !== 0 ? "collapsed" : ""}`}
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#collapseSemana${index}`}
                aria-expanded={index === 0}
                aria-controls={`collapseSemana${index}`}
                onClick={() => onClickSemana && onClickSemana(fechaInicio, fechaFin)}
              >
                {`${index + 1}° Semana`}
              </button>
            </h2>
            {mostrarDias && (
              <div
                id={`collapseSemana${index}`}
                className={`accordion-collapse collapse ${index === 0 ? "show" : ""}`}
                aria-labelledby={`semana-${index}`}
                data-bs-parent="#accordionSemanas"
              >
                <div className="accordion-body d-flex gap-2 flex-wrap">
                  {semana.dias.map((dia) => {
                    let emojis = "";
                    if (dia.esFeriado) {
                      emojis += dia.isIrrenunciable ? " ⚠️" : " 🎉";
                    }
                    if (dia.cumpleanios && dia.cumpleanios.length > 0) emojis += " 🎂";

                    let popoverMsgs = [];
                    if (dia.esFeriado) {
                      popoverMsgs.push(dia.isIrrenunciable
                        ? `⚠️ Feriado Irrenunciable: ${dia.nombreFeriado}`
                        : `Feriado: ${dia.nombreFeriado}`);
                    }
                    if (dia.cumpleanios && dia.cumpleanios.length > 0) {
                      const cumpleText = dia.cumpleanios
                        .map(c => c.nombre)
                        .join(", ");
                      popoverMsgs.push(`🎂 Cumpleaños: ${cumpleText}`);
                    }
                    // key estable por día: usa la fecha (string) — evita index
                    return (
                      <BotonCubo
                        key={dia.fecha}
                        texto={dia.texto + emojis}
                        onClick={() => onClickDia(dia)}
                        popover={popoverMsgs.length > 0 ? popoverMsgs.join(" | ") : null}
                      />
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default SemanasAccordion;
