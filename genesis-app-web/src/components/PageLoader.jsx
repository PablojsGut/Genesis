// src/components/PageLoader.jsx
// Fallback de <Suspense> mientras se descarga el chunk de una página lazy.
function PageLoader() {
  return (
    <div className="d-flex justify-content-center align-items-center py-5">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Cargando…</span>
      </div>
    </div>
  );
}

export default PageLoader;
