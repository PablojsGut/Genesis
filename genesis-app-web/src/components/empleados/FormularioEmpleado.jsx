import React, { useState, useEffect } from 'react';
import Select from '../components/Select';
import DireccionForm from '../components/DireccionForm';
import { getSucursales } from '../utils/api/get';
import { postEmpleadoConDireccion } from '../utils/api/post';
import { validateEmpleadoForm } from '../utils/validation/empleado';

const FormularioEmpleado = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    ap_paterno: '',
    ap_materno: '',
    nacimiento: '',
    fono: '',
    mail: '',
    id_sucursal: '',
    region: '',
    id_comuna: '',
    calle: '',
    num: '',
    dpto: '',
    cotiza: false,
  });

  const [wasValidated, setWasValidated] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [sucursales, setSucursales] = useState([]);

  useEffect(() => {
    const fetchSucursales = async () => {
      const data = await getSucursales();
      setSucursales(data);
    };
    fetchSucursales();
  }, []);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleCheckboxChange = (e) => {
    const { id, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: checked,
    }));
  };

  const handleSelectChange = (value) => {
    setFormData((prev) => ({
      ...prev,
      id_sucursal: value,
    }));
  };

  const handleDireccionChange = (updatedForm) => {
    setFormData(updatedForm);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateEmpleadoForm(formData);
    setFormErrors(validationErrors);

    const form = e.target;

    if (Object.keys(validationErrors).length > 0 || !form.checkValidity()) {
      e.stopPropagation();
      setWasValidated(true);
      return;
    }

    // Preparamos la dirección, limpiando espacios
    const direccion = {
      calle: formData.calle?.trim() || null,
      num: formData.num?.trim() || null,
      dpto: formData.dpto?.trim() || null,
      id_comuna: formData.id_comuna || null,
    };

    // Verificamos si la dirección está vacía (todos sus campos principales vacíos)
    const direccionVacia = !direccion.calle && !direccion.num && !direccion.id_comuna;

    const empleadoPayload = {
      nombre: formData.nombre,
      ap_paterno: formData.ap_paterno,
      ap_materno: formData.ap_materno || null,
      nacimiento: formData.nacimiento || null,
      fono: formData.fono || null,
      mail: formData.mail || null,
      id_sucursal: Number(formData.id_sucursal),
      cotizacion: formData.cotiza,
      direccion: direccionVacia ? null : direccion
    };

    try {
      console.log(empleadoPayload);
      const response = await postEmpleadoConDireccion(empleadoPayload);
      alert(`✅ Empleado creado correctamente con ID: ${response.id_empleado}`);

      // Limpiar el formulario
      setFormData({
        nombre: '',
        ap_paterno: '',
        ap_materno: '',
        nacimiento: '',
        fono: '',
        mail: '',
        id_sucursal: '',
        region: '',
        id_comuna: '',
        calle: '',
        num: '',
        dpto: '',
        cotiza: false,
      });

      setWasValidated(false);
      setFormErrors({});
    } catch (error) {
      alert(`❌ Error al ingresar empleado: ${error.message}`);
    }

    setWasValidated(true);
  };


  return (
    <div className="container mt-5">
      <h3 className="mb-3">Formulario: Registro de Empleado</h3>
      <p>
        Debe de llenar el siguiente formulario para registrar al empleado en el sistema.
        <br />
        Los campos que tienen un asterisco en rojo (ej: <span className="text-danger">*</span>) son obligatorios.
        <br />
        La dirección del empleado no es obligatoria a registrar.
      </p>

      <form
        className={`row g-3 border p-4 rounded shadow-sm needs-validation ${wasValidated ? 'was-validated' : ''}`}
        noValidate
        onSubmit={handleSubmit}
      >
        {/* Sección: Datos personales */}
        <fieldset className="border rounded p-3 col-12">
          <legend className="float-none w-auto px-2 fs-5">Datos del Empleado</legend>

          <div className="row g-3">
            <div className="col-md-4">
              <label htmlFor="nombre" className="form-label">
                Nombre <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                className={`form-control ${formErrors.nombre ? 'is-invalid' : ''}`}
                id="nombre"
                required
                maxLength="15"
                value={formData.nombre}
                onChange={handleChange}
              />
              <div className="invalid-feedback">{formErrors.nombre || 'Este campo es obligatorio.'}</div>
            </div>

            <div className="col-md-4">
              <label htmlFor="ap_paterno" className="form-label">
                Apellido Paterno <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                className={`form-control ${formErrors.ap_paterno ? 'is-invalid' : ''}`}
                id="ap_paterno"
                required
                maxLength="15"
                value={formData.ap_paterno}
                onChange={handleChange}
              />
              <div className="invalid-feedback">{formErrors.ap_paterno || 'Este campo es obligatorio.'}</div>
            </div>

            <div className="col-md-4">
              <label htmlFor="ap_materno" className="form-label">Apellido Materno</label>
              <input
                type="text"
                className={`form-control ${formErrors.ap_materno ? 'is-invalid' : ''}`}
                id="ap_materno"
                maxLength="15"
                value={formData.ap_materno}
                onChange={handleChange}
              />
              <div className="invalid-feedback">{formErrors.ap_materno}</div>
            </div>

            <div className="col-md-4">
              <label htmlFor="nacimiento" className="form-label">Fecha de Nacimiento</label>
              <input
                type="date"
                className="form-control"
                id="nacimiento"
                value={formData.nacimiento}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-4">
              <label htmlFor="fono" className="form-label">Teléfono</label>
              <input
                type="text"
                className={`form-control ${formErrors.fono ? 'is-invalid' : ''}`}
                id="fono"
                maxLength="9"
                value={formData.fono}
                onChange={handleChange}
              />
              <div className="invalid-feedback">
                {formErrors.fono || 'Debe contener 9 dígitos y comenzar con 9.'}
              </div>
            </div>

            <div className="col-md-4">
              <label htmlFor="mail" className="form-label">Correo Electrónico</label>
              <input
                type="email"
                className={`form-control ${formErrors.mail ? 'is-invalid' : ''}`}
                id="mail"
                maxLength="50"
                value={formData.mail}
                onChange={handleChange}
              />
              <div className="invalid-feedback">
                {formErrors.mail || 'Debe ser un correo válido.'}
              </div>
            </div>

            <div className="col-md-6">
              <label htmlFor="id_sucursal" className="form-label">
                Sucursal <span className="text-danger">*</span>
              </label>
              <Select
                label="Asignar un local"
                options={sucursales}
                value={formData.id_sucursal}
                onChange={handleSelectChange}
                required
              />
              {formErrors.id_sucursal && (
                <div className="text-danger mt-1">{formErrors.id_sucursal}</div>
              )}
            </div>

            <div className="col-md-6 d-flex align-items-center">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="cotiza"
                  checked={formData.cotiza}
                  onChange={handleCheckboxChange}
                />
                <label className="form-check-label" htmlFor="cotiza">
                  El empleado cotiza en su sueldo
                </label>
              </div>
            </div>
          </div>
        </fieldset>

        {/* Sección: Dirección (opcional) */}
        <fieldset className="border rounded p-3 col-12">
          <legend className="float-none w-auto px-2 fs-5">Dirección (opcional)</legend>
          <DireccionForm formData={formData} onChange={handleDireccionChange} />
        </fieldset>

        <div className="col-12">
          <button className="btn btn-primary" type="submit">
            Guardar Empleado
          </button>
        </div>
      </form>
    </div>
  );
};

export default FormularioEmpleado;
