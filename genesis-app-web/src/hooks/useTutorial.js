// src/hooks/useTutorial.js
// Contenido del tutorial guiado: vive en JSON (src/assets/tutorial.json), no en la
// base de datos. Este hook centraliza el filtro por rol para no repetirlo en la página.
import { useMemo } from "react";
import tutorialData from "../assets/tutorial.json";
import { useAuth } from "../context/AuthContext";

export function useTutorial() {
  const { rol } = useAuth();

  const sections = useMemo(
    () => tutorialData.filter((section) => !section.adminOnly || rol === 1),
    [rol]
  );

  return { sections };
}
