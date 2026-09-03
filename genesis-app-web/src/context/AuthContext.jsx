// src/context/AuthContext.jsx
// Estado de sesión en memoria. Antes el rol/local/exp se derivaban decodificando
// el JWT de localStorage; con la cookie httpOnly el JS ya NO puede leer el token,
// así que la fuente de verdad de la sesión es el backend (GET /cuenta/me).
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { getSession } from "../utils/apis/api-app/get";
import { postLogout } from "../utils/apis/api-app/post";

const AuthContext = createContext(null);

// Normaliza la respuesta del backend a { usuario, rol, local }.
// rol/local (numéricos) son la base de los guards de ruta (rol === 1 = admin).
// Se contemplan varias formas por tolerancia al contrato del backend.
const normalizeSession = (raw) => {
  if (!raw) return null;
  const usuario = raw.usuario ?? raw;
  const rol = raw.rol ?? usuario.rol ?? usuario.id_rol ?? null;
  const local = raw.local ?? usuario.local ?? usuario.id_local ?? null;
  return { usuario, rol, local };
};

export const AuthProvider = ({ children }) => {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  // Espejo síncrono de `session` para leer el valor actual dentro de listeners
  // sin cierres obsoletos (stale closures).
  const sessionRef = useRef(null);

  const applySession = useCallback((raw) => {
    const s = normalizeSession(raw);
    sessionRef.current = s;
    setSession(s);
    return s;
  }, []);

  const clearSession = useCallback(() => {
    sessionRef.current = null;
    setSession(null);
  }, []);

  // Pregunta al backend si la cookie httpOnly es válida y rehidrata la sesión.
  // getSession devuelve null en un 401 (no logueado) sin ensuciar la consola.
  const refresh = useCallback(async () => {
    try {
      const me = await getSession(); // GET /cuenta/me → null si no hay sesión
      if (!me) {
        clearSession();
        return null;
      }
      return applySession(me);
    } catch {
      // 500 / red caída → tratamos como sin sesión (muestra login).
      clearSession();
      return null;
    }
  }, [applySession, clearSession]);

  // Bootstrap al cargar la app: reconstruye la sesión desde la cookie (si existe).
  useEffect(() => {
    let mounted = true;
    (async () => {
      await refresh();
      if (mounted) setLoading(false);
    })();
    return () => {
      mounted = false;
    };
  }, [refresh]);

  // Auto-logout reactivo: si un request devuelve 401/403 con sesión activa,
  // la limpiamos y ProtectedRoute redirige a /login. Si no había sesión (p.ej.
  // el 401 del bootstrap), no hacemos nada para evitar bucles.
  useEffect(() => {
    const onUnauthorized = () => {
      if (sessionRef.current) clearSession();
    };
    window.addEventListener("auth:unauthorized", onUnauthorized);
    return () => window.removeEventListener("auth:unauthorized", onUnauthorized);
  }, [clearSession]);

  // login: tras verificar el código el backend DEBERÍA haber dejado la cookie
  // httpOnly. En vez de confiar ciegamente en el body de la respuesta (podía
  // quedar "logueado a medias" si el navegador no llegaba a guardar la cookie
  // en prod, y recién se notaba al navegar o recargar), confirmamos contra el
  // propio backend con `refresh()` — reusa `getSession()`, que ya tolera el
  // cold-start de Passenger/cPanel. Devuelve la sesión o null si la cookie no
  // se guardó de verdad.
  const login = useCallback(() => refresh(), [refresh]);

  const logout = useCallback(async () => {
    await postLogout(); // limpia la cookie en el backend
    clearSession();
  }, [clearSession]);

  // Actualiza datos cosméticos del usuario (p.ej. al editar Mi Cuenta) sin recargar.
  const updateUsuario = useCallback((patch) => {
    setSession((prev) => {
      if (!prev) return prev;
      const next = { ...prev, usuario: { ...prev.usuario, ...patch } };
      sessionRef.current = next;
      return next;
    });
  }, []);

  // Memoizado para que los consumidores de useAuth() no se re-rendericen en
  // cada render de AuthProvider cuando la sesión no cambió.
  const value = useMemo(() => ({
    loading,
    authenticated: !!session,
    usuario: session?.usuario ?? null,
    rol: session?.rol ?? null,
    local: session?.local ?? null,
    login,
    logout,
    refresh,
    updateUsuario,
  }), [loading, session, login, logout, refresh, updateUsuario]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth debe usarse dentro de <AuthProvider>");
  return ctx;
};
