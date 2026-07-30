// src/components/login/OtpInput.jsx
import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";

/**
 * Input estilo OTP: 6 cajas separadas por guiones para un código alfabético.
 *
 * Props:
 *  - length:     cantidad de cajas (default 6)
 *  - onComplete: callback con el código completo (string) cuando se llenan todas
 *  - onChange:   callback con el código parcial en cada cambio (opcional)
 *  - disabled:   bloquea inputs
 *  - error:      bool para estilo de error
 *  - autoFocus:  enfoca la primera caja al montar (default true)
 *
 * Métodos expuestos vía ref:
 *  - reset(): limpia y enfoca la primera caja
 *  - focus(): enfoca la primera caja
 */
const OtpInput = forwardRef(
  (
    {
      length = 6,
      onComplete,
      onChange,
      disabled = false,
      error = false,
      autoFocus = true,
    },
    ref
  ) => {
    const [values, setValues] = useState(
      Array(length).fill("")
    );
    const inputsRef = useRef([]);

    useImperativeHandle(ref, () => ({
      reset: () => {
        setValues(Array(length).fill(""));
        setTimeout(() => inputsRef.current[0]?.focus(), 0);
      },
      focus: () => inputsRef.current[0]?.focus(),
    }));

    useEffect(() => {
      if (autoFocus) inputsRef.current[0]?.focus();
      // eslint-disable-next-line
    }, []);

    const update = (newValues) => {
      setValues(newValues);
      const joined = newValues.join("");
      if (onChange) onChange(joined);
      if (
        newValues.every((v) => v !== "") &&
        onComplete
      ) {
        onComplete(joined);
      }
    };

    const handleChange = (i, e) => {
      const raw = e.target.value.toUpperCase();
      const letter = raw.replace(/[^A-Z]/g, "").slice(-1);

      const newValues = [...values];
      newValues[i] = letter;
      update(newValues);

      if (letter && i < length - 1) {
        inputsRef.current[i + 1]?.focus();
        inputsRef.current[i + 1]?.select();
      }
    };

    const handleKeyDown = (i, e) => {
      if (e.key === "Backspace") {
        e.preventDefault();
        const newValues = [...values];
        if (newValues[i]) {
          newValues[i] = "";
          update(newValues);
        } else if (i > 0) {
          newValues[i - 1] = "";
          update(newValues);
          inputsRef.current[i - 1]?.focus();
        }
      } else if (e.key === "ArrowLeft" && i > 0) {
        e.preventDefault();
        inputsRef.current[i - 1]?.focus();
        inputsRef.current[i - 1]?.select();
      } else if (e.key === "ArrowRight" && i < length - 1) {
        e.preventDefault();
        inputsRef.current[i + 1]?.focus();
        inputsRef.current[i + 1]?.select();
      }
    };

    const handlePaste = (e) => {
      e.preventDefault();
      const pasted = e.clipboardData
        .getData("text")
        .toUpperCase()
        .replace(/[^A-Z]/g, "")
        .slice(0, length);

      if (!pasted) return;

      const newValues = Array(length).fill("");
      for (let i = 0; i < pasted.length; i++) {
        newValues[i] = pasted[i];
      }
      update(newValues);

      const focusIndex = Math.min(pasted.length, length - 1);
      setTimeout(() => {
        inputsRef.current[focusIndex]?.focus();
        inputsRef.current[focusIndex]?.select();
      }, 0);
    };

    return (
      <div className="d-flex justify-content-center align-items-center flex-nowrap w-100">
        {Array.from({ length }).map((_, i) => (
          <React.Fragment key={i}>
            <input
              ref={(el) => (inputsRef.current[i] = el)}
              type="text"
              inputMode="text"
              autoComplete="one-time-code"
              maxLength={1}
              value={values[i]}
              onChange={(e) => handleChange(i, e)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              onPaste={handlePaste}
              onFocus={(e) => e.target.select()}
              disabled={disabled}
              className={`form-control text-center fw-bold p-0 ${
                error ? "is-invalid" : ""
              }`}
              style={{
                // Cajas flexibles: se encogen si el contenedor es angosto (1024×768)
                // en vez de desbordarlo. maxWidth conserva el tamaño original en
                // pantallas con espacio de sobra.
                flex: "1 1 0",
                minWidth: 0,
                maxWidth: "44px",
                height: "56px",
                fontSize: "1.6rem",
                fontFamily: "monospace",
                textTransform: "uppercase",
                // Bootstrap añade un icono SVG de error como background-image en
                // .is-invalid, que en una caja de 1 carácter tapa lo que se escribe.
                // Se anula: el borde rojo ya comunica el error.
                backgroundImage: "none",
              }}
            />
            {i < length - 1 && (
              <span
                className="text-muted fw-bold"
                style={{
                  fontSize: "1.4rem",
                  userSelect: "none",
                  flexShrink: 0,
                  marginInline: "2px",   // 👈 más angosto que mx-1: libera ancho en 1024px
                }}
              >
                -
              </span>
            )}
          </React.Fragment>
        ))}
      </div>
    );
  }
);

export default OtpInput;