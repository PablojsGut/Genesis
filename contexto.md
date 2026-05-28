This file is a merged representation of the entire codebase, combined into a single document by Repomix.

<file_summary>
This section contains a summary of this file.

<purpose>
This file contains a packed representation of the entire repository's contents.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.
</purpose>

<file_format>
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  - File path as an attribute
  - Full contents of the file
</file_format>

<usage_guidelines>
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.
</usage_guidelines>

<notes>
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Files are sorted by Git change count (files with more changes are at the bottom)
</notes>

</file_summary>

<directory_structure>
genesis-api-app/
  config/
    database.js
    huellero.js
    mailer.js
    normalizer.js
  controllers/
    cobro.controller.js
    color.controller.js
    combo.controller.js
    cuenta.controller.js
    dashboard.controller.js
    detalle_funcion.controller.js
    direccion.controller.js
    empleado.controller.js
    entrega_uniforme.controller.js
    funcion.controller.js
    historial_disponibilidad.controller.js
    horario.controller.js
    horas_libro.controller.js
    nombre_huellero.controller.js
    registro_huellero.controller.js
    regla_turno.controller.js
    sucursal.controller.js
    tipo_disponibilidad.controller.js
    tipo_turno.controller.js
    tipo_uniforme.controller.js
    uniforme.controller.js
  middleware/
    auth.js
    encryptResponse.js
    key.js
    roles.js
    security.js
  models/
    AuditoriaCuenta.js
    AuditoriaLocal.js
    Cobro.js
    CodigoCuenta.js
    Color.js
    Cuenta.js
    DetalleCuenta.js
    DetalleCuentaSucursal.js
    DetalleFuncion.js
    DetalleJornada.js
    DetalleJornadaLocal.js
    Direccion.js
    Empleado.js
    EntregaUniforme.js
    EstadoCuenta.js
    Funcion.js
    HistorialDisponibilidad.js
    Horario.js
    HorasLibro.js
    index.js
    Local.js
    NombreHuellero.js
    RegistroHuellero.js
    ReglaTurno.js
    Sucursal.js
    TipoCuenta.js
    TipoDisponibilidad.js
    TipoJornada.js
    TipoPago.js
    TipoTurno.js
    TipoUniforme.js
    Uniforme.js
  routes/
    cobro.routes.js
    color.routes.js
    combo.routes.js
    cuenta.routes.js
    dashboard.routes.js
    detalle_funcion.routes.js
    direccion.routes.js
    empleado.routes.js
    entrega_uniforme.routes.js
    funcion.routes.js
    historial_disponibilidad.routes.js
    horario.routes.js
    horas_libro.routes.js
    nombre_huellero.routes.js
    registro_huellero.routes.js
    regla_turno.routes.js
    sucursal.routes.js
    tipo_disponibilidad.routes.js
    tipo_turno.routes.js
    tipo_uniforme.routes.js
    uniforme.routes.js
  services/
    cobro.service.js
    codigo_cuenta.service.js
    color.service.js
    combo.service.js
    cuenta.service.js
    dashboard.service.js
    detalle_funcion.service.js
    direccion.service.js
    empleado.service.js
    entrega_uniforme.service.js
    funcion.service.js
    historial_disponibilidad.service.js
    horario.service.js
    horas_libro.service.js
    nombre_huellero.service.js
    registro_huellero.service.js
    regla_turno.service.js
    sucursal.service.js
    tipo_disponibilidad.service.js
    tipo_turno.service.js
    tipo_uniforme.service.js
    uniforme.service.js
  .npmrc
  package.json
  pnpm-workspace.yaml
  server.js
genesis-apis/
  assets/
    holidays/
      holidays_2026.json
    dias.json
    holidays.json
    mes.json
    regiones_comunas.json
  config/
    cambioHora.js
    holidays.js
    regiones_comunas.js
  controllers/
    calendario.controller.js
    comuna.controller.js
    region.controller.js
  middleware/
    encryptResponse.js
    key.js
  models/
    Comuna.js
    Dia.js
    Mes.js
    Provincia.js
    Region.js
    Semana.js
  routes/
    calendario.routes.js
    comuna.routes.js
    region.routes.js
  services/
    calendario.service.js
    comuna.service.js
    region.service.js
  .npmrc
  package.json
  server.js
genesis-app-web/
  public/
    icons/
      Genesis_Logo_Dark.ico
      Genesis_Logo.ico
    img/
      error/
        error_1.jpeg
      home/
        home_1.jpeg
        home_2.jpeg
        home_3.jpeg
    style/
      add-select.css
      cubo-btn.css
      FormularioEmpleado.css
      main.css
      ToggleSwitch.css
    vite.svg
  src/
    assets/
      dias.json
      home.json
      meses.json
      navbar.json
      react.svg
    components/
      cobros/
        CobrosPendientesPanel.jsx
        HistorialCobrosPanel.jsx
      crear_horarios/
        SemanasAccordion.jsx
        TarjetaTurno.jsx
      cuentas/
        BadgeTipo.jsx
        FilaCuenta.jsx
        FormCrearCuenta.jsx
        ModalEditarCuenta.jsx
        ModalEliminarCuenta.jsx
        SucursalesDots.jsx
        TablaCuentas.jsx
      dashboard/
        GraficoAtraso.jsx
        GraficoAusentismo.jsx
        GraficoCargaFuncion.jsx
        GraficoComparativa.jsx
        GraficoPuntualidad.jsx
        helpers.js
        KpiResumen.jsx
        Panel.jsx
        TablaTop.jsx
        TablaTurnosRepetidos.jsx
      empleados/
        AccordionEmpleado.jsx
        DatosCard.jsx
        DatosEmpleado.jsx
        DireccionCard.jsx
        DisponibilidadCard.jsx
        HistorialDisponibilidadTable.jsx
        HuelleroCard.jsx
        LocalCard.jsx
      login/
        LoginShowcase.jsx
        OtpInput.jsx
      registrar_horas_huellero/
        ModalConfirmarReemplazo.jsx
        ResumenImportacion.jsx
        VisorRegistros.jsx
      registrar_horas_libro/
        HorasLibroTabs.jsx
        SemanaTabla.jsx
        TablasSemanas.jsx
      reglas_turno/
        DiaReglaCard.jsx
        TipoTurnoGroup.jsx
      sucursales/
        FormCrearSucursal.jsx
        FormEditarSucursal.jsx
        PaletaColores.jsx
        TarjetaSucursal.jsx
      ver_horarios/
        HorarioTabla.jsx
        ReporteHorasTabla.jsx
        SemanasLista.jsx
      AddSelectCircle.jsx
      Alerts.jsx
      BadgeDisponibilidad.jsx
      BadgeFuncion.jsx
      BotonCubo.jsx
      CardInformation.jsx
      Navbar.jsx
      ProtectedRoute.jsx
      Select.jsx
      ToggleSwitch.jsx
    pages/
      AdministrarReglasTurnos.jsx
      CalendarioMes.jsx
      Cobros.jsx
      Empleados.jsx
      FormularioEmpleado.jsx
      GestionCuentas.jsx
      GestionSucursales.jsx
      Home.jsx
      ImportarRegistros.jsx
      Login.jsx
      MiCuenta.jsx
      SeleccionarSemana.jsx
      SeleccionarSucursal.jsx
      TurnosDia.jsx
      VerHorarios.jsx
    utils/
      apis/
        api-app/
          delete.js
          get.js
          helper.js
          post.js
          put.js
        calendario.js
        regiones_comuna.js
      auth/
        authHeaders.js
        getTokenPayload.js
        isTokenExpired.js
      normalizers/
        excel_huellero.js
        fecha.js
        fono.js
        rut.js
      validators/
        direccion.js
        disponibilidad.js
        empleado.js
      decrypt.js
      format.js
    App.css
    App.jsx
    main.jsx
  .gitignore
  .npmrc
  eslint.config.js
  index.html
  package.json
  pnpm-workspace.yaml
  README.md
  vite.config.js
.gitignore
dump-Genesis-202605230430.sql
Informe de asistencia.xls
Informe de asistencia.xls:Zone.Identifier
</directory_structure>

<files>
This section contains the contents of the repository's files.

<file path="dump-Genesis-202605230430.sql">
/*M!999999\- enable the sandbox mode */ 
-- MariaDB dump 10.19-12.2.2-MariaDB, for Win64 (AMD64)
--
-- Host: 172.17.19.187    Database: Genesis
-- ------------------------------------------------------
-- Server version	10.11.14-MariaDB-0ubuntu0.24.04.1

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*M!100616 SET @OLD_NOTE_VERBOSITY=@@NOTE_VERBOSITY, NOTE_VERBOSITY=0 */;

--
-- Table structure for table `AuditoriaCuenta`
--

DROP TABLE IF EXISTS `AuditoriaCuenta`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `AuditoriaCuenta` (
  `tabla` varchar(100) NOT NULL,
  `accion` enum('INSERT','UPDATE','DELETE','LOGIN_OK','LOGIN_FAIL','LOGIN_REQUEST') NOT NULL,
  `registro_id` varchar(255) NOT NULL,
  `id_auditoria_cuenta` bigint(20) NOT NULL AUTO_INCREMENT,
  `id_cuenta` int(11) NOT NULL,
  `fecha` timestamp NULL DEFAULT current_timestamp(),
  `datos_anteriores` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`datos_anteriores`)),
  `datos_nuevos` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`datos_nuevos`)),
  PRIMARY KEY (`id_auditoria_cuenta`),
  KEY `Auditoria_Cuenta_FK` (`id_cuenta`),
  CONSTRAINT `Auditoria_Cuenta_FK` FOREIGN KEY (`id_cuenta`) REFERENCES `Cuenta` (`id_cuenta`)
) ENGINE=InnoDB AUTO_INCREMENT=34 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `AuditoriaCuenta`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `AuditoriaCuenta` WRITE;
/*!40000 ALTER TABLE `AuditoriaCuenta` DISABLE KEYS */;
INSERT INTO `AuditoriaCuenta` VALUES
('Cuenta','LOGIN_REQUEST','1',1,1,'2026-05-16 03:04:29',NULL,'{\"expira_en\":\"2026-05-16T03:09:24.064Z\"}'),
('Cuenta','LOGIN_OK','1',2,1,'2026-05-16 03:05:00',NULL,NULL),
('Cuenta','LOGIN_REQUEST','1',3,1,'2026-05-16 03:08:46',NULL,'{\"expira_en\":\"2026-05-16T03:13:41.530Z\"}'),
('Cuenta','LOGIN_OK','1',4,1,'2026-05-16 03:09:01',NULL,NULL),
('Cuenta','LOGIN_REQUEST','5',5,5,'2026-05-16 03:10:02',NULL,'{\"expira_en\":\"2026-05-16T03:14:57.035Z\"}'),
('Cuenta','LOGIN_OK','5',6,5,'2026-05-16 03:10:24',NULL,NULL),
('Cuenta','LOGIN_REQUEST','1',7,1,'2026-05-16 07:20:38',NULL,'{\"expira_en\":\"2026-05-16T07:25:33.010Z\"}'),
('Cuenta','LOGIN_FAIL','1',8,1,'2026-05-16 07:21:25',NULL,'{\"motivo\":\"Código incorrecto. Te quedan 2 intentos.\"}'),
('Cuenta','LOGIN_OK','1',9,1,'2026-05-16 07:21:46',NULL,NULL),
('ReglaTurno','INSERT','1',10,1,'2026-05-16 08:26:33',NULL,'{\"id_regla\":1,\"id_sucursal\":1,\"id_tipo_turno\":1,\"dia_semana\":1,\"nombre\":\"Turno Mañana\",\"hora_entrada\":\"11:00\",\"hora_salida\":\"18:00\"}'),
('ReglaTurno','UPDATE','1',11,1,'2026-05-16 08:26:43','{\"nombre\":\"Turno Mañana\",\"hora_entrada\":\"11:00:00\",\"hora_salida\":\"18:00:00\"}','{\"nombre\":\"Turno Mañana\",\"hora_entrada\":\"11:00\",\"hora_salida\":\"18:00\"}'),
('ReglaTurno','INSERT','2',12,1,'2026-05-16 08:27:03',NULL,'{\"id_regla\":2,\"id_sucursal\":1,\"id_tipo_turno\":1,\"dia_semana\":2,\"nombre\":\"Limpieza\",\"hora_entrada\":\"10:00\",\"hora_salida\":\"17:30\"}'),
('Cuenta','LOGIN_REQUEST','1',13,1,'2026-05-19 05:43:30',NULL,'{\"expira_en\":\"2026-05-19T05:48:24.892Z\"}'),
('Cuenta','LOGIN_OK','1',14,1,'2026-05-19 05:43:50',NULL,NULL),
('Cuenta','LOGIN_REQUEST','1',15,1,'2026-05-19 09:20:39',NULL,'{\"expira_en\":\"2026-05-19T09:25:31.679Z\"}'),
('Cuenta','LOGIN_OK','1',16,1,'2026-05-19 09:20:57',NULL,NULL),
('ReglaTurno','INSERT','3',17,1,'2026-05-19 09:21:52',NULL,'{\"id_regla\":3,\"id_sucursal\":1,\"id_tipo_turno\":1,\"dia_semana\":3,\"nombre\":\"Turno Mañana\",\"hora_entrada\":\"11:00\",\"hora_salida\":\"18:00\"}'),
('Cuenta','LOGIN_REQUEST','1',18,1,'2026-05-20 07:44:07',NULL,'{\"expira_en\":\"2026-05-20T07:48:59.970Z\"}'),
('Cuenta','LOGIN_OK','1',19,1,'2026-05-20 07:44:27',NULL,NULL),
('ReglaTurno','INSERT','4',20,1,'2026-05-20 08:41:52',NULL,'{\"id_regla\":4,\"id_sucursal\":3,\"id_tipo_turno\":1,\"dia_semana\":1,\"nombre\":\"Lunes\",\"hora_entrada\":\"11:00\",\"hora_salida\":\"18:00\"}'),
('Cuenta','LOGIN_REQUEST','1',21,1,'2026-05-20 09:48:38',NULL,'{\"expira_en\":\"2026-05-20T09:53:32.598Z\"}'),
('Cuenta','LOGIN_OK','1',22,1,'2026-05-20 09:49:06',NULL,NULL),
('Cuenta','LOGIN_REQUEST','5',23,5,'2026-05-20 10:09:50',NULL,'{\"expira_en\":\"2026-05-20T10:14:45.690Z\"}'),
('Cuenta','LOGIN_OK','5',24,5,'2026-05-20 10:10:05',NULL,NULL),
('Cuenta','LOGIN_REQUEST','1',25,1,'2026-05-23 01:37:21',NULL,'{\"expira_en\":\"2026-05-23T01:42:16.011Z\"}'),
('Cuenta','LOGIN_OK','1',26,1,'2026-05-23 01:39:13',NULL,NULL),
('Cuenta','LOGIN_REQUEST','1',27,1,'2026-05-23 06:16:52',NULL,'{\"expira_en\":\"2026-05-23T06:21:46.232Z\"}'),
('Cuenta','LOGIN_OK','1',28,1,'2026-05-23 06:17:13',NULL,NULL),
('ReglaTurno','INSERT','5',29,1,'2026-05-23 06:38:58',NULL,'{\"id_regla\":5,\"id_sucursal\":1,\"id_tipo_turno\":1,\"dia_semana\":4,\"nombre\":\"Turno Mañana\",\"hora_entrada\":\"11:00\",\"hora_salida\":\"18:00\"}'),
('ReglaTurno','INSERT','6',30,1,'2026-05-23 06:43:36',NULL,'{\"id_regla\":6,\"id_sucursal\":1,\"id_tipo_turno\":1,\"dia_semana\":5,\"nombre\":\"Turno Mañana\",\"hora_entrada\":\"11:00\",\"hora_salida\":\"18:30\"}'),
('ReglaTurno','INSERT','7',31,1,'2026-05-23 06:43:37',NULL,'{\"id_regla\":7,\"id_sucursal\":1,\"id_tipo_turno\":1,\"dia_semana\":6,\"nombre\":\"Turno Mañana\",\"hora_entrada\":\"11:00\",\"hora_salida\":\"18:00\"}'),
('Cuenta','LOGIN_REQUEST','1',32,1,'2026-05-23 08:17:43',NULL,'{\"expira_en\":\"2026-05-23T08:22:39.098Z\"}'),
('Cuenta','LOGIN_OK','1',33,1,'2026-05-23 08:18:02',NULL,NULL);
/*!40000 ALTER TABLE `AuditoriaCuenta` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `AuditoriaLocal`
--

DROP TABLE IF EXISTS `AuditoriaLocal`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `AuditoriaLocal` (
  `id_auditoria_local` bigint(20) NOT NULL AUTO_INCREMENT,
  `tabla` varchar(100) NOT NULL,
  `accion` enum('INSERT','UPDATE','DELETE') NOT NULL,
  `registro_id` varchar(255) NOT NULL,
  `id_local` int(11) NOT NULL,
  `registro` timestamp NULL DEFAULT current_timestamp(),
  `datos_anteriores` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`datos_anteriores`)),
  `datos_nuevos` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`datos_nuevos`)),
  PRIMARY KEY (`id_auditoria_local`),
  KEY `AuditoriaLocal_Local_FK` (`id_local`),
  CONSTRAINT `AuditoriaLocal_Local_FK` FOREIGN KEY (`id_local`) REFERENCES `Local` (`id_local`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `AuditoriaLocal`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `AuditoriaLocal` WRITE;
/*!40000 ALTER TABLE `AuditoriaLocal` DISABLE KEYS */;
/*!40000 ALTER TABLE `AuditoriaLocal` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `Cobro`
--

DROP TABLE IF EXISTS `Cobro`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `Cobro` (
  `id_cobro` int(11) NOT NULL AUTO_INCREMENT,
  `id_local` int(11) NOT NULL,
  `anio` smallint(4) NOT NULL,
  `mes` tinyint(2) NOT NULL,
  `total_cobro` decimal(10,2) NOT NULL,
  `generado_en` datetime NOT NULL DEFAULT current_timestamp(),
  `fecha_vence` date NOT NULL,
  `fecha_pago` datetime DEFAULT NULL,
  `descuento` decimal(10,2) NOT NULL,
  `subtotal` decimal(10,2) NOT NULL,
  `iva_porcentaje` decimal(5,2) NOT NULL,
  `iva_monto` decimal(10,2) NOT NULL,
  `id_tipo_pago` tinyint(4) DEFAULT NULL,
  PRIMARY KEY (`id_cobro`),
  UNIQUE KEY `ResumenCobro_UNIQUE` (`id_local`,`anio`,`mes`),
  KEY `Cobro_TipoPago_FK` (`id_tipo_pago`),
  CONSTRAINT `Cobro_TipoPago_FK` FOREIGN KEY (`id_tipo_pago`) REFERENCES `TipoPago` (`id_tipo_pago`),
  CONSTRAINT `ResumenCobro_Local_FK` FOREIGN KEY (`id_local`) REFERENCES `Local` (`id_local`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Cobro`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `Cobro` WRITE;
/*!40000 ALTER TABLE `Cobro` DISABLE KEYS */;
/*!40000 ALTER TABLE `Cobro` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `CodigoCuenta`
--

DROP TABLE IF EXISTS `CodigoCuenta`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `CodigoCuenta` (
  `id_cuenta` int(11) NOT NULL,
  `codigo_hash` varchar(255) NOT NULL,
  `generado_en` datetime NOT NULL DEFAULT current_timestamp(),
  `expira_en` datetime NOT NULL,
  `intentos_fallidos` int(11) NOT NULL DEFAULT 0,
  `usado_en` datetime DEFAULT NULL,
  PRIMARY KEY (`id_cuenta`),
  CONSTRAINT `CodigoCuenta_Cuenta_FK` FOREIGN KEY (`id_cuenta`) REFERENCES `Cuenta` (`id_cuenta`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `CodigoCuenta`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `CodigoCuenta` WRITE;
/*!40000 ALTER TABLE `CodigoCuenta` DISABLE KEYS */;
INSERT INTO `CodigoCuenta` VALUES
(1,'$argon2id$v=19$m=65536,t=3,p=1$M8JZNBG5tVeUBY/vk+iXBQ$YwUJQDH8XTg8dRucD3F9LwGRxG04wh11NTakjKi52Ao','2026-05-23 08:17:39','2026-05-23 08:22:39',0,'2026-05-23 08:18:02'),
(5,'$argon2id$v=19$m=65536,t=3,p=1$6UB+PwiHR7hanIaecRFCnw$nTsgpA1Z+/Nl8fp/4c9wo0HjE92ylxz8hBRzpwSmNT0','2026-05-20 10:09:45','2026-05-20 10:14:45',0,'2026-05-20 10:10:05');
/*!40000 ALTER TABLE `CodigoCuenta` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `Color`
--

DROP TABLE IF EXISTS `Color`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `Color` (
  `id_color` int(2) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(15) NOT NULL,
  `codigo_css` varchar(7) NOT NULL,
  PRIMARY KEY (`id_color`),
  UNIQUE KEY `Color_UNIQUE` (`nombre`),
  UNIQUE KEY `Color_UNIQUE_1` (`codigo_css`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Color`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `Color` WRITE;
/*!40000 ALTER TABLE `Color` DISABLE KEYS */;
INSERT INTO `Color` VALUES
(1,'Rojo','#FF0000'),
(2,'Azul','#0000FF'),
(3,'Amarillo','#FFFF00'),
(4,'Verde','#008000'),
(5,'Morado','#800080'),
(6,'Rosado','#FFC0CB'),
(7,'Cafe','#8B4513'),
(8,'Naranja','#FFA500'),
(9,'Blanco','#F5F5F5'),
(10,'Negro','#1A1A1A');
/*!40000 ALTER TABLE `Color` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `Cuenta`
--

DROP TABLE IF EXISTS `Cuenta`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `Cuenta` (
  `id_cuenta` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(15) NOT NULL,
  `apellido` varchar(15) NOT NULL,
  `mail` varchar(100) NOT NULL,
  `id_local` int(11) NOT NULL,
  `id_tipo_cuenta` tinyint(4) NOT NULL,
  `activada` tinyint(1) NOT NULL,
  `bloqueada` tinyint(1) NOT NULL DEFAULT 0,
  `FECHA_BLOQUEO` datetime DEFAULT NULL,
  PRIMARY KEY (`id_cuenta`),
  UNIQUE KEY `Cuenta_UNIQUE` (`mail`),
  KEY `Cuenta_Local_FK` (`id_local`),
  KEY `Cuenta_TipoCuenta_FK` (`id_tipo_cuenta`),
  CONSTRAINT `Cuenta_Local_FK` FOREIGN KEY (`id_local`) REFERENCES `Local` (`id_local`),
  CONSTRAINT `Cuenta_TipoCuenta_FK` FOREIGN KEY (`id_tipo_cuenta`) REFERENCES `TipoCuenta` (`id_tipo_cuenta`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Cuenta`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `Cuenta` WRITE;
/*!40000 ALTER TABLE `Cuenta` DISABLE KEYS */;
INSERT INTO `Cuenta` VALUES
(1,'Pablo','Gutiérrez','pablojgut03@gmail.com',1,1,1,0,NULL),
(5,'Jhon','Doe','biglord069@gmail.com',1,2,1,0,NULL);
/*!40000 ALTER TABLE `Cuenta` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `DetalleCuenta`
--

DROP TABLE IF EXISTS `DetalleCuenta`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `DetalleCuenta` (
  `id_cuenta` int(11) NOT NULL,
  `id_estado` tinyint(4) NOT NULL,
  `registro` datetime NOT NULL,
  PRIMARY KEY (`id_cuenta`,`id_estado`),
  KEY `DetalleCuenta_EstadoCuenta_FK` (`id_estado`),
  CONSTRAINT `DetalleCuenta_Cuenta_FK` FOREIGN KEY (`id_cuenta`) REFERENCES `Cuenta` (`id_cuenta`),
  CONSTRAINT `DetalleCuenta_EstadoCuenta_FK` FOREIGN KEY (`id_estado`) REFERENCES `EstadoCuenta` (`id_estado`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `DetalleCuenta`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `DetalleCuenta` WRITE;
/*!40000 ALTER TABLE `DetalleCuenta` DISABLE KEYS */;
/*!40000 ALTER TABLE `DetalleCuenta` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `DetalleCuentaSucursal`
--

DROP TABLE IF EXISTS `DetalleCuentaSucursal`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `DetalleCuentaSucursal` (
  `id_cuenta` int(11) NOT NULL,
  `id_sucursal` int(11) NOT NULL,
  `registro` datetime NOT NULL,
  PRIMARY KEY (`id_cuenta`,`id_sucursal`),
  KEY `DetalleCuentaSucursal_Sucursal_FK` (`id_sucursal`),
  CONSTRAINT `DetalleCuentaSucursal_Cuenta_FK` FOREIGN KEY (`id_cuenta`) REFERENCES `Cuenta` (`id_cuenta`),
  CONSTRAINT `DetalleCuentaSucursal_Sucursal_FK` FOREIGN KEY (`id_sucursal`) REFERENCES `Sucursal` (`id_sucursal`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `DetalleCuentaSucursal`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `DetalleCuentaSucursal` WRITE;
/*!40000 ALTER TABLE `DetalleCuentaSucursal` DISABLE KEYS */;
INSERT INTO `DetalleCuentaSucursal` VALUES
(1,1,'2026-03-03 00:00:00'),
(1,2,'2026-03-03 00:00:00'),
(1,3,'2026-03-03 00:00:00'),
(1,4,'2026-03-03 00:00:00'),
(5,1,'2026-05-07 02:53:04');
/*!40000 ALTER TABLE `DetalleCuentaSucursal` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `DetalleFuncion`
--

DROP TABLE IF EXISTS `DetalleFuncion`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `DetalleFuncion` (
  `id_empleado` int(11) NOT NULL,
  `id_funcion` int(11) NOT NULL,
  `registro` datetime NOT NULL,
  PRIMARY KEY (`id_empleado`,`id_funcion`),
  KEY `DetalleFuncion_Funcion_FK` (`id_funcion`),
  CONSTRAINT `DetalleFuncion_Empleado_FK` FOREIGN KEY (`id_empleado`) REFERENCES `Empleado` (`id_empleado`),
  CONSTRAINT `DetalleFuncion_Funcion_FK` FOREIGN KEY (`id_funcion`) REFERENCES `Funcion` (`id_funcion`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `DetalleFuncion`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `DetalleFuncion` WRITE;
/*!40000 ALTER TABLE `DetalleFuncion` DISABLE KEYS */;
INSERT INTO `DetalleFuncion` VALUES
(1,1,'2025-10-21 08:35:43'),
(1,2,'2026-03-04 08:10:54'),
(2,1,'2026-04-28 10:06:56'),
(2,2,'2026-04-17 00:48:51'),
(2,3,'2026-04-28 10:06:56'),
(3,1,'2026-04-17 00:49:38'),
(3,3,'2026-04-17 00:49:38'),
(4,1,'2026-01-25 04:17:31'),
(4,2,'2026-01-21 03:25:31'),
(4,3,'2026-01-25 04:17:29'),
(9,1,'2026-01-30 09:28:28'),
(9,3,'2026-01-30 09:28:28'),
(11,3,'2026-04-16 23:57:05'),
(13,2,'2026-04-28 09:42:51'),
(14,2,'2026-04-28 09:46:59'),
(14,3,'2026-04-28 09:46:59'),
(15,3,'2026-04-28 09:47:47'),
(16,3,'2026-04-28 09:48:37'),
(17,1,'2026-04-28 09:49:22'),
(17,3,'2026-04-28 09:56:42'),
(18,1,'2026-04-28 09:57:45'),
(19,2,'2026-04-28 09:58:21'),
(20,2,'2026-04-28 09:59:01'),
(20,3,'2026-04-28 09:59:01'),
(21,2,'2026-04-28 09:59:47'),
(21,3,'2026-04-28 09:59:47'),
(22,1,'2026-04-28 10:02:37'),
(22,2,'2026-04-28 10:02:37'),
(22,3,'2026-04-28 10:02:37'),
(23,1,'2026-04-28 10:03:55'),
(23,2,'2026-04-28 10:03:55'),
(23,3,'2026-04-28 10:03:55'),
(24,2,'2026-04-28 10:04:35'),
(24,3,'2026-04-28 10:04:35'),
(25,3,'2026-04-28 10:05:41'),
(26,2,'2026-04-28 10:17:17'),
(26,3,'2026-04-28 10:17:17'),
(27,1,'2026-04-28 10:18:31'),
(28,2,'2026-04-28 10:26:42'),
(28,3,'2026-04-28 10:26:42');
/*!40000 ALTER TABLE `DetalleFuncion` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `DetalleJornada`
--

DROP TABLE IF EXISTS `DetalleJornada`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `DetalleJornada` (
  `id_empleado` int(11) NOT NULL,
  `id_jornada` int(11) NOT NULL,
  `registro` datetime NOT NULL,
  PRIMARY KEY (`id_empleado`,`id_jornada`),
  KEY `DetalleJornada_TipoJornada_FK` (`id_jornada`),
  CONSTRAINT `DetalleJornada_Empleado_FK` FOREIGN KEY (`id_empleado`) REFERENCES `Empleado` (`id_empleado`),
  CONSTRAINT `DetalleJornada_TipoJornada_FK` FOREIGN KEY (`id_jornada`) REFERENCES `TipoJornada` (`id_jornada`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `DetalleJornada`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `DetalleJornada` WRITE;
/*!40000 ALTER TABLE `DetalleJornada` DISABLE KEYS */;
INSERT INTO `DetalleJornada` VALUES
(1,3,'2026-04-17 00:47:57'),
(2,1,'2026-04-17 00:48:51'),
(3,1,'2026-04-17 00:49:38'),
(4,1,'2026-04-17 00:48:40'),
(9,3,'2026-04-17 00:48:18'),
(11,2,'2026-04-16 23:57:05'),
(13,4,'2026-04-28 09:42:51'),
(14,4,'2026-04-28 09:46:59'),
(15,4,'2026-04-28 09:47:47'),
(16,4,'2026-04-28 09:48:37'),
(17,4,'2026-04-28 09:49:22'),
(18,4,'2026-04-28 09:57:45'),
(19,4,'2026-04-28 09:58:21'),
(20,4,'2026-04-28 09:59:01'),
(21,4,'2026-04-28 09:59:47'),
(22,3,'2026-04-28 10:02:37'),
(23,4,'2026-04-28 10:03:55'),
(24,4,'2026-04-28 10:04:35'),
(25,4,'2026-04-28 10:05:41'),
(26,4,'2026-04-28 10:17:17'),
(27,4,'2026-04-28 10:18:31'),
(28,4,'2026-04-28 10:26:42');
/*!40000 ALTER TABLE `DetalleJornada` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `DetalleJornadaLocal`
--

DROP TABLE IF EXISTS `DetalleJornadaLocal`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `DetalleJornadaLocal` (
  `id_local` int(11) NOT NULL,
  `id_jornada` int(11) NOT NULL,
  `registro` datetime NOT NULL,
  PRIMARY KEY (`id_local`,`id_jornada`),
  KEY `DetalleJornadaLocal_TipoJornada_FK` (`id_jornada`),
  CONSTRAINT `DetalleJornadaLocal_Local_FK` FOREIGN KEY (`id_local`) REFERENCES `Local` (`id_local`),
  CONSTRAINT `DetalleJornadaLocal_TipoJornada_FK` FOREIGN KEY (`id_jornada`) REFERENCES `TipoJornada` (`id_jornada`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `DetalleJornadaLocal`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `DetalleJornadaLocal` WRITE;
/*!40000 ALTER TABLE `DetalleJornadaLocal` DISABLE KEYS */;
INSERT INTO `DetalleJornadaLocal` VALUES
(1,1,'2026-04-15 00:00:00'),
(1,2,'2026-04-15 00:00:00'),
(1,3,'2026-04-15 00:00:00'),
(1,4,'2026-04-15 00:00:00'),
(1,5,'2026-04-15 00:00:00');
/*!40000 ALTER TABLE `DetalleJornadaLocal` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `Direccion`
--

DROP TABLE IF EXISTS `Direccion`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `Direccion` (
  `id_direccion` int(11) NOT NULL AUTO_INCREMENT,
  `calle` varchar(100) DEFAULT NULL,
  `num` varchar(10) DEFAULT NULL,
  `dpto` varchar(10) DEFAULT NULL,
  `id_comuna` varchar(10) DEFAULT NULL,
  `direccion` varchar(255) DEFAULT NULL,
  `link_maps` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id_direccion`)
) ENGINE=InnoDB AUTO_INCREMENT=18 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Direccion`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `Direccion` WRITE;
/*!40000 ALTER TABLE `Direccion` DISABLE KEYS */;
INSERT INTO `Direccion` VALUES
(1,'Nataniel Cox','136',NULL,'13101',NULL,NULL),
(2,'Valenzuela Castillo','1277',NULL,'13123',NULL,NULL),
(3,'Av. Príncipe de Gales','6681',NULL,'13113',NULL,NULL),
(4,'Dresden','4238',NULL,'13130',NULL,NULL),
(6,'San Eugenio','1065','13-D','13120',NULL,NULL),
(7,'Av. Libertador','123','4B','13101',NULL,NULL),
(8,'Eduardo de La Barra','1436',NULL,'13123',NULL,NULL),
(10,'San Eugenio','1080','13-D','13120',NULL,NULL),
(13,'Los Leones','123','45B','13101',NULL,NULL),
(17,NULL,NULL,NULL,NULL,'San Eugenio 1065, Ñuñoa, Región Metropolitana de Santiago','https://maps.google.com/?q=-33.4620235,-70.625321');
/*!40000 ALTER TABLE `Direccion` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `Empleado`
--

DROP TABLE IF EXISTS `Empleado`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `Empleado` (
  `id_empleado` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(80) NOT NULL,
  `ap_paterno` varchar(15) NOT NULL,
  `ap_materno` varchar(15) DEFAULT NULL,
  `nacimiento` date DEFAULT NULL,
  `fono` char(9) DEFAULT NULL,
  `mail` varchar(50) DEFAULT NULL,
  `id_sucursal` int(11) NOT NULL,
  `cotizacion` tinyint(1) NOT NULL,
  `rut` varchar(10) DEFAULT NULL,
  `apodo` varchar(15) DEFAULT NULL,
  `id_direccion` int(11) DEFAULT NULL,
  PRIMARY KEY (`id_empleado`),
  KEY `Empleado_Sucursal_FK` (`id_sucursal`),
  KEY `Empleado_Direccion_FK` (`id_direccion`),
  CONSTRAINT `Empleado_Direccion_FK` FOREIGN KEY (`id_direccion`) REFERENCES `Direccion` (`id_direccion`),
  CONSTRAINT `Empleado_Sucursal_FK` FOREIGN KEY (`id_sucursal`) REFERENCES `Sucursal` (`id_sucursal`)
) ENGINE=InnoDB AUTO_INCREMENT=29 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Empleado`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `Empleado` WRITE;
/*!40000 ALTER TABLE `Empleado` DISABLE KEYS */;
INSERT INTO `Empleado` VALUES
(1,'Pablo','Gutiérrez','Urquhart','2001-07-03','933516105',NULL,2,1,NULL,NULL,NULL),
(2,'Carlos Alexander','Toro','Fernandez','2001-09-18',NULL,NULL,3,1,NULL,'Carlos',NULL),
(3,'Fernando','Pacheco',NULL,NULL,NULL,NULL,3,0,NULL,NULL,NULL),
(4,'Jhon','Doe',NULL,NULL,'912345678','jhon.doe@example.com',1,0,NULL,'Mol',17),
(5,'Francisco','Gutiérrez','Urquhart','2005-02-02',NULL,NULL,2,1,NULL,NULL,NULL),
(6,'Luckas','Reyes',NULL,NULL,NULL,NULL,1,1,NULL,NULL,NULL),
(9,'Diego','Soto','Rojas','1998-05-12','912345678','diego@mail.com',2,1,'12123378-9',NULL,NULL),
(10,'Jordy','Wild','Tercero',NULL,NULL,NULL,4,0,NULL,NULL,NULL),
(11,'Peter','Parker',NULL,NULL,NULL,NULL,1,0,NULL,'Spidy',NULL),
(12,'Briyexi','Rodriguez',NULL,NULL,NULL,NULL,2,0,NULL,'Briyi',NULL),
(13,'Angely Carolina','Garcia','Castellanos',NULL,NULL,NULL,1,1,NULL,'Angely',NULL),
(14,'Yasnelys del Carmen','Mota','Buriel',NULL,NULL,NULL,1,1,NULL,'Yasne',NULL),
(15,'Dailet Paola','Gutiérrez','Vargas',NULL,NULL,NULL,1,1,NULL,'Dailet',NULL),
(16,'Loudia','Bell','Bell',NULL,NULL,NULL,1,1,NULL,'Natasha',NULL),
(17,'Richard Alexander','Cerquera','Mejia',NULL,NULL,NULL,1,0,NULL,'Ale',NULL),
(18,'Jose','Daniel',NULL,NULL,NULL,NULL,1,0,NULL,NULL,NULL),
(19,'Anggi Karina','Garcia','Castellanos',NULL,NULL,NULL,2,1,NULL,'Anggi',NULL),
(20,'Ursula Belen','Arayana','Rojas',NULL,NULL,NULL,2,1,NULL,'Ursula',NULL),
(21,'Briyexi Onorith','Seijas','Rodriguez',NULL,NULL,NULL,2,1,NULL,'Briyexi',NULL),
(22,'Adan Jose','Perdomo','Mendoza',NULL,NULL,NULL,2,1,NULL,'Adan',NULL),
(23,'Jose Miguel','Agreda','Linares',NULL,NULL,NULL,2,1,NULL,'Jose',NULL),
(24,'Jonathan','Sosa',NULL,NULL,NULL,NULL,2,0,NULL,'Jonathan',NULL),
(25,'Edianny del Carmen','Caridad','Herrera',NULL,NULL,NULL,2,0,NULL,'Edi',NULL),
(26,'Yessica','Seijas',NULL,NULL,NULL,NULL,3,0,NULL,NULL,NULL),
(27,'Carlos Alberto','Arango','Chacon',NULL,NULL,NULL,3,0,NULL,'Parse',NULL),
(28,'Marialberth Angelica','Colmenares','Gonzalez',NULL,NULL,NULL,3,1,NULL,'Marialberth',NULL);
/*!40000 ALTER TABLE `Empleado` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `EntregaUniforme`
--

DROP TABLE IF EXISTS `EntregaUniforme`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `EntregaUniforme` (
  `id_uniforme` int(11) NOT NULL,
  `id_empleado` int(11) NOT NULL,
  `fecha_entrega` date NOT NULL,
  `cant` tinyint(4) NOT NULL,
  PRIMARY KEY (`id_uniforme`,`id_empleado`,`fecha_entrega`),
  KEY `EntregaUniforme_Empleado_FK` (`id_empleado`),
  CONSTRAINT `EntregaUniforme_Empleado_FK` FOREIGN KEY (`id_empleado`) REFERENCES `Empleado` (`id_empleado`),
  CONSTRAINT `EntregaUniforme_Uniforme_FK` FOREIGN KEY (`id_uniforme`) REFERENCES `Uniforme` (`id_uniforme`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `EntregaUniforme`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `EntregaUniforme` WRITE;
/*!40000 ALTER TABLE `EntregaUniforme` DISABLE KEYS */;
/*!40000 ALTER TABLE `EntregaUniforme` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `EstadoCuenta`
--

DROP TABLE IF EXISTS `EstadoCuenta`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `EstadoCuenta` (
  `id_estado` tinyint(4) NOT NULL AUTO_INCREMENT,
  `estado` varchar(15) NOT NULL,
  PRIMARY KEY (`id_estado`),
  UNIQUE KEY `EstadoCuenta_UNIQUE` (`estado`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `EstadoCuenta`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `EstadoCuenta` WRITE;
/*!40000 ALTER TABLE `EstadoCuenta` DISABLE KEYS */;
INSERT INTO `EstadoCuenta` VALUES
(1,'ACTIVO'),
(3,'BLOQUEADO'),
(2,'INACTIVO');
/*!40000 ALTER TABLE `EstadoCuenta` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `Funcion`
--

DROP TABLE IF EXISTS `Funcion`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `Funcion` (
  `id_funcion` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(30) NOT NULL,
  `id_color` int(2) NOT NULL,
  `id_local` int(11) NOT NULL,
  PRIMARY KEY (`id_funcion`),
  UNIQUE KEY `Funcion_UNIQUE` (`nombre`),
  KEY `Funcion_Color_FK` (`id_color`),
  KEY `Funcion_Local_FK` (`id_local`),
  CONSTRAINT `Funcion_Color_FK` FOREIGN KEY (`id_color`) REFERENCES `Color` (`id_color`),
  CONSTRAINT `Funcion_Local_FK` FOREIGN KEY (`id_local`) REFERENCES `Local` (`id_local`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Funcion`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `Funcion` WRITE;
/*!40000 ALTER TABLE `Funcion` DISABLE KEYS */;
INSERT INTO `Funcion` VALUES
(1,'Planchero',1,1),
(2,'Cajero',2,1),
(3,'Ayudante',3,1);
/*!40000 ALTER TABLE `Funcion` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `HistorialDisponibilidad`
--

DROP TABLE IF EXISTS `HistorialDisponibilidad`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `HistorialDisponibilidad` (
  `id_empleado` int(11) NOT NULL,
  `id_tipo_disponibilidad` int(11) NOT NULL,
  `registro` date NOT NULL,
  `fecha_inicio` date DEFAULT NULL,
  `fecha_termino` date DEFAULT NULL,
  PRIMARY KEY (`id_empleado`,`id_tipo_disponibilidad`,`registro`),
  KEY `HistorialDisponibilidad_TipoDisponibilidad_FK` (`id_tipo_disponibilidad`),
  CONSTRAINT `HistorialDisponibilidad_Empleado_FK` FOREIGN KEY (`id_empleado`) REFERENCES `Empleado` (`id_empleado`),
  CONSTRAINT `HistorialDisponibilidad_TipoDisponibilidad_FK` FOREIGN KEY (`id_tipo_disponibilidad`) REFERENCES `TipoDisponibilidad` (`id_tipo_disponibilidad`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `HistorialDisponibilidad`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `HistorialDisponibilidad` WRITE;
/*!40000 ALTER TABLE `HistorialDisponibilidad` DISABLE KEYS */;
INSERT INTO `HistorialDisponibilidad` VALUES
(1,1,'2026-01-20',NULL,NULL),
(1,1,'2026-01-22',NULL,NULL),
(1,1,'2026-04-27',NULL,NULL),
(1,2,'2026-01-21','2026-01-20','2026-01-21'),
(1,2,'2026-04-25','2026-04-25','2026-04-26'),
(2,1,'2025-07-25',NULL,NULL),
(3,1,'2025-07-25',NULL,NULL),
(4,1,'2025-07-22',NULL,NULL),
(4,1,'2026-04-17',NULL,NULL),
(4,1,'2026-05-05',NULL,NULL),
(4,1,'2026-05-07',NULL,NULL),
(4,1,'2026-05-12',NULL,NULL),
(4,2,'2025-07-26','2025-07-26','2026-04-16'),
(9,1,'2026-01-30',NULL,NULL),
(9,4,'2026-05-12',NULL,NULL),
(11,1,'2026-01-30',NULL,NULL),
(11,1,'2026-04-19',NULL,NULL),
(11,1,'2026-05-05',NULL,NULL),
(11,1,'2026-05-07',NULL,NULL),
(11,1,'2026-05-13',NULL,NULL),
(11,2,'2026-04-17','2026-04-17','2026-04-18'),
(11,4,'2026-05-12',NULL,NULL),
(13,1,'2026-04-28',NULL,NULL),
(14,1,'2026-04-28',NULL,NULL),
(15,1,'2026-04-28',NULL,NULL),
(16,1,'2026-04-28',NULL,NULL),
(17,1,'2026-04-28',NULL,NULL),
(18,1,'2026-04-28',NULL,NULL),
(19,1,'2026-04-28',NULL,NULL),
(20,1,'2026-04-28',NULL,NULL),
(21,1,'2026-04-28',NULL,NULL),
(22,1,'2026-04-28',NULL,NULL),
(23,1,'2026-04-28',NULL,NULL),
(24,1,'2026-04-28',NULL,NULL),
(25,1,'2026-04-28',NULL,NULL),
(26,1,'2026-04-28',NULL,NULL),
(27,1,'2026-04-28',NULL,NULL),
(28,1,'2026-04-28',NULL,NULL);
/*!40000 ALTER TABLE `HistorialDisponibilidad` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `Horario`
--

DROP TABLE IF EXISTS `Horario`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `Horario` (
  `id_empleado` int(11) NOT NULL,
  `id_sucursal` int(11) NOT NULL,
  `fecha` date NOT NULL,
  `n_personal` tinyint(3) unsigned NOT NULL,
  `hora_entrada` time NOT NULL,
  `hora_salida` time NOT NULL,
  `total_hora` time NOT NULL,
  `id_tipo_turno` int(11) NOT NULL,
  `id_funcion` int(11) NOT NULL,
  PRIMARY KEY (`id_empleado`,`id_sucursal`,`fecha`),
  KEY `Horario_Dia_FK` (`fecha`),
  KEY `Horario_Sucursal_FK` (`id_sucursal`),
  KEY `Horario_TipoTurno_FK` (`id_tipo_turno`),
  KEY `Horario_Funcion_FK` (`id_funcion`),
  CONSTRAINT `Horario_Empleado_FK` FOREIGN KEY (`id_empleado`) REFERENCES `Empleado` (`id_empleado`),
  CONSTRAINT `Horario_Funcion_FK` FOREIGN KEY (`id_funcion`) REFERENCES `Funcion` (`id_funcion`),
  CONSTRAINT `Horario_Sucursal_FK` FOREIGN KEY (`id_sucursal`) REFERENCES `Sucursal` (`id_sucursal`),
  CONSTRAINT `Horario_TipoTurno_FK` FOREIGN KEY (`id_tipo_turno`) REFERENCES `TipoTurno` (`id_tipo_turno`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Horario`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `Horario` WRITE;
/*!40000 ALTER TABLE `Horario` DISABLE KEYS */;
INSERT INTO `Horario` VALUES
(1,1,'2026-03-30',1,'18:00:00','01:30:00','07:30:00',2,1),
(1,1,'2026-03-31',1,'11:00:00','18:00:00','07:00:00',1,1),
(1,1,'2026-04-01',1,'11:00:00','18:00:00','07:00:00',1,1),
(1,1,'2026-04-02',1,'11:00:00','18:00:00','07:00:00',1,1),
(1,1,'2026-04-03',1,'11:00:00','18:00:00','07:00:00',1,1),
(1,1,'2026-04-04',1,'11:00:00','18:00:00','07:00:00',1,1),
(1,2,'2026-03-30',1,'11:00:00','18:00:00','07:00:00',1,1),
(2,1,'2026-03-30',2,'11:00:00','18:00:00','07:00:00',1,2),
(2,1,'2026-04-27',2,'11:00:00','18:00:00','07:00:00',1,2),
(2,3,'2026-04-01',1,'11:00:00','18:30:00','07:30:00',1,2),
(3,3,'2026-04-01',3,'11:00:00','18:30:00','07:30:00',1,3),
(4,1,'2026-03-30',2,'11:00:00','18:30:00','07:30:00',1,1),
(4,1,'2026-03-31',2,'11:00:00','18:00:00','07:00:00',1,2),
(4,2,'2026-04-01',1,'11:00:00','18:00:00','07:00:00',1,1),
(9,1,'2026-03-31',1,'18:00:00','01:30:00','07:30:00',2,1),
(9,1,'2026-04-27',1,'11:00:00','18:30:00','07:30:00',1,1),
(13,1,'2026-04-28',1,'11:00:00','18:00:00','07:00:00',1,2),
(13,1,'2026-05-26',1,'10:00:00','17:30:00','07:30:00',1,2),
(13,1,'2026-05-27',2,'11:00:00','18:00:00','07:00:00',1,2),
(15,1,'2026-05-26',3,'10:00:00','17:30:00','07:30:00',1,3),
(15,1,'2026-05-27',3,'11:00:00','18:00:00','07:00:00',1,3),
(17,1,'2026-05-27',1,'18:00:00','01:30:00','07:30:00',2,1),
(18,1,'2026-05-26',2,'10:00:00','17:30:00','07:30:00',1,1),
(18,1,'2026-05-27',1,'11:00:00','18:00:00','07:00:00',1,1),
(18,2,'2026-05-27',1,'18:00:00','01:30:00','07:30:00',2,1),
(22,1,'2026-04-28',2,'11:00:00','18:00:00','07:00:00',1,1),
(26,3,'2026-04-01',1,'18:30:00','01:30:00','07:00:00',2,2),
(27,3,'2026-04-01',2,'11:00:00','01:30:00','14:30:00',1,1),
(28,3,'2026-04-01',2,'18:00:00','01:30:00','07:30:00',2,3);
/*!40000 ALTER TABLE `Horario` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `HorasLibro`
--

DROP TABLE IF EXISTS `HorasLibro`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `HorasLibro` (
  `id_empleado` int(11) NOT NULL,
  `fecha` date NOT NULL,
  `hora_entrada` time NOT NULL,
  `hora_salida` time NOT NULL,
  `total_hora` time NOT NULL,
  PRIMARY KEY (`id_empleado`,`fecha`),
  CONSTRAINT `HorasLibro_Empleado_FK` FOREIGN KEY (`id_empleado`) REFERENCES `Empleado` (`id_empleado`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `HorasLibro`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `HorasLibro` WRITE;
/*!40000 ALTER TABLE `HorasLibro` DISABLE KEYS */;
INSERT INTO `HorasLibro` VALUES
(1,'2026-04-27','11:00:00','18:00:00','07:00:00'),
(1,'2026-04-28','11:00:00','18:00:00','07:00:00'),
(1,'2026-04-29','11:00:00','18:00:00','07:00:00'),
(1,'2026-04-30','11:00:00','18:00:00','07:00:00'),
(1,'2026-05-01','11:00:00','18:00:00','07:00:00'),
(1,'2026-05-02','11:00:00','17:00:00','06:00:00'),
(1,'2026-05-04','11:00:00','18:00:00','07:00:00'),
(1,'2026-05-05','11:00:00','18:00:00','07:00:00'),
(1,'2026-05-06','11:00:00','18:00:00','07:00:00'),
(1,'2026-05-07','11:00:00','18:00:00','07:00:00'),
(1,'2026-05-08','11:00:00','18:00:00','07:00:00'),
(1,'2026-05-09','11:00:00','17:00:00','06:00:00'),
(1,'2026-05-11','11:00:00','18:00:00','07:00:00'),
(1,'2026-05-12','11:00:00','18:00:00','07:00:00'),
(1,'2026-05-13','11:00:00','18:00:00','07:00:00'),
(1,'2026-05-14','11:00:00','18:00:00','07:00:00'),
(1,'2026-05-15','11:00:00','18:00:00','07:00:00'),
(1,'2026-05-16','11:00:00','18:00:00','07:00:00'),
(11,'2026-03-30','11:00:00','18:00:00','07:00:00'),
(11,'2026-03-31','11:00:00','18:00:00','07:00:00'),
(11,'2026-04-01','11:00:00','18:00:00','07:00:00'),
(11,'2026-04-02','11:00:00','18:00:00','07:00:00'),
(11,'2026-04-03','11:00:00','02:30:00','15:30:00'),
(11,'2026-04-06','11:00:00','18:00:00','07:00:00'),
(11,'2026-04-07','11:00:00','18:00:00','07:00:00'),
(11,'2026-04-08','11:00:00','18:00:00','07:00:00'),
(11,'2026-04-09','11:00:00','18:00:00','07:00:00'),
(11,'2026-04-10','11:00:00','18:00:00','07:00:00'),
(11,'2026-04-11','11:00:00','17:00:00','06:00:00'),
(16,'2026-05-25','11:00:00','18:00:00','07:00:00'),
(16,'2026-05-26','11:00:00','18:00:00','07:00:00'),
(16,'2026-05-27','11:00:00','18:00:00','07:00:00');
/*!40000 ALTER TABLE `HorasLibro` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `Local`
--

DROP TABLE IF EXISTS `Local`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `Local` (
  `id_local` int(11) NOT NULL AUTO_INCREMENT,
  `rut` varchar(15) NOT NULL,
  `nombre_local` varchar(30) NOT NULL,
  `mail` varchar(100) DEFAULT NULL,
  `suspendido` tinyint(1) NOT NULL,
  PRIMARY KEY (`id_local`),
  UNIQUE KEY `Local_UNIQUE` (`rut`),
  UNIQUE KEY `Local_UNIQUE_1` (`nombre_local`),
  UNIQUE KEY `Local_UNIQUE_2` (`mail`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Local`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `Local` WRITE;
/*!40000 ALTER TABLE `Local` DISABLE KEYS */;
INSERT INTO `Local` VALUES
(1,'76.991.998-8','Relativo Burger',NULL,0),
(2,'16.875.883-9','Noblots',NULL,1);
/*!40000 ALTER TABLE `Local` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `NombreHuellero`
--

DROP TABLE IF EXISTS `NombreHuellero`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `NombreHuellero` (
  `id_empleado` int(11) NOT NULL,
  `id_sucursal` int(11) NOT NULL,
  `nombre_empleado` varchar(20) NOT NULL,
  `num` int(3) DEFAULT NULL,
  `id_nombre_huellero` int(11) NOT NULL AUTO_INCREMENT,
  PRIMARY KEY (`id_nombre_huellero`),
  KEY `NombreHuellero_Empleado_FK` (`id_empleado`),
  KEY `NombreHuellero_Sucursal_FK` (`id_sucursal`),
  CONSTRAINT `NombreHuellero_Empleado_FK` FOREIGN KEY (`id_empleado`) REFERENCES `Empleado` (`id_empleado`),
  CONSTRAINT `NombreHuellero_Sucursal_FK` FOREIGN KEY (`id_sucursal`) REFERENCES `Sucursal` (`id_sucursal`)
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `NombreHuellero`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `NombreHuellero` WRITE;
/*!40000 ALTER TABLE `NombreHuellero` DISABLE KEYS */;
INSERT INTO `NombreHuellero` VALUES
(1,2,'PABLO',1,1),
(4,1,'JHON',1,2),
(2,3,'CarlosT',14,8),
(3,3,'Fernando Pacheco',7,9),
(26,3,'yessica',16,10),
(27,3,'carlos chacon',12,11),
(28,3,'Marialberth Gonzalez',6,12),
(1,3,'Pablo Gutierrez',1,13);
/*!40000 ALTER TABLE `NombreHuellero` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `RegistroHuellero`
--

DROP TABLE IF EXISTS `RegistroHuellero`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `RegistroHuellero` (
  `fecha` date NOT NULL,
  `id_registro` int(11) NOT NULL,
  `hora` time NOT NULL,
  `retraso` time NOT NULL,
  `id_nombre_huellero` int(11) NOT NULL,
  `tipo` enum('ENTRADA','SALIDA','SIN_HORARIO') NOT NULL DEFAULT 'SIN_HORARIO',
  PRIMARY KEY (`fecha`,`id_registro`,`id_nombre_huellero`),
  KEY `RegistroHuellero_NombreHuellero_FK` (`id_nombre_huellero`),
  CONSTRAINT `RegistroHuellero_NombreHuellero_FK` FOREIGN KEY (`id_nombre_huellero`) REFERENCES `NombreHuellero` (`id_nombre_huellero`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `RegistroHuellero`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `RegistroHuellero` WRITE;
/*!40000 ALTER TABLE `RegistroHuellero` DISABLE KEYS */;
INSERT INTO `RegistroHuellero` VALUES
('2026-04-01',1,'11:00:00','00:00:00',8,'ENTRADA'),
('2026-04-01',1,'00:54:00','00:00:00',9,'SIN_HORARIO'),
('2026-04-01',1,'00:31:00','00:00:00',10,'SIN_HORARIO'),
('2026-04-01',1,'10:57:00','00:00:00',11,'ENTRADA'),
('2026-04-01',1,'00:54:00','00:00:00',12,'SIN_HORARIO'),
('2026-04-01',2,'18:39:00','00:00:00',8,'SALIDA'),
('2026-04-01',2,'10:57:00','00:00:00',9,'ENTRADA'),
('2026-04-01',2,'18:26:00','00:00:00',10,'ENTRADA'),
('2026-04-01',2,'17:56:00','00:00:00',12,'ENTRADA'),
('2026-04-01',3,'18:43:00','00:00:00',9,'SALIDA'),
('2026-04-02',1,'10:57:00','00:00:00',8,'SIN_HORARIO'),
('2026-04-02',1,'10:47:00','00:00:00',9,'SIN_HORARIO'),
('2026-04-02',1,'00:36:00','00:54:00',10,'SALIDA'),
('2026-04-02',1,'00:48:00','00:42:00',11,'SALIDA'),
('2026-04-02',1,'00:47:00','00:43:00',12,'SALIDA'),
('2026-04-02',2,'18:53:00','00:00:00',8,'SIN_HORARIO'),
('2026-04-02',2,'18:03:00','00:00:00',10,'SIN_HORARIO'),
('2026-04-02',2,'11:01:00','00:00:00',11,'SIN_HORARIO'),
('2026-04-02',3,'18:48:00','00:00:00',11,'SIN_HORARIO'),
('2026-04-03',1,'10:53:00','00:00:00',8,'SIN_HORARIO'),
('2026-04-03',1,'01:30:00','00:00:00',9,'SIN_HORARIO'),
('2026-04-03',1,'01:29:00','00:00:00',10,'SIN_HORARIO'),
('2026-04-03',1,'11:00:00','00:00:00',11,'SIN_HORARIO'),
('2026-04-03',1,'10:54:00','00:00:00',12,'SIN_HORARIO'),
('2026-04-03',2,'18:45:00','00:00:00',8,'SIN_HORARIO'),
('2026-04-03',2,'18:18:00','00:00:00',10,'SIN_HORARIO'),
('2026-04-03',2,'18:30:00','00:00:00',12,'SIN_HORARIO'),
('2026-04-04',1,'11:00:00','00:00:00',8,'SIN_HORARIO'),
('2026-04-04',1,'10:51:00','00:00:00',9,'SIN_HORARIO'),
('2026-04-04',1,'01:42:00','00:00:00',10,'SIN_HORARIO'),
('2026-04-04',1,'01:42:00','00:00:00',11,'SIN_HORARIO'),
('2026-04-04',1,'10:52:00','00:00:00',12,'SIN_HORARIO'),
('2026-04-04',2,'18:19:00','00:00:00',8,'SIN_HORARIO'),
('2026-04-05',1,'02:37:00','00:00:00',9,'SIN_HORARIO'),
('2026-04-05',1,'12:10:00','00:00:00',10,'SIN_HORARIO'),
('2026-04-05',1,'12:10:00','00:00:00',11,'SIN_HORARIO'),
('2026-04-05',1,'02:37:00','00:00:00',12,'SIN_HORARIO'),
('2026-04-05',2,'19:37:00','00:00:00',10,'SIN_HORARIO'),
('2026-04-05',2,'12:43:00','00:00:00',12,'SIN_HORARIO'),
('2026-04-06',1,'12:07:00','00:00:00',8,'SIN_HORARIO'),
('2026-04-06',1,'11:58:00','00:00:00',9,'SIN_HORARIO'),
('2026-04-06',1,'19:08:00','00:00:00',10,'SIN_HORARIO'),
('2026-04-06',1,'01:48:00','00:00:00',11,'SIN_HORARIO'),
('2026-04-06',1,'01:40:00','00:00:00',12,'SIN_HORARIO'),
('2026-04-06',2,'18:40:00','00:00:00',8,'SIN_HORARIO'),
('2026-04-06',2,'18:36:00','00:00:00',9,'SIN_HORARIO'),
('2026-04-06',2,'18:57:00','00:00:00',11,'SIN_HORARIO'),
('2026-04-06',2,'18:46:00','00:00:00',12,'SIN_HORARIO'),
('2026-04-07',1,'10:27:00','00:00:00',8,'SIN_HORARIO'),
('2026-04-07',1,'10:43:00','00:00:00',9,'SIN_HORARIO'),
('2026-04-07',1,'00:43:00','00:00:00',10,'SIN_HORARIO'),
('2026-04-07',1,'00:50:00','00:00:00',11,'SIN_HORARIO'),
('2026-04-07',1,'00:49:00','00:00:00',12,'SIN_HORARIO'),
('2026-04-07',2,'17:58:00','00:00:00',8,'SIN_HORARIO'),
('2026-04-07',2,'17:28:00','00:00:00',10,'SIN_HORARIO'),
('2026-04-07',2,'17:03:00','00:00:00',12,'SIN_HORARIO'),
('2026-04-08',1,'11:06:00','00:00:00',8,'SIN_HORARIO'),
('2026-04-08',1,'00:41:00','00:00:00',9,'SIN_HORARIO'),
('2026-04-08',1,'00:42:00','00:00:00',10,'SIN_HORARIO'),
('2026-04-08',1,'17:47:00','00:00:00',11,'SIN_HORARIO'),
('2026-04-08',1,'00:41:00','00:00:00',12,'SIN_HORARIO'),
('2026-04-08',2,'10:58:00','00:00:00',9,'SIN_HORARIO'),
('2026-04-08',2,'18:07:00','00:00:00',10,'SIN_HORARIO'),
('2026-04-08',2,'17:50:00','00:00:00',12,'SIN_HORARIO'),
('2026-04-08',3,'18:50:00','00:00:00',9,'SIN_HORARIO'),
('2026-04-09',1,'11:24:00','00:00:00',8,'SIN_HORARIO'),
('2026-04-09',1,'11:24:00','00:00:00',9,'SIN_HORARIO'),
('2026-04-09',1,'00:47:00','00:00:00',10,'SIN_HORARIO'),
('2026-04-09',1,'00:48:00','00:00:00',11,'SIN_HORARIO'),
('2026-04-09',1,'00:46:00','00:00:00',12,'SIN_HORARIO'),
('2026-04-09',2,'18:32:00','00:00:00',8,'SIN_HORARIO'),
('2026-04-09',2,'18:40:00','00:00:00',9,'SIN_HORARIO'),
('2026-04-09',2,'17:59:00','00:00:00',10,'SIN_HORARIO'),
('2026-04-09',2,'17:58:00','00:00:00',11,'SIN_HORARIO'),
('2026-04-09',2,'17:48:00','00:00:00',12,'SIN_HORARIO'),
('2026-04-10',1,'10:53:00','00:00:00',8,'SIN_HORARIO'),
('2026-04-10',1,'10:54:00','00:00:00',9,'SIN_HORARIO'),
('2026-04-10',1,'01:32:00','00:00:00',10,'SIN_HORARIO'),
('2026-04-10',1,'02:10:00','00:00:00',11,'SIN_HORARIO'),
('2026-04-10',1,'02:07:00','00:00:00',12,'SIN_HORARIO'),
('2026-04-10',2,'18:32:00','00:00:00',8,'SIN_HORARIO'),
('2026-04-10',2,'18:40:00','00:00:00',9,'SIN_HORARIO'),
('2026-04-10',2,'18:14:00','00:00:00',10,'SIN_HORARIO'),
('2026-04-10',2,'18:00:00','00:00:00',11,'SIN_HORARIO'),
('2026-04-10',2,'11:37:00','00:00:00',12,'SIN_HORARIO'),
('2026-04-10',3,'18:36:00','00:00:00',8,'SIN_HORARIO'),
('2026-04-10',3,'18:24:00','00:00:00',12,'SIN_HORARIO'),
('2026-04-11',1,'10:59:00','00:00:00',8,'SIN_HORARIO'),
('2026-04-11',1,'10:51:00','00:00:00',9,'SIN_HORARIO'),
('2026-04-11',1,'01:43:00','00:00:00',10,'SIN_HORARIO'),
('2026-04-11',1,'01:43:00','00:00:00',11,'SIN_HORARIO'),
('2026-04-11',2,'18:33:00','00:00:00',8,'SIN_HORARIO'),
('2026-04-11',2,'18:09:00','00:00:00',9,'SIN_HORARIO'),
('2026-04-11',2,'17:55:00','00:00:00',11,'SIN_HORARIO'),
('2026-04-12',1,'01:59:00','00:00:00',11,'SIN_HORARIO'),
('2026-04-12',1,'17:42:00','00:00:00',12,'SIN_HORARIO'),
('2026-04-12',2,'11:18:00','00:00:00',11,'SIN_HORARIO'),
('2026-04-13',1,'11:00:00','00:00:00',8,'SIN_HORARIO'),
('2026-04-13',1,'17:47:00','00:00:00',9,'SIN_HORARIO'),
('2026-04-13',1,'00:47:00','00:00:00',10,'SIN_HORARIO'),
('2026-04-13',1,'00:58:00','00:00:00',11,'SIN_HORARIO'),
('2026-04-13',1,'00:57:00','00:00:00',12,'SIN_HORARIO'),
('2026-04-13',2,'18:38:00','00:00:00',8,'SIN_HORARIO'),
('2026-04-13',2,'18:30:00','00:00:00',10,'SIN_HORARIO'),
('2026-04-13',2,'11:00:00','00:00:00',11,'SIN_HORARIO'),
('2026-04-13',2,'17:40:00','00:00:00',12,'SIN_HORARIO'),
('2026-04-13',3,'18:45:00','00:00:00',11,'SIN_HORARIO'),
('2026-04-14',1,'10:31:00','00:00:00',8,'SIN_HORARIO'),
('2026-04-14',1,'00:46:00','00:00:00',9,'SIN_HORARIO'),
('2026-04-14',1,'00:28:00','00:00:00',10,'SIN_HORARIO'),
('2026-04-14',1,'10:53:00','00:00:00',11,'SIN_HORARIO'),
('2026-04-14',1,'00:46:00','00:00:00',12,'SIN_HORARIO'),
('2026-04-14',2,'17:43:00','00:00:00',8,'SIN_HORARIO'),
('2026-04-14',2,'17:22:00','00:00:00',9,'SIN_HORARIO'),
('2026-04-14',2,'17:33:00','00:00:00',10,'SIN_HORARIO'),
('2026-04-14',2,'18:00:00','00:00:00',11,'SIN_HORARIO'),
('2026-04-15',1,'10:51:00','00:00:00',8,'SIN_HORARIO'),
('2026-04-15',1,'00:46:00','00:00:00',9,'SIN_HORARIO'),
('2026-04-15',1,'00:45:00','00:00:00',10,'SIN_HORARIO'),
('2026-04-15',1,'11:06:00','00:00:00',11,'SIN_HORARIO'),
('2026-04-15',1,'00:45:00','00:00:00',12,'SIN_HORARIO');
/*!40000 ALTER TABLE `RegistroHuellero` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `ReglaTurno`
--

DROP TABLE IF EXISTS `ReglaTurno`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `ReglaTurno` (
  `id_regla` int(11) NOT NULL AUTO_INCREMENT,
  `id_tipo_turno` int(11) NOT NULL,
  `dia_semana` tinyint(4) NOT NULL,
  `hora_entrada` time NOT NULL,
  `hora_salida` time NOT NULL,
  `nombre` varchar(20) DEFAULT NULL,
  `id_sucursal` int(11) NOT NULL,
  PRIMARY KEY (`id_regla`),
  KEY `ReglaTurno_TipoTurno_FK` (`id_tipo_turno`),
  KEY `ReglaTurno_Sucursal_FK` (`id_sucursal`),
  CONSTRAINT `ReglaTurno_Sucursal_FK` FOREIGN KEY (`id_sucursal`) REFERENCES `Sucursal` (`id_sucursal`),
  CONSTRAINT `ReglaTurno_TipoTurno_FK` FOREIGN KEY (`id_tipo_turno`) REFERENCES `TipoTurno` (`id_tipo_turno`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ReglaTurno`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `ReglaTurno` WRITE;
/*!40000 ALTER TABLE `ReglaTurno` DISABLE KEYS */;
INSERT INTO `ReglaTurno` VALUES
(1,1,1,'11:00:00','18:00:00','Turno Mañana',1),
(2,1,2,'10:00:00','17:30:00','Limpieza',1),
(3,1,3,'11:00:00','18:00:00','Turno Mañana',1),
(4,1,1,'11:00:00','18:00:00','Lunes',3),
(5,1,4,'11:00:00','18:00:00','Turno Mañana',1),
(6,1,5,'11:00:00','18:30:00','Turno Mañana',1),
(7,1,6,'11:00:00','18:00:00','Turno Mañana',1);
/*!40000 ALTER TABLE `ReglaTurno` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `Sucursal`
--

DROP TABLE IF EXISTS `Sucursal`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `Sucursal` (
  `id_sucursal` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(15) NOT NULL,
  `id_direccion` int(11) NOT NULL,
  `id_color` int(2) NOT NULL,
  `id_local` int(11) NOT NULL,
  PRIMARY KEY (`id_sucursal`),
  UNIQUE KEY `Sucursal_UNIQUE` (`nombre`),
  UNIQUE KEY `Sucursal_UNIQUE_1` (`id_direccion`),
  KEY `Sucursal_Color_FK` (`id_color`),
  KEY `Sucursal_Local_FK` (`id_local`),
  CONSTRAINT `Sucursal_Color_FK` FOREIGN KEY (`id_color`) REFERENCES `Color` (`id_color`),
  CONSTRAINT `Sucursal_Direccion_FK` FOREIGN KEY (`id_direccion`) REFERENCES `Direccion` (`id_direccion`),
  CONSTRAINT `Sucursal_Local_FK` FOREIGN KEY (`id_local`) REFERENCES `Local` (`id_local`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Sucursal`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `Sucursal` WRITE;
/*!40000 ALTER TABLE `Sucursal` DISABLE KEYS */;
INSERT INTO `Sucursal` VALUES
(1,'Centro',1,8,1),
(2,'Providencia',2,1,1),
(3,'La Reina',3,3,1),
(4,'San Miguel',4,4,1);
/*!40000 ALTER TABLE `Sucursal` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `TipoCuenta`
--

DROP TABLE IF EXISTS `TipoCuenta`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `TipoCuenta` (
  `id_tipo_cuenta` tinyint(4) NOT NULL AUTO_INCREMENT,
  `tipo_cuenta` varchar(15) NOT NULL,
  `precio` decimal(10,2) NOT NULL,
  PRIMARY KEY (`id_tipo_cuenta`),
  UNIQUE KEY `TipoCuenta_UNIQUE` (`tipo_cuenta`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `TipoCuenta`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `TipoCuenta` WRITE;
/*!40000 ALTER TABLE `TipoCuenta` DISABLE KEYS */;
INSERT INTO `TipoCuenta` VALUES
(1,'admin',12990.00),
(2,'supervisor',7990.00);
/*!40000 ALTER TABLE `TipoCuenta` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `TipoDisponibilidad`
--

DROP TABLE IF EXISTS `TipoDisponibilidad`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `TipoDisponibilidad` (
  `id_tipo_disponibilidad` int(11) NOT NULL AUTO_INCREMENT,
  `tipo_disponibilidad` varchar(30) NOT NULL,
  PRIMARY KEY (`id_tipo_disponibilidad`),
  UNIQUE KEY `TipoDisponibilidad_UNIQUE` (`tipo_disponibilidad`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `TipoDisponibilidad`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `TipoDisponibilidad` WRITE;
/*!40000 ALTER TABLE `TipoDisponibilidad` DISABLE KEYS */;
INSERT INTO `TipoDisponibilidad` VALUES
(1,'DISPONIBLE'),
(2,'LICENCIA'),
(4,'NO DISPONIBLE'),
(3,'VACACIONES');
/*!40000 ALTER TABLE `TipoDisponibilidad` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `TipoJornada`
--

DROP TABLE IF EXISTS `TipoJornada`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `TipoJornada` (
  `id_jornada` int(11) NOT NULL AUTO_INCREMENT,
  `jornada` varchar(25) NOT NULL,
  `cant_horas` time DEFAULT NULL,
  `fecha_aplicarse` date DEFAULT NULL,
  `fecha_termino` date DEFAULT NULL,
  PRIMARY KEY (`id_jornada`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `TipoJornada`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `TipoJornada` WRITE;
/*!40000 ALTER TABLE `TipoJornada` DISABLE KEYS */;
INSERT INTO `TipoJornada` VALUES
(1,'full time','44:00:00','2024-04-26','2026-04-26'),
(2,'part time','30:00:00',NULL,NULL),
(3,'por hora',NULL,NULL,NULL),
(4,'full time','42:00:00','2026-04-26','2028-04-26'),
(5,'full time','40:00:00','2028-04-26',NULL);
/*!40000 ALTER TABLE `TipoJornada` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `TipoPago`
--

DROP TABLE IF EXISTS `TipoPago`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `TipoPago` (
  `id_tipo_pago` tinyint(4) NOT NULL AUTO_INCREMENT,
  `tipo_pago` varchar(30) NOT NULL,
  PRIMARY KEY (`id_tipo_pago`),
  UNIQUE KEY `TipoPago_UNIQUE` (`tipo_pago`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `TipoPago`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `TipoPago` WRITE;
/*!40000 ALTER TABLE `TipoPago` DISABLE KEYS */;
/*!40000 ALTER TABLE `TipoPago` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `TipoTurno`
--

DROP TABLE IF EXISTS `TipoTurno`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `TipoTurno` (
  `id_tipo_turno` int(11) NOT NULL AUTO_INCREMENT,
  `tipo_turno` varchar(15) NOT NULL,
  `id_local` int(11) NOT NULL,
  PRIMARY KEY (`id_tipo_turno`),
  KEY `TipoTurno_Local_FK` (`id_local`),
  CONSTRAINT `TipoTurno_Local_FK` FOREIGN KEY (`id_local`) REFERENCES `Local` (`id_local`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `TipoTurno`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `TipoTurno` WRITE;
/*!40000 ALTER TABLE `TipoTurno` DISABLE KEYS */;
INSERT INTO `TipoTurno` VALUES
(1,'MAÑANA',1),
(2,'TARDE',1),
(3,'MAÑANA',2),
(4,'TARDE',2);
/*!40000 ALTER TABLE `TipoTurno` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `TipoUniforme`
--

DROP TABLE IF EXISTS `TipoUniforme`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `TipoUniforme` (
  `id_tipo_uniforme` int(11) NOT NULL AUTO_INCREMENT,
  `tipo_uniforme` varchar(30) NOT NULL,
  PRIMARY KEY (`id_tipo_uniforme`),
  UNIQUE KEY `TipoUniforme_UNIQUE` (`tipo_uniforme`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `TipoUniforme`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `TipoUniforme` WRITE;
/*!40000 ALTER TABLE `TipoUniforme` DISABLE KEYS */;
INSERT INTO `TipoUniforme` VALUES
(3,'Gorra'),
(1,'Polera'),
(2,'Poleron');
/*!40000 ALTER TABLE `TipoUniforme` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `Uniforme`
--

DROP TABLE IF EXISTS `Uniforme`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `Uniforme` (
  `id_uniforme` int(11) NOT NULL AUTO_INCREMENT,
  `talla` varchar(30) DEFAULT NULL,
  `color` varchar(15) NOT NULL,
  `id_tipo_uniforme` int(11) NOT NULL,
  `sexo` enum('M','H','UNISEX') NOT NULL,
  PRIMARY KEY (`id_uniforme`),
  KEY `Uniforme_TipoUniforme_FK` (`id_tipo_uniforme`),
  CONSTRAINT `Uniforme_TipoUniforme_FK` FOREIGN KEY (`id_tipo_uniforme`) REFERENCES `TipoUniforme` (`id_tipo_uniforme`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Uniforme`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `Uniforme` WRITE;
/*!40000 ALTER TABLE `Uniforme` DISABLE KEYS */;
INSERT INTO `Uniforme` VALUES
(1,'S','NEGRO',1,'M'),
(2,'M','NEGRO',1,'M'),
(3,'L','NEGRO',1,'M'),
(4,'S','NEGRO',1,'H'),
(5,'M','NEGRO',1,'H'),
(6,'L','NEGRO',1,'H'),
(7,'S','NEGRO',2,'UNISEX'),
(8,'M','NEGRO',2,'UNISEX'),
(9,'L','NEGRO',2,'UNISEX'),
(10,NULL,'NEGRO',3,'UNISEX');
/*!40000 ALTER TABLE `Uniforme` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Dumping events for database 'Genesis'
--
/*!50106 SET @save_time_zone= @@TIME_ZONE */ ;
/*!50106 DROP EVENT IF EXISTS `evt_eliminar_empleados_despedidos` */;
DELIMITER ;;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;;
/*!50003 SET character_set_client  = utf8mb4 */ ;;
/*!50003 SET character_set_results = utf8mb4 */ ;;
/*!50003 SET collation_connection  = utf8mb4_general_ci */ ;;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;;
/*!50003 SET sql_mode              = 'IGNORE_SPACE,STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_AUTO_CREATE_USER,NO_ENGINE_SUBSTITUTION' */ ;;
/*!50003 SET @saved_time_zone      = @@time_zone */ ;;
/*!50003 SET time_zone             = 'SYSTEM' */ ;;
/*!50106 CREATE*/ /*!50117 */ /*!50106 EVENT `evt_eliminar_empleados_despedidos` ON SCHEDULE EVERY 1 DAY STARTS '2026-04-17 03:10:00' ON COMPLETION PRESERVE ENABLE DO BEGIN

    -- eliminar dependencias primero

    DELETE FROM EntregaUniforme
    WHERE id_empleado IN (

        SELECT h.id_empleado
        FROM HistorialDisponibilidad h
        WHERE h.id_tipo_disponibilidad = 4

        -- no tiene horario
        AND NOT EXISTS (
            SELECT 1
            FROM Horario ho
            WHERE ho.id_empleado = h.id_empleado
        )

        -- no tiene horas libro
        AND NOT EXISTS (
            SELECT 1
            FROM HorasLibro hl
            WHERE hl.id_empleado = h.id_empleado
        )

        -- no tiene registros huellero
        AND NOT EXISTS (
            SELECT 1
            FROM NombreHuellero nh
            JOIN RegistroHuellero rh
                ON rh.id_nombre_huellero = nh.id_nombre_huellero
            WHERE nh.id_empleado = h.id_empleado
        )
    );

    DELETE FROM DetalleFuncion
    WHERE id_empleado IN (
        SELECT h.id_empleado
        FROM HistorialDisponibilidad h
        WHERE h.id_tipo_disponibilidad = 4
        AND NOT EXISTS (
            SELECT 1 FROM Horario ho
            WHERE ho.id_empleado = h.id_empleado
        )
        AND NOT EXISTS (
            SELECT 1 FROM HorasLibro hl
            WHERE hl.id_empleado = h.id_empleado
        )
        AND NOT EXISTS (
            SELECT 1
            FROM NombreHuellero nh
            JOIN RegistroHuellero rh
                ON rh.id_nombre_huellero = nh.id_nombre_huellero
            WHERE nh.id_empleado = h.id_empleado
        )
    );

    DELETE FROM DetalleJornada
    WHERE id_empleado IN (
        SELECT h.id_empleado
        FROM HistorialDisponibilidad h
        WHERE h.id_tipo_disponibilidad = 4
        AND NOT EXISTS (
            SELECT 1 FROM Horario ho
            WHERE ho.id_empleado = h.id_empleado
        )
        AND NOT EXISTS (
            SELECT 1 FROM HorasLibro hl
            WHERE hl.id_empleado = h.id_empleado
        )
        AND NOT EXISTS (
            SELECT 1
            FROM NombreHuellero nh
            JOIN RegistroHuellero rh
                ON rh.id_nombre_huellero = nh.id_nombre_huellero
            WHERE nh.id_empleado = h.id_empleado
        )
    );

    DELETE FROM HistorialDisponibilidad
    WHERE id_empleado IN (
        SELECT t.id_empleado
        FROM (
            SELECT h.id_empleado
            FROM HistorialDisponibilidad h
            WHERE h.id_tipo_disponibilidad = 4
            AND NOT EXISTS (
                SELECT 1 FROM Horario ho
                WHERE ho.id_empleado = h.id_empleado
            )
            AND NOT EXISTS (
                SELECT 1 FROM HorasLibro hl
                WHERE hl.id_empleado = h.id_empleado
            )
            AND NOT EXISTS (
                SELECT 1
                FROM NombreHuellero nh
                JOIN RegistroHuellero rh
                    ON rh.id_nombre_huellero = nh.id_nombre_huellero
                WHERE nh.id_empleado = h.id_empleado
            )
        ) t
    );

    DELETE FROM Empleado
    WHERE id_empleado IN (
        SELECT t.id_empleado
        FROM (
            SELECT h.id_empleado
            FROM HistorialDisponibilidad h
            WHERE h.id_tipo_disponibilidad = 4
            AND NOT EXISTS (
                SELECT 1 FROM Horario ho
                WHERE ho.id_empleado = h.id_empleado
            )
            AND NOT EXISTS (
                SELECT 1 FROM HorasLibro hl
                WHERE hl.id_empleado = h.id_empleado
            )
            AND NOT EXISTS (
                SELECT 1
                FROM NombreHuellero nh
                JOIN RegistroHuellero rh
                    ON rh.id_nombre_huellero = nh.id_nombre_huellero
                WHERE nh.id_empleado = h.id_empleado
            )
        ) t
    );

END */ ;;
/*!50003 SET time_zone             = @saved_time_zone */ ;;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;;
/*!50003 SET character_set_client  = @saved_cs_client */ ;;
/*!50003 SET character_set_results = @saved_cs_results */ ;;
/*!50003 SET collation_connection  = @saved_col_connection */ ;;
/*!50106 DROP EVENT IF EXISTS `evt_generar_cobros_mensual` */;;
DELIMITER ;;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;;
/*!50003 SET character_set_client  = utf8mb4 */ ;;
/*!50003 SET character_set_results = utf8mb4 */ ;;
/*!50003 SET collation_connection  = utf8mb4_general_ci */ ;;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;;
/*!50003 SET sql_mode              = 'IGNORE_SPACE,STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_AUTO_CREATE_USER,NO_ENGINE_SUBSTITUTION' */ ;;
/*!50003 SET @saved_time_zone      = @@time_zone */ ;;
/*!50003 SET time_zone             = 'SYSTEM' */ ;;
/*!50106 CREATE*/ /*!50117 */ /*!50106 EVENT `evt_generar_cobros_mensual` ON SCHEDULE EVERY 1 MONTH STARTS '2026-06-01 00:05:00' ON COMPLETION NOT PRESERVE ENABLE DO CALL sp_generar_cobros_mensual() */ ;;
/*!50003 SET time_zone             = @saved_time_zone */ ;;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;;
/*!50003 SET character_set_client  = @saved_cs_client */ ;;
/*!50003 SET character_set_results = @saved_cs_results */ ;;
/*!50003 SET collation_connection  = @saved_col_connection */ ;;
/*!50106 DROP EVENT IF EXISTS `evt_limpieza_3_meses` */;;
DELIMITER ;;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;;
/*!50003 SET character_set_client  = utf8mb4 */ ;;
/*!50003 SET character_set_results = utf8mb4 */ ;;
/*!50003 SET collation_connection  = utf8mb4_general_ci */ ;;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;;
/*!50003 SET sql_mode              = 'IGNORE_SPACE,STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_AUTO_CREATE_USER,NO_ENGINE_SUBSTITUTION' */ ;;
/*!50003 SET @saved_time_zone      = @@time_zone */ ;;
/*!50003 SET time_zone             = 'SYSTEM' */ ;;
/*!50106 CREATE*/ /*!50117 */ /*!50106 EVENT `evt_limpieza_3_meses` ON SCHEDULE EVERY 1 DAY STARTS '2026-04-17 03:00:00' ON COMPLETION NOT PRESERVE ENABLE DO BEGIN

    DELETE FROM RegistroHuellero
    WHERE fecha < (CURDATE() - INTERVAL 3 MONTH)
       OR fecha > (CURDATE() + INTERVAL 3 MONTH);

    DELETE FROM HorasLibro
    WHERE fecha < (CURDATE() - INTERVAL 3 MONTH)
       OR fecha > (CURDATE() + INTERVAL 3 MONTH);

    DELETE FROM Horario
    WHERE fecha < (CURDATE() - INTERVAL 3 MONTH)
       OR fecha > (CURDATE() + INTERVAL 3 MONTH);

END */ ;;
/*!50003 SET time_zone             = @saved_time_zone */ ;;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;;
/*!50003 SET character_set_client  = @saved_cs_client */ ;;
/*!50003 SET character_set_results = @saved_cs_results */ ;;
/*!50003 SET collation_connection  = @saved_col_connection */ ;;
/*!50106 DROP EVENT IF EXISTS `evt_restaurar_disponibilidad` */;;
DELIMITER ;;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;;
/*!50003 SET character_set_client  = utf8mb4 */ ;;
/*!50003 SET character_set_results = utf8mb4 */ ;;
/*!50003 SET collation_connection  = utf8mb4_general_ci */ ;;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;;
/*!50003 SET sql_mode              = 'IGNORE_SPACE,STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_AUTO_CREATE_USER,NO_ENGINE_SUBSTITUTION' */ ;;
/*!50003 SET @saved_time_zone      = @@time_zone */ ;;
/*!50003 SET time_zone             = 'SYSTEM' */ ;;
/*!50106 CREATE*/ /*!50117 */ /*!50106 EVENT `evt_restaurar_disponibilidad` ON SCHEDULE EVERY 1 DAY STARTS '2026-04-17 03:05:00' ON COMPLETION NOT PRESERVE ENABLE DO INSERT INTO HistorialDisponibilidad (
    id_empleado,
    id_tipo_disponibilidad,
    registro,
    fecha_inicio,
    fecha_termino
)
SELECT DISTINCT
    h.id_empleado,
    1,
    CURDATE(),
    NULL,
    NULL
FROM HistorialDisponibilidad h
WHERE
    h.id_tipo_disponibilidad IN (2, 3)
    AND h.fecha_termino < CURDATE()

    -- El último estado NO es disponible
    AND NOT EXISTS (
        SELECT 1
        FROM HistorialDisponibilidad d
        WHERE d.id_empleado = h.id_empleado
          AND d.id_tipo_disponibilidad = 1
          AND d.registro = (
              SELECT MAX(x.registro)
              FROM HistorialDisponibilidad x
              WHERE x.id_empleado = h.id_empleado
          )
    )

    -- No existe otra indisponibilidad activa
    AND NOT EXISTS (
        SELECT 1
        FROM HistorialDisponibilidad a
        WHERE a.id_empleado = h.id_empleado
          AND a.id_tipo_disponibilidad IN (2, 3)
          AND a.fecha_inicio <= CURDATE()
          AND (
              a.fecha_termino IS NULL
              OR a.fecha_termino >= CURDATE()
          )
    ) */ ;;
/*!50003 SET time_zone             = @saved_time_zone */ ;;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;;
/*!50003 SET character_set_client  = @saved_cs_client */ ;;
/*!50003 SET character_set_results = @saved_cs_results */ ;;
/*!50003 SET collation_connection  = @saved_col_connection */ ;;
DELIMITER ;
/*!50106 SET TIME_ZONE= @save_time_zone */ ;

--
-- Dumping routines for database 'Genesis'
--
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'IGNORE_SPACE,STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_AUTO_CREATE_USER,NO_ENGINE_SUBSTITUTION' */ ;
/*!50003 DROP PROCEDURE IF EXISTS `sp_generar_cobros_mensual` */;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_general_ci */ ;
DELIMITER ;;
CREATE  PROCEDURE `sp_generar_cobros_mensual`()
BEGIN
    DECLARE v_anio  SMALLINT;
    DECLARE v_mes   TINYINT;
    DECLARE v_iva   DECIMAL(5,2) DEFAULT 19.00;
    DECLARE v_vence DATE;

    SET v_anio  = YEAR(CURDATE());
    SET v_mes   = MONTH(CURDATE());
    SET v_vence = DATE_ADD(CURDATE(), INTERVAL 15 DAY);

    -- Paso 1: suspender Locales con cobros vencidos sin pagar.
    UPDATE Local L
       SET L.suspendido = 1
     WHERE L.suspendido = 0
       AND EXISTS (
           SELECT 1
             FROM Cobro C
            WHERE C.id_local    = L.id_local
              AND C.fecha_pago  IS NULL
              AND C.fecha_vence < CURDATE()
       );

    -- Paso 2: generar Cobro del mes en curso para Locales no suspendidos
    -- con al menos una cuenta cobrable (bloqueada = 0).
    -- Idempotente: WHERE NOT EXISTS evita duplicar el cobro del período.
    INSERT INTO Cobro
        (id_local, anio, mes, subtotal, descuento,
         iva_porcentaje, iva_monto, total_cobro,
         fecha_vence, generado_en, id_tipo_pago)
    SELECT
        L.id_local,
        v_anio,
        v_mes,
        sub.subtotal,
        0,
        v_iva,
        ROUND(sub.subtotal * (v_iva / 100), 2),
        ROUND(sub.subtotal * (1 + v_iva / 100), 2),
        v_vence,
        CURRENT_TIMESTAMP,
        NULL
    FROM Local L
    INNER JOIN (
        SELECT C.id_local, SUM(TC.precio) AS subtotal
          FROM Cuenta C
          INNER JOIN TipoCuenta TC
                  ON C.id_tipo_cuenta = TC.id_tipo_cuenta
         WHERE C.bloqueada = 0
         GROUP BY C.id_local
    ) sub ON sub.id_local = L.id_local
    WHERE L.suspendido = 0
      AND sub.subtotal > 0
      AND NOT EXISTS (
          SELECT 1
            FROM Cobro C2
           WHERE C2.id_local = L.id_local
             AND C2.anio     = v_anio
             AND C2.mes      = v_mes
      );
END ;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*M!100616 SET NOTE_VERBOSITY=@OLD_NOTE_VERBOSITY */;

-- Dump completed on 2026-05-23  4:30:47
</file>

<file path="genesis-api-app/config/mailer.js">
// config/mailer.js

import nodemailer from "nodemailer";

export function getMailer() {

  return nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: Number(process.env.MAIL_PORT),
    secure: true,

    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS,
    },

    tls: {
      rejectUnauthorized: false,
    },
  });
}
</file>

<file path="genesis-api-app/controllers/cobro.controller.js">
import CobroService from "../services/cobro.service.js";

export const getPendientes = async (req, res) => {
    try {
        const id_local = req.user.local;
        const data = await CobroService.getPendientes(id_local);
        res.json(data);
    } catch (err) {
        console.error("getPendientes:", err);
        res.status(err.status || 500).json({
            message: err.message || "Error al obtener cobros pendientes",
        });
    }
};

export const getHistorial = async (req, res) => {
    try {
        const id_local = req.user.local;
        const { anio, estado } = req.query;
        const data = await CobroService.getHistorial(id_local, {
            anio: anio ? Number(anio) : undefined,
            estado,
        });
        res.json(data);
    } catch (err) {
        console.error("getHistorial:", err);
        res.status(err.status || 500).json({
            message: err.message || "Error al obtener historial de cobros",
        });
    }
};

export const pagar = async (req, res) => {
    try {
        const id_local = req.user.local;
        const id_cobro = Number(req.params.id_cobro);
        const { id_tipo_pago } = req.body;

        if (!id_tipo_pago) {
            return res.status(400).json({ message: "id_tipo_pago es requerido" });
        }

        const cobro = await CobroService.pagar(id_cobro, id_local, id_tipo_pago);
        res.json(cobro);
    } catch (err) {
        console.error("pagar:", err);
        res.status(err.status || 500).json({
            message: err.message || "Error al pagar cobro",
        });
    }
};
</file>

<file path="genesis-api-app/controllers/combo.controller.js">
// controllers/combo.controller.js
import CombosService from "../services/combo.service.js";

const service = new CombosService();

export const getEmpleadosCombo = async (req, res) => {
  try {
    const id_local = req.user.local; // 👈 viene del JWT, no de params
    const data = await service.getEmpleadosCombo(id_local);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getComboPantallaEmpleados = async (req, res) => {
  try {
    const id_local = req.user.local;
    const data = await service.getComboPantallaEmpleados(id_local);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
</file>

<file path="genesis-api-app/controllers/dashboard.controller.js">
import DashboardService from "../services/dashboard.service.js";

const service = new DashboardService();

export const getDashboard = async (req, res) => {
  try {
    const data = await service.getDashboard(req.user.id, req.user.local, req.user.rol);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
</file>

<file path="genesis-api-app/controllers/regla_turno.controller.js">
import ReglaTurnoService from "../services/regla_turno.service.js";

const service = new ReglaTurnoService();

export const crearReglas = async (req, res) => {
  try {
    const id_local = req.user.local;
    const id_cuenta = req.user.id;
    const { id_sucursal, id_tipo_turno, reglas } = req.body;
    const data = await service.crearReglas(
      { id_sucursal, id_tipo_turno, reglas },
      id_local,
      id_cuenta
    );
    res.status(201).json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateRegla = async (req, res) => {
  try {
    const { id } = req.params;
    const id_local = req.user.local;
    const id_cuenta = req.user.id;
    const { nombre, hora_entrada, hora_salida } = req.body;
    const data = await service.updateRegla(
      id,
      { nombre, hora_entrada, hora_salida },
      id_local,
      id_cuenta
    );
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteRegla = async (req, res) => {
  try {
    const { id } = req.params;
    const id_local = req.user.local;
    const id_cuenta = req.user.id;
    const data = await service.deleteRegla(id, id_local, id_cuenta);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getBySucursal = async (req, res) => {
  try {
    const { id_sucursal } = req.params;
    const id_local = req.user.local;
    const data = await service.getBySucursal(id_sucursal, id_local);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
</file>

<file path="genesis-api-app/controllers/tipo_turno.controller.js">
// controller
import TipoTurnoService from "../services/tipo_turno.service.js";
const service = new TipoTurnoService();

export const getTiposTurno = async (req, res) => {
  try {
    const id_local = req.user.local;

    const data = await service.getByLocal(id_local);

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
</file>

<file path="genesis-api-app/middleware/auth.js">
// middleware/auth.js
import jwt from "jsonwebtoken";

export const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];

  if (!authHeader)
    return res.status(401).json({ error: "Token requerido" });

  const token = authHeader.split(" ")[1];

  if (!token)
    return res.status(401).json({ error: "Token inválido" });

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err)
      return res.status(403).json({ error: "Token inválido o expirado" });

    req.user = user;
    next();
  });
};
</file>

<file path="genesis-api-app/middleware/roles.js">
// middleware/roles.js
export const authorizeRoles = (...rolesPermitidos) => {
  return (req, res, next) => {

    if (!rolesPermitidos.includes(req.user.rol)) {
      return res.status(403).json({ error: "No autorizado" });
    }

    next();
  };
};
</file>

<file path="genesis-api-app/middleware/security.js">
// middleware/security.js
import argon2 from "argon2";
import crypto from "crypto";

export function getPepper() {
  return process.env.PEPPER;
}

export async function hashSecret(secret) {
  return await argon2.hash(secret + getPepper(), {
    type: argon2.argon2id,
    memoryCost: 2 ** 16,
    timeCost: 3,
    parallelism: 1,
    hashLength: 32,
  });
}

export async function verifySecret(hash, secret) {
  try {
    return await argon2.verify(hash, secret + getPepper());
  } catch {
    return false;
  }
}

/**
 * Genera un código memorable de N caracteres alfabéticos en mayúsculas.
 * Excluye I, O para evitar confusión visual con 1 y 0.
 * Devuelve: { raw: "WUAPOO", visual: "W-U-A-P-O-O" }
 */
export function generarCodigoMemorable(length = 6) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const bytes = crypto.randomBytes(length);
  let raw = "";
  for (let i = 0; i < length; i++) {
    raw += chars[bytes[i] % chars.length];
  }
  return {
    raw,
    visual: raw.split("").join("-"),
  };
}

/**
 * Normaliza lo que envía el usuario: quita guiones/espacios y pasa a mayúsculas.
 */
export function normalizarCodigo(input) {
  if (!input) return "";
  return String(input).replace(/[\s-]/g, "").toUpperCase();
}
</file>

<file path="genesis-api-app/models/AuditoriaCuenta.js">
// models/AuditoriaCuenta.js
import { Model, DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";
import Cuenta from "./Cuenta.js";

class AuditoriaCuenta extends Model {}

AuditoriaCuenta.init(
  {
    id_auditoria_cuenta: { type: DataTypes.BIGINT(20), primaryKey: true, autoIncrement: true },
    tabla: { type: DataTypes.STRING(100), allowNull: false },
    accion: {
      type: DataTypes.ENUM("INSERT", "UPDATE", "DELETE", "LOGIN_OK", "LOGIN_FAIL", "LOGIN_REQUEST"),
      allowNull: false,
    },
    registro_id: { type: DataTypes.STRING(255), allowNull: false }, // 👈 era VARCHAR (bug)
    id_cuenta: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "Cuenta", key: "id_cuenta" },
    },
    fecha: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    datos_anteriores: { type: DataTypes.JSON, allowNull: true },
    datos_nuevos: { type: DataTypes.JSON, allowNull: true },
  },
  { sequelize, modelName: "AuditoriaCuenta", tableName: "AuditoriaCuenta", timestamps: false }
);

AuditoriaCuenta.belongsTo(Cuenta, { foreignKey: "id_cuenta" });
Cuenta.hasMany(AuditoriaCuenta, { foreignKey: "id_cuenta" });

export default AuditoriaCuenta;
</file>

<file path="genesis-api-app/models/AuditoriaLocal.js">
import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';
import Local from './Local.js';
class AuditoriaLocal extends Model {}

AuditoriaLocal.init(
  {
    id_auditoria_local: { type: DataTypes.BIGINT(20), primaryKey: true, autoIncrement: true },
    tabla: { type: DataTypes.STRING(100), allowNull: false},
    accion: { type: DataTypes.ENUM('INSERT', 'UPDATE', 'DELETE'), allowNull: false },
    registro_id: { type: DataTypes.VARCHAR(255), allowNull: false },
    id_local: { type: DataTypes.INTEGER, allowNull: false, references: { model: "Local", key: "id_local" } },
    fecha: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    datos_anteriores: { type: DataTypes.JSON, allowNull: true },
    datos_nuevos: { type: DataTypes.JSON, allowNull: true },
  },
  { sequelize, modelName: 'AuditoriaLocal', tableName: 'AuditoriaLocal', timestamps: false }
);

AuditoriaLocal.belongsTo(Local, { foreignKey: "id_local" });
Local.hasMany(AuditoriaLocal, { foreignKey: "id_local" });

export default AuditoriaLocal;
</file>

<file path="genesis-api-app/models/Cobro.js">
// models/Cobro.js
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Local from "./Local.js";
import TipoPago from "./TipoPago.js";

class Cobro extends Model {}

Cobro.init(
  {
    id_cobro:      { type: DataTypes.INTEGER,      primaryKey: true, autoIncrement: true },
    id_local:      { type: DataTypes.INTEGER,      allowNull: false },
    anio:          { type: DataTypes.SMALLINT,     allowNull: false },
    mes:           { type: DataTypes.TINYINT,      allowNull: false },
    total_cobro:   { type: DataTypes.DECIMAL(10,2), allowNull: false, defaultValue: 0 },
    fecha_vence:   { type: DataTypes.DATEONLY,     allowNull: false },
    fecha_pago:    { type: DataTypes.DATE,         allowNull: true },
    generado_en:   { type: DataTypes.DATE,         allowNull: false, defaultValue: DataTypes.NOW },
    descuento:      { type: DataTypes.DECIMAL(10,2), allowNull: false, defaultValue: 0 },
    subtotal:       { type: DataTypes.DECIMAL(10,2), allowNull: false, defaultValue: 0 },
    iva_porcentaje: { type: DataTypes.DECIMAL(5,2),  allowNull: false, defaultValue: 0 },
    iva_monto:      { type: DataTypes.DECIMAL(10,2), allowNull: false, defaultValue: 0 },
    id_tipo_pago:  { type: DataTypes.TINYINT.UNSIGNED, allowNull: true, references: { model: "TipoPago", key: "id_tipo_pago" } },
  },
  { sequelize, modelName: "Cobro", tableName: "Cobro", timestamps: false }
);

Cobro.belongsTo(Local, { foreignKey: "id_local" });
Local.hasMany(Cobro,   { foreignKey: "id_local" });

Cobro.belongsTo(TipoPago, { foreignKey: "id_tipo_pago" });
TipoPago.hasMany(Cobro,   { foreignKey: "id_tipo_pago" });

export default Cobro;
</file>

<file path="genesis-api-app/models/CodigoCuenta.js">
// models/CodigoCuenta.js
import { Model, DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";
import Cuenta from "./Cuenta.js";

class CodigoCuenta extends Model {}

CodigoCuenta.init(
  {
    id_cuenta: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      references: { model: "Cuenta", key: "id_cuenta" },
    },
    codigo_hash: { type: DataTypes.STRING(255), allowNull: false },
    generado_en: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    expira_en: { type: DataTypes.DATE, allowNull: false },
    intentos_fallidos: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    usado_en: { type: DataTypes.DATE, allowNull: true },
  },
  { sequelize, modelName: "CodigoCuenta", tableName: "CodigoCuenta", timestamps: false }
);

CodigoCuenta.belongsTo(Cuenta, { foreignKey: "id_cuenta" });
Cuenta.hasOne(CodigoCuenta, { foreignKey: "id_cuenta" });

export default CodigoCuenta;
</file>

<file path="genesis-api-app/models/DetalleCuenta.js">
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Cuenta from "./Cuenta.js";
import EstadoCuenta from "./EstadoCuenta.js";

class DetalleCuenta extends Model {}

DetalleCuenta.init(
  {
    id_cuenta: { type: DataTypes.INTEGER, primaryKey: true, references: { model: "Cuenta", key: "id_cuenta" } },
    id_estado: { type: DataTypes.TINYINT(4), primaryKey: true, references: { model: "EstadoCuenta", key: "id_estado" } },
    registro: { type: DataTypes.DATE, allowNull: false },
  },
  { sequelize, modelName: "DetalleCuenta", tableName: "DetalleCuenta", timestamps: false }
);

// Relaciones
DetalleCuenta.belongsTo(Cuenta, { foreignKey: "id_cuenta" });
Cuenta.hasMany(DetalleCuenta, { foreignKey: "id_cuenta" });

DetalleCuenta.belongsTo(EstadoCuenta, { foreignKey: "id_estado" });
EstadoCuenta.hasMany(DetalleCuenta, { foreignKey: "id_estado" });

export default DetalleCuenta;
</file>

<file path="genesis-api-app/models/DetalleCuentaSucursal.js">
// models/DetalleCuentaSucursal.js
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Cuenta from "./Cuenta.js";
import Sucursal from "./Sucursal.js";

class DetalleCuentaSucursal extends Model {}

DetalleCuentaSucursal.init(
  {
    id_cuenta: { type: DataTypes.INTEGER, primaryKey: true, references: { model: "Cuenta", key: "id_cuenta" } },
    id_sucursal: { type: DataTypes.INTEGER, primaryKey: true, references: { model: "Sucursal", key: "id_sucursal" } },
    registro: { type: DataTypes.DATE, allowNull: false },
  },
  { sequelize, modelName: "DetalleCuentaSucursal", tableName: "DetalleCuentaSucursal", timestamps: false }
);

// Relaciones
DetalleCuentaSucursal.belongsTo(Cuenta, { foreignKey: "id_cuenta" });
Cuenta.hasMany(DetalleCuentaSucursal, { foreignKey: "id_cuenta" });

DetalleCuentaSucursal.belongsTo(Sucursal, { foreignKey: "id_sucursal" });
Sucursal.hasMany(DetalleCuentaSucursal, { foreignKey: "id_sucursal" });

export default DetalleCuentaSucursal;
</file>

<file path="genesis-api-app/models/DetalleJornada.js">
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Empleado from "./Empleado.js";
import TipoJornada from "./TipoJornada.js";

class DetalleJornada extends Model {}

DetalleJornada.init(
  {
    id_empleado: { type: DataTypes.INTEGER, primaryKey: true, references: { model: "Empleado", key: "id_empleado" } },
    id_jornada: { type: DataTypes.INTEGER, primaryKey: true, references: { model: "TipoJornada", key: "id_jornada" } },
    registro: { type: DataTypes.DATE, allowNull: false },
  },
  { sequelize, modelName: "DetalleJornada", tableName: "DetalleJornada", timestamps: false }
);

// Relaciones
DetalleJornada.belongsTo(Empleado, { foreignKey: "id_empleado" });
Empleado.hasMany(DetalleJornada, { foreignKey: "id_empleado" });

DetalleJornada.belongsTo(TipoJornada, { foreignKey: "id_jornada" });
TipoJornada.hasMany(DetalleJornada, { foreignKey: "id_jornada" });

export default DetalleJornada;
</file>

<file path="genesis-api-app/models/DetalleJornadaLocal.js">
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Local from "./Local.js";
import TipoJornada from "./TipoJornada.js";

class DetalleJornadaLocal extends Model {}

DetalleJornadaLocal.init(
  {
    id_local: { type: DataTypes.INTEGER, primaryKey: true, references: { model: "Local", key: "id_local" } },
    id_jornada: { type: DataTypes.INTEGER, primaryKey: true, references: { model: "TipoJornada", key: "id_jornada" } },
    registro: { type: DataTypes.DATE, allowNull: false },
  },
  { sequelize, modelName: "DetalleJornadaLocal", tableName: "DetalleJornadaLocal", timestamps: false }
);

// Relaciones
DetalleJornadaLocal.belongsTo(Local, { foreignKey: "id_local" });
Local.hasMany(DetalleJornadaLocal, { foreignKey: "id_local" });

DetalleJornadaLocal.belongsTo(TipoJornada, { foreignKey: "id_jornada" });
TipoJornada.hasMany(DetalleJornadaLocal, { foreignKey: "id_jornada" });

export default DetalleJornadaLocal;
</file>

<file path="genesis-api-app/models/EstadoCuenta.js">
import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database.js';

class EstadoCuenta extends Model {}

EstadoCuenta.init(
  {
    id_estado: { type: DataTypes.TINYINT(4), primaryKey: true, autoIncrement: true },
    estado: { type: DataTypes.STRING(15), allowNull: false, unique: true },
  },
  { sequelize, modelName: 'EstadoCuenta', tableName: 'EstadoCuenta', timestamps: false }
);

export default EstadoCuenta;
</file>

<file path="genesis-api-app/models/index.js">
import Cuenta from "./Cuenta.js";
import Sucursal from "./Sucursal.js";
import DetalleCuentaSucursal from "./DetalleCuentaSucursal.js";

// 🔥 MANY TO MANY REAL
Cuenta.belongsToMany(Sucursal, {
  through: DetalleCuentaSucursal,
  foreignKey: "id_cuenta",
  otherKey: "id_sucursal"
});

Sucursal.belongsToMany(Cuenta, {
  through: DetalleCuentaSucursal,
  foreignKey: "id_sucursal",
  otherKey: "id_cuenta"
});

export {
  Cuenta,
  Sucursal,
  DetalleCuentaSucursal
};
</file>

<file path="genesis-api-app/models/ReglaTurno.js">
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Sucursal from "./Sucursal.js";
import TipoTurno from "./TipoTurno.js";

class ReglaTurno extends Model {}

ReglaTurno.init(
    {
        id_regla: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        id_tipo_turno: { type: DataTypes.INTEGER, allowNull: false, references: { model: "TipoTurno", key: "id_tipo_turno" } },
        dia_semana: { type: DataTypes.TINYINT.UNSIGNED, allowNull: false },
        hora_entrada: { type: DataTypes.TIME, allowNull: false },
        hora_salida: { type: DataTypes.TIME, allowNull: false },
        nombre: { type: DataTypes.STRING(20), allowNull: false },
        id_sucursal: { type: DataTypes.INTEGER, allowNull: false, references: { model: "Sucursal", key: "id_sucursal" } },
    },
    { sequelize, modelName: "ReglaTurno", tableName: "ReglaTurno", timestamps: false }
);

ReglaTurno.belongsTo(TipoTurno, { foreignKey: "id_tipo_turno" });
TipoTurno.hasMany(ReglaTurno, { foreignKey: "id_tipo_turno" });

ReglaTurno.belongsTo(Sucursal, { foreignKey: "id_sucursal" });
Sucursal.hasMany(ReglaTurno, { foreignKey: "id_sucursal" });

export default ReglaTurno;
</file>

<file path="genesis-api-app/models/TipoPago.js">
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

class TipoPago extends Model {}

TipoPago.init(
    {
        id_tipo_pago: { type: DataTypes.TINYINT.UNSIGNED, primaryKey: true, autoIncrement: true },
        tipo_pago: { type: DataTypes.STRING(30), allowNull: false },
    },
    { sequelize, modelName: "TipoPago", tableName: "TipoPago", timestamps: false }
);

export default TipoPago;
</file>

<file path="genesis-api-app/routes/cobro.routes.js">
import express from "express";
import { authorizeRoles } from "../middleware/roles.js";
import {
    getPendientes,
    getHistorial,
    pagar,
} from "../controllers/cobro.controller.js";

const router = express.Router();
router.get("/pendientes", authorizeRoles(1), getPendientes);
router.get("/historial", authorizeRoles(1), getHistorial);
router.post("/:id_cobro/pagar", authorizeRoles(1), pagar);

export default router;
</file>

<file path="genesis-api-app/routes/combo.routes.js">
// routes/combo.routes.js
import express from "express";
import { getEmpleadosCombo, getComboPantallaEmpleados } from "../controllers/combo.controller.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

router.get("/empleados", authorizeRoles(1, 2), getEmpleadosCombo);
router.get("/pantalla-empleados", authorizeRoles(1, 2), getComboPantallaEmpleados);

export default router;
</file>

<file path="genesis-api-app/routes/dashboard.routes.js">
import express from "express";
import { getDashboard } from "../controllers/dashboard.controller.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

router.get("/", authorizeRoles(1, 2), getDashboard);

export default router;
</file>

<file path="genesis-api-app/routes/regla_turno.routes.js">
import express from "express";
import {
  crearReglas,
  updateRegla,
  deleteRegla,
  getBySucursal,
} from "../controllers/regla_turno.controller.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

router.get("/sucursal/:id_sucursal", getBySucursal);
router.post("/", authorizeRoles(1), crearReglas);
router.patch("/:id", authorizeRoles(1), updateRegla);
router.delete("/:id", authorizeRoles(1), deleteRegla);

export default router;
</file>

<file path="genesis-api-app/routes/tipo_turno.routes.js">
import express from "express";
import {
  getTiposTurno
} from "../controllers/tipo_turno.controller.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

router.get("/", authorizeRoles(1, 2), getTiposTurno);

export default router;
</file>

<file path="genesis-api-app/services/cobro.service.js">
import { Op } from "sequelize";
import { sequelize } from "../config/database.js";
import Cobro from "../models/Cobro.js";
import Local from "../models/Local.js";
import TipoPago from "../models/TipoPago.js";

class CobroService {
    /**
     * Calcula el estado de un cobro: 'pagado' | 'vencido' | 'pendiente'.
     */
    static _estadoCobro(cobro) {
        if (cobro.fecha_pago) return "pagado";
        const hoy = new Date();
        hoy.setHours(0, 0, 0, 0);
        const vence = new Date(cobro.fecha_vence);
        return vence < hoy ? "vencido" : "pendiente";
    }

    /**
     * Cobros impagos del Local (pendientes y vencidos) más el total adeudado.
     */
    static async getPendientes(id_local) {
        const cobros = await Cobro.findAll({
            where: { id_local, fecha_pago: null },
            order: [["anio", "ASC"], ["mes", "ASC"]],
        });

        const items = cobros.map((c) => {
            const plano = c.toJSON();
            plano.estado = this._estadoCobro(c);
            return plano;
        });

        const total_deuda = items.reduce(
            (acc, c) => acc + Number(c.total_cobro),
            0
        );

        return {
            cobros: items,
            cantidad: items.length,
            total_deuda: Number(total_deuda.toFixed(2)),
        };
    }

    /**
     * Historial completo de cobros del Local.
     * Filtros opcionales: anio (number), estado ('pagado' | 'pendiente' | 'vencido').
     */
    static async getHistorial(id_local, { anio, estado } = {}) {
        const where = { id_local };
        if (anio) where.anio = anio;

        const cobros = await Cobro.findAll({
            where,
            order: [["anio", "DESC"], ["mes", "DESC"]],
            include: [{ model: TipoPago, attributes: ["id_tipo_pago", "tipo_pago"] }],
        });

        let items = cobros.map((c) => {
            const plano = c.toJSON();
            plano.estado = this._estadoCobro(c);
            return plano;
        });

        if (estado) items = items.filter((c) => c.estado === estado);

        return items;
    }

    /**
     * Registra el pago de un cobro y, si no quedan vencidos impagos,
     * levanta la suspensión del Local.
     */
    static async pagar(id_cobro, id_local, id_tipo_pago) {
        return await sequelize.transaction(async (t) => {
            const cobro = await Cobro.findOne({
                where: { id_cobro, id_local },
                transaction: t,
                lock: t.LOCK.UPDATE,
            });

            if (!cobro) {
                const err = new Error("Cobro no encontrado");
                err.status = 404;
                throw err;
            }

            if (cobro.fecha_pago) {
                const err = new Error("El cobro ya está pagado");
                err.status = 409;
                throw err;
            }

            const tipoPago = await TipoPago.findByPk(id_tipo_pago, { transaction: t });
            if (!tipoPago) {
                const err = new Error("Tipo de pago no válido");
                err.status = 400;
                throw err;
            }

            await cobro.update(
                { fecha_pago: new Date(), id_tipo_pago },
                { transaction: t }
            );

            // ¿Quedan cobros vencidos sin pagar? Si no, levantar suspensión.
            const vencidosImpagos = await Cobro.count({
                where: {
                    id_local,
                    fecha_pago: null,
                    fecha_vence: { [Op.lt]: new Date() },
                },
                transaction: t,
            });

            if (vencidosImpagos === 0) {
                await Local.update(
                    { suspendido: false },
                    { where: { id_local }, transaction: t }
                );
            }

            return await Cobro.findByPk(cobro.id_cobro, {
                include: [{ model: TipoPago, attributes: ["id_tipo_pago", "tipo_pago"] }],
                transaction: t,
            });
        });
    }

    /**
     * Dispara el proceso mensual a mano. Útil como fallback de cron
     * cuando el event_scheduler está OFF en producción.
     */
    static async generarMensual() {
        await sequelize.query("CALL sp_generar_cobros_mensual()");
        return { ok: true, ejecutado_en: new Date() };
    }
}

export default CobroService;
</file>

<file path="genesis-api-app/services/codigo_cuenta.service.js">
// services/codigo_cuenta.service.js
import CodigoCuenta from "../models/CodigoCuenta.js";
import {
  generarCodigoMemorable,
  hashSecret,
  verifySecret,
} from "../middleware/security.js";
import { getMailer } from "../config/mailer.js";

const DURACION_MINUTOS = 5;
const MAX_INTENTOS = 3;

export default class CodigoCuentaService {

  /**
   * Genera (o regenera) el código de una cuenta.
   * Devuelve solo el código visual para enviarlo por correo.
   */
  async generarCodigo(id_cuenta, { transaction } = {}) {
    const { raw, visual } = generarCodigoMemorable();
    const ahora = new Date();
    const expira = new Date(ahora.getTime() + DURACION_MINUTOS * 60 * 1000);
    const hash = await hashSecret(raw);

    await CodigoCuenta.upsert(
      {
        id_cuenta,
        codigo_hash: hash,
        generado_en: ahora,
        expira_en: expira,
        intentos_fallidos: 0,
        usado_en: null,
      },
      { transaction }
    );

    return { visual, expira_en: expira };
  }

  /**
   * Valida un código contra la BD.
   * Devuelve { ok: true } o { ok: false, motivo: "..." }
   * Maneja intentos_fallidos y marca como usado al expirar tras MAX_INTENTOS.
   */
  async validarCodigo(id_cuenta, codigoRaw) {
    const registro = await CodigoCuenta.findOne({ where: { id_cuenta } });

    if (!registro) {
      return { ok: false, motivo: "No hay un código activo. Solicita uno nuevo." };
    }
    if (registro.usado_en) {
      return { ok: false, motivo: "El código ya fue utilizado. Solicita uno nuevo." };
    }
    if (new Date() > registro.expira_en) {
      return { ok: false, motivo: "El código expiró. Solicita uno nuevo." };
    }
    if (registro.intentos_fallidos >= MAX_INTENTOS) {
      return { ok: false, motivo: "Se agotaron los intentos. Solicita uno nuevo." };
    }

    const valido = await verifySecret(registro.codigo_hash, codigoRaw);

    if (!valido) {
      const nuevosIntentos = registro.intentos_fallidos + 1;
      const update = { intentos_fallidos: nuevosIntentos };
      if (nuevosIntentos >= MAX_INTENTOS) {
        update.usado_en = new Date(); // se "consume" por exceso de intentos
      }
      await registro.update(update);
      const restantes = MAX_INTENTOS - nuevosIntentos;
      return {
        ok: false,
        motivo:
          restantes > 0
            ? `Código incorrecto. Te ${restantes === 1 ? "queda" : "quedan"} ${restantes} intento${restantes === 1 ? "" : "s"}.`
            : "Código incorrecto. Se agotaron los intentos, solicita uno nuevo.",
      };
    }

    // ✅ código correcto
    await registro.update({ usado_en: new Date() });
    return { ok: true };
  }

  async enviarCodigoLogin({ mail, nombre, codigoVisual }) {
    const mailer = getMailer();
    await mailer.verify();
    await mailer.sendMail({
      from: process.env.MAIL_FROM,
      to: mail,
      subject: "Genesis — Tu código de acceso",
      html: `
        <div style="font-family:sans-serif;max-width:480px;margin:0 auto">
          <h2 style="color:#0d6efd">Genesis</h2>
          <p>Hola <strong>${nombre}</strong>,</p>
          <p>Tu código de acceso es:</p>
          <div style="font-size:28px;font-weight:bold;letter-spacing:4px;background:#f0f4ff;padding:16px;border-radius:8px;text-align:center;color:#0d6efd;font-family:monospace">
            ${codigoVisual}
          </div>
          <p style="margin-top:16px;color:#6c757d;font-size:13px">
            El código expira en ${DURACION_MINUTOS} minutos y solo puede usarse una vez.
            Tienes ${MAX_INTENTOS} intentos para ingresarlo correctamente.
            Si no solicitaste este código, ignora este correo.
          </p>
        </div>
      `,
    });
  }

  async enviarBienvenida({ mail, nombre }) {
    const mailer = getMailer();
    await mailer.verify();
    await mailer.sendMail({
      from: process.env.MAIL_FROM,
      to: mail,
      subject: "Genesis — Bienvenido/a",
      html: `
        <div style="font-family:sans-serif;max-width:480px;margin:0 auto">
          <h2 style="color:#0d6efd">Genesis</h2>
          <p>Hola <strong>${nombre}</strong>,</p>
          <p>Se ha creado tu cuenta en Genesis. Para ingresar:</p>
          <ol style="color:#6c757d">
            <li>Accede a la página de inicio de sesión.</li>
            <li>Ingresa este correo electrónico.</li>
            <li>Te enviaremos un código de acceso de un solo uso.</li>
          </ol>
          <p style="color:#6c757d;font-size:13px">
            No necesitas contraseña: el código que recibirás cada vez sustituye al inicio de sesión tradicional.
          </p>
        </div>
      `,
    });
  }
}
</file>

<file path="genesis-api-app/services/dashboard.service.js">
import { sequelize } from "../config/database.js";
import { QueryTypes } from "sequelize";
import Sucursal from "../models/Sucursal.js";
import DetalleCuentaSucursal from "../models/DetalleCuentaSucursal.js";
import dayjs from "dayjs";

export default class DashboardService {

  async _getSucursalesAccesibles(id_cuenta, id_local, rol) {
    if (Number(rol) === 1) {
      return await Sucursal.findAll({
        where: { id_local },
        attributes: ["id_sucursal", "nombre"],
      });
    }
    return await Sucursal.findAll({
      attributes: ["id_sucursal", "nombre"],
      include: [{
        model: DetalleCuentaSucursal,
        attributes: [],
        where: { id_cuenta },
        required: true,
      }],
    });
  }

  _rango(mesesAtras = 3) {
    return {
      inicio: dayjs().startOf("month").subtract(mesesAtras, "month").format("YYYY-MM-DD"),
      fin: dayjs().endOf("month").format("YYYY-MM-DD"),
    };
  }

  _agruparTop(rows, limite, construir) {
    const mapa = new Map();
    for (const r of rows) {
      const key = `${r.id_sucursal}-${r.anio}-${r.mes}`;
      if (!mapa.has(key)) {
        mapa.set(key, {
          id_sucursal: r.id_sucursal,
          sucursal: r.sucursal,
          anio: Number(r.anio),
          mes: Number(r.mes),
          top: [],
        });
      }
      const g = mapa.get(key);
      if (g.top.length < limite) g.top.push(construir(r));
    }
    return Array.from(mapa.values());
  }

  // 1. Top 5 con más atraso (entrada/salida separados) por sucursal y mes
  async topAtrasoEmpleados(ids) {
    if (ids.length === 0) return [];
    const { inicio, fin } = this._rango(3);

    const rows = await sequelize.query(`
      SELECT nh.id_sucursal, s.nombre AS sucursal,
             YEAR(rh.fecha) AS anio, MONTH(rh.fecha) AS mes,
             e.id_empleado, CONCAT(e.nombre,' ',e.ap_paterno) AS empleado,
             SUM(CASE WHEN rh.tipo='ENTRADA' THEN TIME_TO_SEC(rh.retraso) ELSE 0 END) AS seg_entrada,
             SUM(CASE WHEN rh.tipo='SALIDA'  THEN TIME_TO_SEC(rh.retraso) ELSE 0 END) AS seg_salida
      FROM RegistroHuellero rh
      JOIN NombreHuellero nh ON nh.id_nombre_huellero = rh.id_nombre_huellero
      JOIN Empleado e ON e.id_empleado = nh.id_empleado
      JOIN Sucursal s ON s.id_sucursal = nh.id_sucursal
      WHERE nh.id_sucursal IN (:ids)
        AND rh.fecha BETWEEN :inicio AND :fin
        AND rh.tipo IN ('ENTRADA','SALIDA')
      GROUP BY nh.id_sucursal, anio, mes, e.id_empleado
      HAVING (SUM(CASE WHEN rh.tipo='ENTRADA' THEN TIME_TO_SEC(rh.retraso) ELSE 0 END)
            + SUM(CASE WHEN rh.tipo='SALIDA'  THEN TIME_TO_SEC(rh.retraso) ELSE 0 END)) > 0
      ORDER BY nh.id_sucursal, anio, mes,
               (SUM(CASE WHEN rh.tipo='ENTRADA' THEN TIME_TO_SEC(rh.retraso) ELSE 0 END)
              + SUM(CASE WHEN rh.tipo='SALIDA'  THEN TIME_TO_SEC(rh.retraso) ELSE 0 END)) DESC
    `, { replacements: { ids, inicio, fin }, type: QueryTypes.SELECT });

    return this._agruparTop(rows, 5, (r) => ({
      id_empleado: r.id_empleado,
      empleado: r.empleado,
      min_entrada: Math.round(Number(r.seg_entrada) / 60),
      min_salida: Math.round(Number(r.seg_salida) / 60),
      min_total: Math.round((Number(r.seg_entrada) + Number(r.seg_salida)) / 60),
    }));
  }

  // Total de atraso por sucursal y mes (entrada/salida separados)
  async totalAtrasoPorSucursal(ids) {
    if (ids.length === 0) return [];
    const { inicio, fin } = this._rango(3);

    const rows = await sequelize.query(`
      SELECT nh.id_sucursal, s.nombre AS sucursal,
             YEAR(rh.fecha) AS anio, MONTH(rh.fecha) AS mes,
             SUM(CASE WHEN rh.tipo='ENTRADA' THEN TIME_TO_SEC(rh.retraso) ELSE 0 END) AS seg_entrada,
             SUM(CASE WHEN rh.tipo='SALIDA'  THEN TIME_TO_SEC(rh.retraso) ELSE 0 END) AS seg_salida
      FROM RegistroHuellero rh
      JOIN NombreHuellero nh ON nh.id_nombre_huellero = rh.id_nombre_huellero
      JOIN Sucursal s ON s.id_sucursal = nh.id_sucursal
      WHERE nh.id_sucursal IN (:ids)
        AND rh.fecha BETWEEN :inicio AND :fin
        AND rh.tipo IN ('ENTRADA','SALIDA')
      GROUP BY nh.id_sucursal, anio, mes
      ORDER BY nh.id_sucursal, anio, mes
    `, { replacements: { ids, inicio, fin }, type: QueryTypes.SELECT });

    return rows.map(r => ({
      id_sucursal: r.id_sucursal,
      sucursal: r.sucursal,
      anio: Number(r.anio),
      mes: Number(r.mes),
      min_entrada: Math.round(Number(r.seg_entrada) / 60),
      min_salida: Math.round(Number(r.seg_salida) / 60),
      min_total: Math.round((Number(r.seg_entrada) + Number(r.seg_salida)) / 60),
    }));
  }

  // Turnos repetidos por día de semana (mes actual)
  async turnosRepetidos(ids) {
    if (ids.length === 0) return [];
    const { inicio, fin } = this._rango(0);

    const rows = await sequelize.query(`
      SELECT h.id_sucursal, s.nombre AS sucursal,
             WEEKDAY(h.fecha)+1 AS dia_semana,
             TIME_FORMAT(h.hora_entrada,'%H:%i') AS entrada,
             TIME_FORMAT(h.hora_salida,'%H:%i') AS salida,
             COUNT(*) AS cantidad
      FROM Horario h
      JOIN Sucursal s ON s.id_sucursal = h.id_sucursal
      WHERE h.id_sucursal IN (:ids)
        AND h.fecha BETWEEN :inicio AND :fin
      GROUP BY h.id_sucursal, dia_semana, entrada, salida
      ORDER BY h.id_sucursal, dia_semana, cantidad DESC
    `, { replacements: { ids, inicio, fin }, type: QueryTypes.SELECT });

    return rows.map(r => ({
      id_sucursal: r.id_sucursal,
      sucursal: r.sucursal,
      dia_semana: Number(r.dia_semana),
      entrada: r.entrada,
      salida: r.salida,
      cantidad: Number(r.cantidad),
    }));
  }

  // IDEA 1. Ausentismo: turno en Horario sin marca de huellero NI registro en libro
  async ausentismo(ids) {
    if (ids.length === 0) return [];
    const { inicio, fin } = this._rango(3);

    const rows = await sequelize.query(`
      SELECT h.id_sucursal, s.nombre AS sucursal,
             YEAR(h.fecha) AS anio, MONTH(h.fecha) AS mes,
             COUNT(*) AS ausencias
      FROM Horario h
      JOIN Sucursal s ON s.id_sucursal = h.id_sucursal
      WHERE h.id_sucursal IN (:ids)
        AND h.fecha BETWEEN :inicio AND :fin
        AND NOT EXISTS (
          SELECT 1 FROM RegistroHuellero rh
          JOIN NombreHuellero nh ON nh.id_nombre_huellero = rh.id_nombre_huellero
          WHERE rh.fecha = h.fecha
            AND nh.id_empleado = h.id_empleado
            AND nh.id_sucursal = h.id_sucursal
        )
        AND NOT EXISTS (
          SELECT 1 FROM HorasLibro hl
          WHERE hl.fecha = h.fecha
            AND hl.id_empleado = h.id_empleado
        )
      GROUP BY h.id_sucursal, anio, mes
      ORDER BY h.id_sucursal, anio, mes
    `, { replacements: { ids, inicio, fin }, type: QueryTypes.SELECT });

    return rows.map(r => ({
      id_sucursal: r.id_sucursal,
      sucursal: r.sucursal,
      anio: Number(r.anio),
      mes: Number(r.mes),
      ausencias: Number(r.ausencias),
    }));
  }

  // IDEA 2. Marcas sin horario (tipo = 'SIN_HORARIO')
  async marcasSinHorario(ids) {
    if (ids.length === 0) return [];
    const { inicio, fin } = this._rango(3);

    const rows = await sequelize.query(`
      SELECT nh.id_sucursal, s.nombre AS sucursal,
             YEAR(rh.fecha) AS anio, MONTH(rh.fecha) AS mes,
             COUNT(*) AS marcas
      FROM RegistroHuellero rh
      JOIN NombreHuellero nh ON nh.id_nombre_huellero = rh.id_nombre_huellero
      JOIN Sucursal s ON s.id_sucursal = nh.id_sucursal
      WHERE nh.id_sucursal IN (:ids)
        AND rh.fecha BETWEEN :inicio AND :fin
        AND rh.tipo = 'SIN_HORARIO'
      GROUP BY nh.id_sucursal, anio, mes
      ORDER BY nh.id_sucursal, anio, mes
    `, { replacements: { ids, inicio, fin }, type: QueryTypes.SELECT });

    return rows.map(r => ({
      id_sucursal: r.id_sucursal,
      sucursal: r.sucursal,
      anio: Number(r.anio),
      mes: Number(r.mes),
      marcas: Number(r.marcas),
    }));
  }

  // IDEA 3. Cumplimiento de puntualidad (% marcas sin atraso) por sucursal/mes
  async puntualidad(ids) {
    if (ids.length === 0) return [];
    const { inicio, fin } = this._rango(3);

    const rows = await sequelize.query(`
      SELECT nh.id_sucursal, s.nombre AS sucursal,
             YEAR(rh.fecha) AS anio, MONTH(rh.fecha) AS mes,
             COUNT(*) AS total_marcas,
             SUM(CASE WHEN TIME_TO_SEC(rh.retraso)=0 THEN 1 ELSE 0 END) AS puntuales,
             SUM(CASE WHEN TIME_TO_SEC(rh.retraso)>0 THEN 1 ELSE 0 END) AS con_atraso
      FROM RegistroHuellero rh
      JOIN NombreHuellero nh ON nh.id_nombre_huellero = rh.id_nombre_huellero
      JOIN Sucursal s ON s.id_sucursal = nh.id_sucursal
      WHERE nh.id_sucursal IN (:ids)
        AND rh.fecha BETWEEN :inicio AND :fin
        AND rh.tipo IN ('ENTRADA','SALIDA')
      GROUP BY nh.id_sucursal, anio, mes
      ORDER BY nh.id_sucursal, anio, mes
    `, { replacements: { ids, inicio, fin }, type: QueryTypes.SELECT });

    return rows.map(r => {
      const total = Number(r.total_marcas);
      const puntuales = Number(r.puntuales);
      return {
        id_sucursal: r.id_sucursal,
        sucursal: r.sucursal,
        anio: Number(r.anio),
        mes: Number(r.mes),
        total_marcas: total,
        puntuales,
        con_atraso: Number(r.con_atraso),
        pct_puntualidad: total > 0 ? Math.round((puntuales / total) * 1000) / 10 : 0,
      };
    });
  }

  // IDEA 6. Carga horaria por función (mes actual)
  async cargaPorFuncion(ids) {
    if (ids.length === 0) return [];
    const { inicio, fin } = this._rango(0);

    const rows = await sequelize.query(`
      SELECT h.id_sucursal, s.nombre AS sucursal,
             f.id_funcion, f.nombre AS funcion,
             SUM(TIME_TO_SEC(h.total_hora)) AS total_seg,
             COUNT(*) AS turnos
      FROM Horario h
      JOIN Sucursal s ON s.id_sucursal = h.id_sucursal
      JOIN Funcion f ON f.id_funcion = h.id_funcion
      WHERE h.id_sucursal IN (:ids)
        AND h.fecha BETWEEN :inicio AND :fin
      GROUP BY h.id_sucursal, f.id_funcion
      ORDER BY h.id_sucursal, total_seg DESC
    `, { replacements: { ids, inicio, fin }, type: QueryTypes.SELECT });

    return rows.map(r => ({
      id_sucursal: r.id_sucursal,
      sucursal: r.sucursal,
      id_funcion: r.id_funcion,
      funcion: r.funcion,
      total_horas: Math.round((Number(r.total_seg) / 3600) * 10) / 10,
      turnos: Number(r.turnos),
    }));
  }

  // IDEA 7. Top 5 más puntuales (menor atraso) por sucursal/mes
  async topPuntuales(ids) {
    if (ids.length === 0) return [];
    const { inicio, fin } = this._rango(3);

    const rows = await sequelize.query(`
      SELECT nh.id_sucursal, s.nombre AS sucursal,
             YEAR(rh.fecha) AS anio, MONTH(rh.fecha) AS mes,
             e.id_empleado, CONCAT(e.nombre,' ',e.ap_paterno) AS empleado,
             SUM(TIME_TO_SEC(rh.retraso)) AS total_seg,
             COUNT(*) AS marcas
      FROM RegistroHuellero rh
      JOIN NombreHuellero nh ON nh.id_nombre_huellero = rh.id_nombre_huellero
      JOIN Empleado e ON e.id_empleado = nh.id_empleado
      JOIN Sucursal s ON s.id_sucursal = nh.id_sucursal
      WHERE nh.id_sucursal IN (:ids)
        AND rh.fecha BETWEEN :inicio AND :fin
        AND rh.tipo IN ('ENTRADA','SALIDA')
      GROUP BY nh.id_sucursal, anio, mes, e.id_empleado
      ORDER BY nh.id_sucursal, anio, mes, total_seg ASC, marcas DESC
    `, { replacements: { ids, inicio, fin }, type: QueryTypes.SELECT });

    return this._agruparTop(rows, 5, (r) => ({
      id_empleado: r.id_empleado,
      empleado: r.empleado,
      min_atraso: Math.round(Number(r.total_seg) / 60),
      marcas: Number(r.marcas),
    }));
  }

  // IDEA 8. Comparativa entre sucursales: atraso promedio por marca (4 meses)
  async comparativaSucursales(ids) {
    if (ids.length === 0) return [];
    const { inicio, fin } = this._rango(3);

    const rows = await sequelize.query(`
      SELECT nh.id_sucursal, s.nombre AS sucursal,
             SUM(CASE WHEN rh.tipo='ENTRADA' THEN 1 ELSE 0 END) AS marcas_entrada,
             SUM(CASE WHEN rh.tipo='SALIDA'  THEN 1 ELSE 0 END) AS marcas_salida,
             SUM(CASE WHEN rh.tipo='ENTRADA' THEN TIME_TO_SEC(rh.retraso) ELSE 0 END) AS seg_entrada,
             SUM(CASE WHEN rh.tipo='SALIDA'  THEN TIME_TO_SEC(rh.retraso) ELSE 0 END) AS seg_salida
      FROM RegistroHuellero rh
      JOIN NombreHuellero nh ON nh.id_nombre_huellero = rh.id_nombre_huellero
      JOIN Sucursal s ON s.id_sucursal = nh.id_sucursal
      WHERE nh.id_sucursal IN (:ids)
        AND rh.fecha BETWEEN :inicio AND :fin
        AND rh.tipo IN ('ENTRADA','SALIDA')
      GROUP BY nh.id_sucursal
    `, { replacements: { ids, inicio, fin }, type: QueryTypes.SELECT });

    const data = rows.map(r => {
      const mE = Number(r.marcas_entrada);
      const mS = Number(r.marcas_salida);
      const segE = Number(r.seg_entrada);
      const segS = Number(r.seg_salida);
      return {
        id_sucursal: r.id_sucursal,
        sucursal: r.sucursal,
        prom_min_entrada: mE > 0 ? Math.round((segE / mE / 60) * 10) / 10 : 0,
        prom_min_salida: mS > 0 ? Math.round((segS / mS / 60) * 10) / 10 : 0,
      };
    });
    return data.sort(
      (a, b) =>
        (a.prom_min_entrada + a.prom_min_salida) -
        (b.prom_min_entrada + b.prom_min_salida)
    );
  }

  async getDashboard(id_cuenta, id_local, rol) {
    const sucursales = await this._getSucursalesAccesibles(id_cuenta, id_local, rol);
    const ids = sucursales.map(s => s.id_sucursal);

    const [
      topAtraso, turnos, totalAtraso,
      ausencias, sinHorario, punt, carga, mejores, comparativa,
    ] = await Promise.all([
      this.topAtrasoEmpleados(ids),
      this.turnosRepetidos(ids),
      this.totalAtrasoPorSucursal(ids),
      this.ausentismo(ids),
      this.marcasSinHorario(ids),
      this.puntualidad(ids),
      this.cargaPorFuncion(ids),
      this.topPuntuales(ids),
      this.comparativaSucursales(ids),
    ]);

    return {
      sucursales,
      top_atraso_empleados: topAtraso,
      total_atraso_sucursal: totalAtraso,
      turnos_repetidos: turnos,
      ausentismo: ausencias,
      marcas_sin_horario: sinHorario,
      puntualidad: punt,
      carga_por_funcion: carga,
      top_puntuales: mejores,
      comparativa_sucursales: comparativa,
    };
  }
}
</file>

<file path="genesis-api-app/services/regla_turno.service.js">
import ReglaTurno from "../models/ReglaTurno.js";
import TipoTurno from "../models/TipoTurno.js";
import Sucursal from "../models/Sucursal.js";
import AuditoriaCuenta from "../models/AuditoriaCuenta.js";
import { sequelize } from "../config/database.js";

const HORA_REGEX = /^([0-1]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/;

export default class ReglaTurnoService {

  async _registrarAuditoria(
    { accion, id_regla, id_cuenta, datos_anteriores = null, datos_nuevos = null },
    transaction
  ) {
    await AuditoriaCuenta.create(
      {
        tabla: "ReglaTurno",
        accion,
        registro_id: String(id_regla),
        id_cuenta,
        datos_anteriores,
        datos_nuevos,
      },
      { transaction }
    );
  }

  async _validarPertenencia(id_sucursal, id_tipo_turno, id_local) {
    const [sucursal, tipoTurno] = await Promise.all([
      Sucursal.findOne({ where: { id_sucursal, id_local } }),
      TipoTurno.findOne({ where: { id_tipo_turno, id_local } }),
    ]);
    if (!sucursal) throw new Error("La sucursal no pertenece a tu local");
    if (!tipoTurno) throw new Error("El tipo de turno no pertenece a tu local");
  }

  _validarRegla({ dia_semana, nombre, hora_entrada, hora_salida }) {
    if (![1, 2, 3, 4, 5, 6, 7].includes(Number(dia_semana))) {
      throw new Error("dia_semana debe ser un entero entre 1 y 7");
    }
    if (!nombre || nombre.trim().length === 0 || nombre.length > 20) {
      throw new Error("Nombre obligatorio (máx 20 caracteres)");
    }
    if (!HORA_REGEX.test(hora_entrada)) throw new Error("hora_entrada inválida (HH:MM)");
    if (!HORA_REGEX.test(hora_salida)) throw new Error("hora_salida inválida (HH:MM)");
    if (hora_entrada === hora_salida) {
      throw new Error("hora_entrada y hora_salida no pueden ser iguales");
    }
  }

  async crearReglas({ id_sucursal, id_tipo_turno, reglas }, id_local, id_cuenta) {
    if (!id_sucursal || !id_tipo_turno) {
      throw new Error("id_sucursal e id_tipo_turno son obligatorios");
    }
    if (!Array.isArray(reglas) || reglas.length === 0) {
      throw new Error("Debes enviar al menos una regla");
    }

    await this._validarPertenencia(id_sucursal, id_tipo_turno, id_local);
    reglas.forEach((r) => this._validarRegla(r));

    const filas = reglas.map((r) => ({
      id_sucursal,
      id_tipo_turno,
      dia_semana: Number(r.dia_semana),
      nombre: r.nombre.trim(),
      hora_entrada: r.hora_entrada,
      hora_salida: r.hora_salida,
    }));

    const t = await sequelize.transaction();
    try {
      const creadas = await ReglaTurno.bulkCreate(filas, { transaction: t });

      // una entrada de auditoría por cada regla creada
      for (const r of creadas) {
        await this._registrarAuditoria(
          {
            accion: "INSERT",
            id_regla: r.id_regla,
            id_cuenta,
            datos_nuevos: r.toJSON(),
          },
          t
        );
      }

      await t.commit();
      return creadas;
    } catch (err) {
      await t.rollback();
      throw err;
    }
  }

  async updateRegla(id_regla, { nombre, hora_entrada, hora_salida }, id_local, id_cuenta) {
    const regla = await ReglaTurno.findByPk(id_regla, {
      include: [{ model: Sucursal, attributes: ["id_local"] }],
    });
    if (!regla) throw new Error("Regla no encontrada");
    if (regla.Sucursal.id_local !== id_local) {
      throw new Error("Esta regla no pertenece a tu local");
    }

    const cambios = {};
    if (nombre !== undefined) {
      if (!nombre || nombre.trim().length === 0 || nombre.length > 20) {
        throw new Error("Nombre obligatorio (máx 20 caracteres)");
      }
      cambios.nombre = nombre.trim();
    }
    if (hora_entrada !== undefined) {
      if (!HORA_REGEX.test(hora_entrada)) throw new Error("hora_entrada inválida (HH:MM)");
      cambios.hora_entrada = hora_entrada;
    }
    if (hora_salida !== undefined) {
      if (!HORA_REGEX.test(hora_salida)) throw new Error("hora_salida inválida (HH:MM)");
      cambios.hora_salida = hora_salida;
    }
    if (Object.keys(cambios).length === 0) {
      throw new Error("No hay datos para actualizar");
    }

    const entrada = cambios.hora_entrada ?? regla.hora_entrada;
    const salida = cambios.hora_salida ?? regla.hora_salida;
    if (entrada === salida) {
      throw new Error("hora_entrada y hora_salida no pueden ser iguales");
    }

    // snapshot de los campos que cambiaron
    const datos_anteriores = {};
    Object.keys(cambios).forEach((k) => {
      datos_anteriores[k] = regla[k];
    });

    const t = await sequelize.transaction();
    try {
      await regla.update(cambios, { transaction: t });
      await this._registrarAuditoria(
        {
          accion: "UPDATE",
          id_regla,
          id_cuenta,
          datos_anteriores,
          datos_nuevos: cambios,
        },
        t
      );
      await t.commit();
      return { message: "Regla actualizada correctamente" };
    } catch (err) {
      await t.rollback();
      throw err;
    }
  }

  async deleteRegla(id_regla, id_local, id_cuenta) {
    const regla = await ReglaTurno.findByPk(id_regla, {
      include: [{ model: Sucursal, attributes: ["id_local"] }],
    });
    if (!regla) throw new Error("Regla no encontrada");
    if (regla.Sucursal.id_local !== id_local) {
      throw new Error("Esta regla no pertenece a tu local");
    }

    const snapshot = regla.toJSON();
    delete snapshot.Sucursal;

    const t = await sequelize.transaction();
    try {
      await regla.destroy({ transaction: t });
      await this._registrarAuditoria(
        {
          accion: "DELETE",
          id_regla,
          id_cuenta,
          datos_anteriores: snapshot,
        },
        t
      );
      await t.commit();
      return { message: "Regla eliminada correctamente" };
    } catch (err) {
      await t.rollback();
      throw err;
    }
  }

  async getBySucursal(id_sucursal, id_local) {
    const sucursal = await Sucursal.findOne({ where: { id_sucursal, id_local } });
    if (!sucursal) throw new Error("La sucursal no pertenece a tu local");

    return await TipoTurno.findAll({
      where: { id_local },
      attributes: ["id_tipo_turno", "tipo_turno"],
      include: [
        {
          model: ReglaTurno,
          where: { id_sucursal },
          required: false,
          separate: true,
          order: [["dia_semana", "ASC"]],
        },
      ],
      order: [["id_tipo_turno", "ASC"]],
    });
  }
}
</file>

<file path="genesis-api-app/services/tipo_turno.service.js">
import TipoTurno from "../models/TipoTurno.js";

export default class TipoTurnoService {
  constructor() {}

  async getByLocal(id_local) {
    const tipos = await TipoTurno.findAll({
      attributes: ["id_tipo_turno", "tipo_turno"],
      where: { id_local },
      order: [["tipo_turno", "ASC"]]
    });

    if (!tipos || tipos.length === 0) {
      throw new Error("No hay tipos de turno para este local");
    }

    return tipos.map(t => t.get({ plain: true }));
  }
}
</file>

<file path="genesis-api-app/.npmrc">
strict-peer-dependencies=true
minimum-release-age=1440
</file>

<file path="genesis-api-app/pnpm-workspace.yaml">
allowBuilds:
  argon2: true
  bcrypt: true
</file>

<file path="genesis-apis/assets/holidays/holidays_2026.json">
[
  {
    "date": "01-01",
    "localName": "Año Nuevo",
    "type": "constante"
  },
  {
    "date": "03-04",
    "localName": "Viernes Santo",
    "type": "constante"
  },
  {
    "date": "04-04",
    "localName": "Sábado Santo",
    "type": "constante"
  },
  {
    "date": "01-05",
    "localName": "Día del Trabajo",
    "type": "constante"
  },
  {
    "date": "21-05",
    "localName": "Día de las Glorias Navales",
    "type": "constante"
  },
  {
    "date": "07-06",
    "localName": "Asalto y Toma del Morro de Arica",
    "type": "constante"
  },
  {
    "date": "21-06",
    "localName": "Día Nacional de los Pueblos Indígenas",
    "type": "constante"
  },
  {
    "date": "29-06",
    "localName": "San Pedro y San Pablo",
    "type": "constante"
  },
  {
    "date": "16-07",
    "localName": "Virgen del Carmen",
    "type": "constante"
  },
  {
    "date": "15-08",
    "localName": "Asunción de la Virgen",
    "type": "constante"
  },
  {
    "date": "18-09",
    "localName": "Fiestas Patrias",
    "type": "constante"
  },
  {
    "date": "19-09",
    "localName": "Día de las Glorias del Ejército",
    "type": "constante"
  },
  {
    "date": "12-10",
    "localName": "Día del Descubrimiento de Dos Mundos",
    "type": "constante"
  },
  {
    "date": "31-10",
    "localName": "Día Nacional de las Iglesias Evangélicas y Protestantes",
    "type": "constante"
  },
  {
    "date": "01-11",
    "localName": "Día de Todos los Santos",
    "type": "constante"
  },
  {
    "date": "08-12",
    "localName": "Inmaculada Concepción",
    "type": "constante"
  },
  {
    "date": "25-12",
    "localName": "Navidad / Natividad del Señor",
    "type": "constante"
  }
]
</file>

<file path="genesis-apis/assets/dias.json">
[
  { "numero": 1, "nombre": "Lunes", "abreviacion": "LUN" },
  { "numero": 2, "nombre": "Martes", "abreviacion": "MAR" },
  { "numero": 3, "nombre": "Miércoles", "abreviacion": "MIE" },
  { "numero": 4, "nombre": "Jueves", "abreviacion": "JUE" },
  { "numero": 5, "nombre": "Viernes", "abreviacion": "VIE" },
  { "numero": 6, "nombre": "Sábado", "abreviacion": "SAB" },
  { "numero": 7, "nombre": "Domingo", "abreviacion": "DOM" }
]
</file>

<file path="genesis-apis/assets/holidays.json">
[
  {
    "date": "01-01",
    "localName": "Año Nuevo",
    "type": "constante"
  },
  {
    "date": null,
    "localName": "Viernes Santo",
    "type": "variable"
  },
  {
    "date": null,
    "localName": "Sábado Santo",
    "type": "variable"
  },
  {
    "date": "01-05",
    "localName": "Día del Trabajador",
    "type": "constante"
  },
  {
    "date": "21-05",
    "localName": "Día de las Glorias Navales",
    "type": "constante"
  },
  {
    "date": null,
    "localName": "Corpus Christi",
    "type": "variable"
  },
  {
    "date": null,
    "localName": "San Pedro y San Pablo",
    "type": "variable"
  },
  {
    "date": "16-07",
    "localName": "Virgen del Carmen",
    "type": "constante"
  },
  {
    "date": null,
    "localName": "Asunción de la Virgen",
    "type": "variable"
  },
  {
    "date": "18-09",
    "localName": "Independencia de Chile",
    "type": "constante"
  },
  {
    "date": "19-09",
    "localName": "Día de las Glorias del Ejército",
    "type": "constante"
  },
  {
    "date": null,
    "localName": "Encuentro de Dos Mundos",
    "type": "variable"
  },
  {
    "date": "31-10",
    "localName": "Día de las Iglesias Evangélicas y Protestantes",
    "type": "constante"
  },
  {
    "date": null,
    "localName": "Todos los Santos",
    "type": "variable"
  },
  {
    "date": "08-12",
    "localName": "Inmaculada Concepción",
    "type": "constante"
  },
  {
    "date": "25-12",
    "localName": "Navidad",
    "type": "constante"
  }
]
</file>

<file path="genesis-apis/assets/mes.json">
[
  { "numero": 1, "nombre": "Enero", "abreviacion": "ENE" },
  { "numero": 2, "nombre": "Febrero", "abreviacion": "FEB" },
  { "numero": 3, "nombre": "Marzo", "abreviacion": "MAR" },
  { "numero": 4, "nombre": "Abril", "abreviacion": "ABR" },
  { "numero": 5, "nombre": "Mayo", "abreviacion": "MAY" },
  { "numero": 6, "nombre": "Junio", "abreviacion": "JUN" },
  { "numero": 7, "nombre": "Julio", "abreviacion": "JUL" },
  { "numero": 8, "nombre": "Agosto", "abreviacion": "AGO" },
  { "numero": 9, "nombre": "Septiembre", "abreviacion": "SEP" },
  { "numero": 10, "nombre": "Octubre", "abreviacion": "OCT" },
  { "numero": 11, "nombre": "Noviembre", "abreviacion": "NOV" },
  { "numero": 12, "nombre": "Diciembre", "abreviacion": "DIC" }
]
</file>

<file path="genesis-apis/config/cambioHora.js">
// config/cambioHora.js
//
// Detecta los días de cambio de hora para America/Santiago usando Intl.DateTimeFormat.
// No requiere llamada externa: Node.js conoce las reglas de DST para cualquier año.
//
// El env CAMBIO_HORA (timeapi.io) solo devuelve el estado ACTUAL (dstActive: bool),
// no las fechas de transición, por lo que no es útil para marcar días en el calendario.

// ================================
// Cache por año
// ================================
const cambiosCache = {};

// ================================
// Obtener offset UTC (en horas)
// para America/Santiago en un día dado.
// Se consulta al mediodía UTC para evitar
// ambigüedad en la hora de transición.
// ================================
function getOffsetSantiago(year, month, day) {
  // 15:00 UTC ≈ mediodía en Santiago en cualquier época del año
  const utcNoon = new Date(Date.UTC(year, month, day, 15, 0, 0));

  try {
    const fmt = new Intl.DateTimeFormat('en', {
      timeZone: 'America/Santiago',
      timeZoneName: 'shortOffset'
    });

    const parts = fmt.formatToParts(utcNoon);
    const tzName = parts.find(p => p.type === 'timeZoneName')?.value ?? '';

    // tzName es del tipo "GMT-3" o "GMT-4"
    const match = tzName.match(/GMT([+-])(\d+)(?::(\d+))?/);
    if (!match) return null;

    const sign  = match[1] === '+' ? 1 : -1;
    const hours = parseInt(match[2], 10);
    const mins  = parseInt(match[3] ?? '0', 10);

    return sign * (hours + mins / 60);

  } catch {
    return null;
  }
}

function formatearFecha(year, month, day) {
  return `${String(day).padStart(2, '0')}/${String(month + 1).padStart(2, '0')}/${year}`;
}

// ================================
// Obtener cambios de hora del año
// Retorna array de objetos:
// {
//   fecha:           "05/04/2025",   // DD/MM/YYYY
//   tipo:            "atrasar",      // "adelantar" | "atrasar"
//   estacion:        "invierno",     // "verano" | "invierno"  (estación a la que SE ENTRA)
//   offset_anterior: -3,
//   offset_nuevo:    -4
// }
// ================================
export function obtenerCambiosHoraDelYear(year) {

  if (cambiosCache[year]) return cambiosCache[year];

  const cambios = [];

  // Offset del 1 de enero como punto de partida
  let offsetPrev = getOffsetSantiago(year, 0, 1);

  for (let month = 0; month < 12; month++) {
    const diasDelMes = new Date(year, month + 1, 0).getDate();

    for (let day = 1; day <= diasDelMes; day++) {

      // Saltar el 1 de enero (ya es offsetPrev)
      if (month === 0 && day === 1) continue;

      const offsetActual = getOffsetSantiago(year, month, day);

      if (offsetActual !== null && offsetPrev !== null && offsetActual !== offsetPrev) {

        // offsetActual > offsetPrev → el reloj se adelantó (ej: -4 → -3)
        // offsetActual < offsetPrev → el reloj se atrasó   (ej: -3 → -4)
        const tipo     = offsetActual > offsetPrev ? 'adelantar' : 'atrasar';
        const estacion = tipo === 'adelantar' ? 'verano' : 'invierno';

        cambios.push({
          fecha:           formatearFecha(year, month, day),
          tipo,
          estacion,
          offset_anterior: offsetPrev,
          offset_nuevo:    offsetActual
        });
      }

      if (offsetActual !== null) offsetPrev = offsetActual;
    }
  }

  cambiosCache[year] = cambios;
  return cambios;
}
</file>

<file path="genesis-apis/controllers/calendario.controller.js">
import { obtenerCalendarioMes } from '../services/calendario.service.js';


// GET /calendario/:year/:mes
export async function getCalendarioMes(req, res) {
  try {

    const year = parseInt(req.params.year);
    const mes = parseInt(req.params.mes);

    if (!year || !mes || mes < 1 || mes > 12) {
      return res.status(400).json({
        error: "Parámetros inválidos"
      });
    }

    const calendario = await obtenerCalendarioMes(year, mes);

    res.json(calendario);

  } catch (err) {

    console.error(err);

    res.status(500).json({
      error: "Error generando calendario"
    });
  }
}
</file>

<file path="genesis-apis/models/Dia.js">
// models/Dia.js
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let diasCache = null;

async function cargarDias() {
  if (diasCache) return diasCache;

  const file = path.join(__dirname, '../assets/dias.json');
  const data = await fs.readFile(file, 'utf-8');
  diasCache = JSON.parse(data);

  return diasCache;
}

export default class Dia {

  constructor(numero, nombre, abreviacion, es_feriado=false, nombre_feriado=null) {
    this.numero = numero;
    this.nombre = nombre;
    this.abreviacion = abreviacion;
    this.es_feriado = es_feriado;
    this.nombre_feriado = nombre_feriado;
  }

  static async crearDesdeFecha(fecha, feriados=[]) {
    const dias = await cargarDias();

    const jsDay = fecha.getDay() || 7;
    const info = dias.find(d => d.numero === jsDay);

    const iso = fecha.toISOString().slice(0,10);
    const feriado = feriados.find(f => f.date === iso);

    return new Dia(
      info.numero,
      info.nombre,
      info.abreviacion,
      !!feriado,
      feriado?.localName || null
    );
  }
}
</file>

<file path="genesis-apis/models/Mes.js">
// models/Mes.js
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let mesCache = null;

async function cargarMeses() {
  if (mesCache) return mesCache;

  const file = path.join(__dirname, '../assets/mes.json');
  const data = await fs.readFile(file, 'utf-8');
  mesCache = JSON.parse(data);

  return mesCache;
}

export default class Mes {

  constructor(num_mes, nombre, abreviacion, semanas=[]) {
    this.num_mes = num_mes;
    this.nombre = nombre;
    this.abreviacion = abreviacion;
    this.semanas = semanas;
  }

  static async crear(num_mes, semanas=[]) {
    const meses = await cargarMeses();
    const info = meses.find(m => m.numero === num_mes);

    return new Mes(
      info.numero,
      info.nombre,
      info.abreviacion,
      semanas
    );
  }

}
</file>

<file path="genesis-apis/models/Semana.js">
export default class Semana {

  constructor(num_semana, dias=[], fecha_inicio=null, fecha_termino=null) {
    this.num_semana = num_semana;
    this.fecha_inicio = fecha_inicio;
    this.fecha_termino = fecha_termino;
    this.dias = dias;
  }

}
</file>

<file path="genesis-apis/routes/calendario.routes.js">
import express from 'express';
import { getCalendarioMes } from '../controllers/calendario.controller.js';

const router = express.Router();

router.get('/:year/:mes', getCalendarioMes);

export default router;
</file>

<file path="genesis-apis/routes/comuna.routes.js">
import express from "express";
import {
  getComunaByCodigo
} from "../controllers/comuna.controller.js";

const router = express.Router();

// Obtener comuna por código
router.get("/:codigo", getComunaByCodigo);

export default router;
</file>

<file path="genesis-apis/routes/region.routes.js">
import express from "express";
import {
  getRegiones,
  getComunasByRegion,
  getRegionByCodigoComuna
} from "../controllers/region.controller.js";

const router = express.Router();

// Lista de regiones
router.get("/", getRegiones);
// Comunas por región
router.get("/:region/comunas", getComunasByRegion);
// región por código de comuna
router.get("/comuna/:codigo", getRegionByCodigoComuna);

export default router;
</file>

<file path="genesis-apis/.npmrc">
strict-peer-dependencies=true
minimum-release-age=1440
</file>

<file path="genesis-app-web/public/style/add-select.css">
/* src/components/common/AddSelectCircle.css */

.add-select-circle {
  position: relative;
  width: 34px;
  height: 34px;
}

.add-select-circle__button {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 2px dashed #6c757d;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: bold;
  color: #6c757d;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  background-color: #fff;
}

.add-select-circle__button:hover {
  background-color: #f8f9fa;
  border-color: #0d6efd;
  color: #0d6efd;
  transform: scale(1.05);
}

.add-select-circle__select {
  position: absolute;
  inset: 0;
  opacity: 0;
  cursor: pointer;
}
</file>

<file path="genesis-app-web/public/style/ToggleSwitch.css">
.toggle-switch {
  position: relative;
  display: inline-block;
  width: 70px;
  height: 32px;
}

.toggle-switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  inset: 0;
  background-color: #dc3545; /* rojo apagado */
  border-radius: 50px;
  transition: background-color 0.25s;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 8px;
  font-size: 12px;
  font-weight: 600;
  color: white;
}

.slider::before {
  content: "";
  position: absolute;
  height: 26px;
  width: 26px;
  left: 3px;
  bottom: 3px;
  background-color: white;
  border-radius: 50%;
  transition: transform 0.25s;
}

.toggle-switch input:checked + .slider {
  background-color: #198754; /* verde encendido */
}

.toggle-switch input:checked + .slider::before {
  transform: translateX(38px);
}

.label {
  z-index: 1;
  pointer-events: none;
}

.label.on {
  opacity: 0;
}

.toggle-switch input:checked + .slider .label.on {
  opacity: 1;
}

.toggle-switch input:checked + .slider .label.off {
  opacity: 0;
}
</file>

<file path="genesis-app-web/src/assets/dias.json">
[
  { "numero": 1, "nombre": "Lunes", "abreviacion": "LUN" },
  { "numero": 2, "nombre": "Martes", "abreviacion": "MAR" },
  { "numero": 3, "nombre": "Miércoles", "abreviacion": "MIE" },
  { "numero": 4, "nombre": "Jueves", "abreviacion": "JUE" },
  { "numero": 5, "nombre": "Viernes", "abreviacion": "VIE" },
  { "numero": 6, "nombre": "Sábado", "abreviacion": "SAB" },
  { "numero": 7, "nombre": "Domingo", "abreviacion": "DOM" }
]
</file>

<file path="genesis-app-web/src/assets/meses.json">
[
  { "numero": 1, "nombre": "Enero", "abreviacion": "ENE" },
  { "numero": 2, "nombre": "Febrero", "abreviacion": "FEB" },
  { "numero": 3, "nombre": "Marzo", "abreviacion": "MAR" },
  { "numero": 4, "nombre": "Abril", "abreviacion": "ABR" },
  { "numero": 5, "nombre": "Mayo", "abreviacion": "MAY" },
  { "numero": 6, "nombre": "Junio", "abreviacion": "JUN" },
  { "numero": 7, "nombre": "Julio", "abreviacion": "JUL" },
  { "numero": 8, "nombre": "Agosto", "abreviacion": "AGO" },
  { "numero": 9, "nombre": "Septiembre", "abreviacion": "SEP" },
  { "numero": 10, "nombre": "Octubre", "abreviacion": "OCT" },
  { "numero": 11, "nombre": "Noviembre", "abreviacion": "NOV" },
  { "numero": 12, "nombre": "Diciembre", "abreviacion": "DIC" }
]
</file>

<file path="genesis-app-web/src/components/cobros/CobrosPendientesPanel.jsx">
import { useState, useEffect } from "react";
import { getCobrosPendientes } from "../../utils/apis/api-app/get";
import { nombreMes, formatearMonto, formatearFecha, diasHasta } from "../../utils/format";

export default function CobrosPendientesPanel() {
  const [data, setData] = useState({ cobros: [], cantidad: 0, total_deuda: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const result = await getCobrosPendientes();
      setData(result);
      setLoading(false);
    })();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" />
      </div>
    );
  }

  if (data.cantidad === 0) {
    return (
      <div className="alert alert-success d-flex align-items-center">
        <i className="bi bi-check-circle-fill fs-4 me-2"></i>
        <div>
          <strong>Estás al día.</strong> No tienes cobros pendientes.
        </div>
      </div>
    );
  }

  const hayVencidos = data.cobros.some((c) => c.estado === "vencido");

  return (
    <>
      <div className={`card mb-4 ${hayVencidos ? "border-danger" : "border-warning"}`}>
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
            <div>
              <small className="text-muted text-uppercase fw-semibold">Total adeudado</small>
              <h2 className={`mb-0 ${hayVencidos ? "text-danger" : "text-warning"}`}>
                {formatearMonto(data.total_deuda)}
              </h2>
            </div>
            <div className="text-end">
              <span className={`badge fs-6 ${hayVencidos ? "bg-danger" : "bg-warning text-dark"}`}>
                {data.cantidad} cobro{data.cantidad !== 1 ? "s" : ""} pendiente{data.cantidad !== 1 ? "s" : ""}
              </span>
              {hayVencidos && (
                <div className="text-danger small mt-1">
                  <i className="bi bi-exclamation-triangle-fill me-1"></i>
                  Tu cuenta podría suspenderse el próximo período
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th>Período</th>
              <th className="text-end">Subtotal</th>
              <th className="text-end">IVA</th>
              <th className="text-end">Total</th>
              <th>Vence</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {data.cobros.map((c) => {
              const dias = diasHasta(c.fecha_vence);
              return (
                <tr key={c.id_cobro}>
                  <td><strong>{nombreMes(c.mes)}</strong> {c.anio}</td>
                  <td className="text-end">{formatearMonto(c.subtotal)}</td>
                  <td className="text-end text-muted">
                    {formatearMonto(c.iva_monto)}
                    <small className="d-block text-muted">({c.iva_porcentaje}%)</small>
                  </td>
                  <td className="text-end fw-bold">{formatearMonto(c.total_cobro)}</td>
                  <td>
                    {formatearFecha(c.fecha_vence)}
                    {c.estado === "pendiente" && dias !== null && (
                      <small className="d-block text-muted">
                        en {dias} día{dias !== 1 ? "s" : ""}
                      </small>
                    )}
                    {c.estado === "vencido" && dias !== null && (
                      <small className="d-block text-danger">
                        hace {Math.abs(dias)} día{Math.abs(dias) !== 1 ? "s" : ""}
                      </small>
                    )}
                  </td>
                  <td>
                    {c.estado === "vencido" ? (
                      <span className="badge bg-danger">Vencido</span>
                    ) : (
                      <span className="badge bg-warning text-dark">Pendiente</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
</file>

<file path="genesis-app-web/src/components/cobros/HistorialCobrosPanel.jsx">
import { useState, useEffect, useMemo } from "react";
import { getHistorialCobros } from "../../utils/apis/api-app/get";
import { nombreMes, formatearMonto, formatearFecha } from "../../utils/format";

export default function HistorialCobrosPanel() {
  const [cobros, setCobros]         = useState([]);
  const [loading, setLoading]       = useState(true);
  const [filtroAnio, setFiltroAnio] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("");

  useEffect(() => {
    (async () => {
      setLoading(true);
      const data = await getHistorialCobros();
      setCobros(data);
      setLoading(false);
    })();
  }, []);

  const aniosDisponibles = useMemo(
    () => [...new Set(cobros.map((c) => c.anio))].sort((a, b) => b - a),
    [cobros]
  );

  const cobrosFiltrados = useMemo(() => {
    return cobros.filter((c) => {
      if (filtroAnio   && c.anio   !== Number(filtroAnio)) return false;
      if (filtroEstado && c.estado !== filtroEstado)       return false;
      return true;
    });
  }, [cobros, filtroAnio, filtroEstado]);

  const totales = useMemo(() => {
    return cobrosFiltrados.reduce(
      (acc, c) => {
        acc.total += Number(c.total_cobro);
        if (c.estado === "pagado") acc.pagado += Number(c.total_cobro);
        return acc;
      },
      { total: 0, pagado: 0 }
    );
  }, [cobrosFiltrados]);

  const badgeEstado = (estado) => {
    if (estado === "pagado")  return <span className="badge bg-success">Pagado</span>;
    if (estado === "vencido") return <span className="badge bg-danger">Vencido</span>;
    return <span className="badge bg-warning text-dark">Pendiente</span>;
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" />
      </div>
    );
  }

  if (cobros.length === 0) {
    return (
      <div className="alert alert-info">
        <i className="bi bi-info-circle me-2"></i>
        Aún no hay cobros registrados.
      </div>
    );
  }

  return (
    <>
      {/* Filtros */}
      <div className="row g-2 mb-3">
        <div className="col-md-3">
          <label className="form-label small text-muted mb-1">Año</label>
          <select
            className="form-select"
            value={filtroAnio}
            onChange={(e) => setFiltroAnio(e.target.value)}
          >
            <option value="">Todos los años</option>
            {aniosDisponibles.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </div>
        <div className="col-md-3">
          <label className="form-label small text-muted mb-1">Estado</label>
          <select
            className="form-select"
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value)}
          >
            <option value="">Todos los estados</option>
            <option value="pagado">Pagado</option>
            <option value="pendiente">Pendiente</option>
            <option value="vencido">Vencido</option>
          </select>
        </div>
        <div className="col-md-6 d-flex align-items-end justify-content-end">
          <small className="text-muted">
            Mostrando {cobrosFiltrados.length} de {cobros.length} cobros — Total {formatearMonto(totales.total)}
          </small>
        </div>
      </div>

      {/* Tabla */}
      <div className="table-responsive">
        <table className="table table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th>Período</th>
              <th>Generado</th>
              <th className="text-end">Subtotal</th>
              <th className="text-end">Desc.</th>
              <th className="text-end">IVA</th>
              <th className="text-end">Total</th>
              <th>Pagado</th>
              <th>Método</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {cobrosFiltrados.map((c) => (
              <tr key={c.id_cobro}>
                <td><strong>{nombreMes(c.mes)}</strong> {c.anio}</td>
                <td>{formatearFecha(c.generado_en)}</td>
                <td className="text-end">{formatearMonto(c.subtotal)}</td>
                <td className="text-end text-muted">
                  {Number(c.descuento) > 0 ? `−${formatearMonto(c.descuento)}` : "—"}
                </td>
                <td className="text-end text-muted">{formatearMonto(c.iva_monto)}</td>
                <td className="text-end fw-bold">{formatearMonto(c.total_cobro)}</td>
                <td>{formatearFecha(c.fecha_pago)}</td>
                <td className="text-capitalize">
                  {c.TipoPago?.tipo_pago ?? <span className="text-muted">—</span>}
                </td>
                <td>{badgeEstado(c.estado)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
</file>

<file path="genesis-app-web/src/components/cuentas/BadgeTipo.jsx">
const BadgeTipo = ({ tipo }) => {
  const mapa = {
    admin:      { bg: "bg-danger",  texto: "Admin" },
    supervisor: { bg: "bg-primary", texto: "Supervisor" },
  };
  const cfg = mapa[tipo?.toLowerCase()] ?? { bg: "bg-secondary", texto: tipo ?? "—" };
  return <span className={`badge ${cfg.bg}`}>{cfg.texto}</span>;
};

export default BadgeTipo;
</file>

<file path="genesis-app-web/src/components/cuentas/ModalEditarCuenta.jsx">
import { useState } from "react";
import Alerts from "../Alerts.jsx";
import { patchSucursalCuenta } from "../../utils/apis/api-app/put.js";

const ModalEditarCuenta = ({ cuenta, sucursales = [], onGuardado, onCancelar }) => {
  const sucursalActualId = cuenta.sucursales?.[0]?.id_sucursal ?? "";

  const [idSucursal, setIdSucursal] = useState(sucursalActualId);
  const [guardando,  setGuardando]  = useState(false);
  const [alerta,     setAlerta]     = useState(null);

  const handleGuardar = async () => {
    if (!idSucursal) {
      setAlerta({ tipo: "danger", mensaje: "Debe seleccionar una sucursal" });
      return;
    }

    const idNum = parseInt(idSucursal, 10);
    if (idNum === sucursalActualId) {
      onCancelar(); // sin cambios, cerrar
      return;
    }

    setGuardando(true);
    setAlerta(null);
    try {
      await patchSucursalCuenta(cuenta.id_cuenta, { id_sucursal: idNum });
      const sucursalNueva = sucursales.find((s) => s.id_sucursal === idNum);
      onGuardado(cuenta.id_cuenta, sucursalNueva);
    } catch (err) {
      setAlerta({ tipo: "danger", mensaje: err.message });
    } finally {
      setGuardando(false);
    }
  };

  return (
    <>
      <div className="modal-backdrop fade show" />
      <div
        className="modal fade show d-block"
        tabIndex="-1"
        style={{ overflowY: "auto" }}
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header bg-warning bg-opacity-10">
              <h5 className="modal-title">
                <i className="bi bi-pencil me-2 text-warning"></i>
                Cambiar sucursal
              </h5>
              <button
                type="button"
                className="btn-close"
                onClick={onCancelar}
                disabled={guardando}
              />
            </div>

            <div className="modal-body">
              {alerta && (
                <Alerts
                  tipo={alerta.tipo}
                  mensaje={alerta.mensaje}
                  onClose={() => setAlerta(null)}
                />
              )}

              <p className="text-muted small mb-3">
                Sucursal asignada a <strong>{cuenta.nombre} {cuenta.apellido}</strong>
              </p>

              <div className="mb-2">
                <strong>Sucursal: <span className="text-danger">*</span></strong>
                <select
                  className="form-select form-select-sm mt-1"
                  value={idSucursal}
                  onChange={(e) => setIdSucursal(e.target.value)}
                  disabled={guardando}
                >
                  <option value="">Seleccione una sucursal</option>
                  {sucursales.map((s) => (
                    <option key={s.id_sucursal} value={s.id_sucursal}>
                      {s.nombre}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="modal-footer">
              <button
                className="btn btn-outline-secondary btn-sm"
                onClick={onCancelar}
                disabled={guardando}
              >
                <i className="bi bi-x-circle me-1"></i> Cancelar
              </button>
              <button
                className="btn btn-warning btn-sm"
                onClick={handleGuardar}
                disabled={guardando}
              >
                <i className="bi bi-save me-1"></i>
                {guardando ? "Guardando..." : "Guardar"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ModalEditarCuenta;
</file>

<file path="genesis-app-web/src/components/cuentas/ModalEliminarCuenta.jsx">
import { useState } from "react";
import Alerts from "../Alerts.jsx";
import { deleteCuenta } from "../../utils/apis/api-app/delete.js";

const ModalEliminarCuenta = ({ cuenta, onEliminado, onCancelar }) => {
  const [borrando, setBorrando] = useState(false);
  const [alerta,   setAlerta]   = useState(null);

  const handleConfirmar = async () => {
    setBorrando(true);
    setAlerta(null);
    try {
      await deleteCuenta(cuenta.id_cuenta);
      onEliminado(cuenta.id_cuenta);
    } catch (err) {
      setAlerta({ tipo: "danger", mensaje: err.message });
    } finally {
      setBorrando(false);
    }
  };

  return (
    <>
      <div className="modal-backdrop fade show" />
      <div
        className="modal fade show d-block"
        tabIndex="-1"
        style={{ overflowY: "auto" }}
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header bg-danger bg-opacity-10">
              <h5 className="modal-title">
                <i className="bi bi-trash me-2 text-danger"></i>
                Eliminar cuenta
              </h5>
              <button
                type="button"
                className="btn-close"
                onClick={onCancelar}
                disabled={borrando}
              />
            </div>

            <div className="modal-body">
              {alerta && (
                <Alerts
                  tipo={alerta.tipo}
                  mensaje={alerta.mensaje}
                  onClose={() => setAlerta(null)}
                />
              )}

              {!alerta && (
                <div className="alert alert-warning d-flex align-items-start gap-2 mb-0">
                  <i className="bi bi-exclamation-triangle-fill fs-5 mt-1"></i>
                  <div>
                    <strong>¿Eliminar la cuenta de {cuenta.nombre} {cuenta.apellido}?</strong>
                    <div className="small mt-1">
                      Esta acción no se puede deshacer. Se eliminarán también las asignaciones de sucursales.
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="modal-footer">
              <button
                className="btn btn-outline-secondary btn-sm"
                onClick={onCancelar}
                disabled={borrando}
              >
                <i className="bi bi-x-circle me-1"></i> {alerta ? "Cerrar" : "Cancelar"}
              </button>
              {!alerta && (
                <button
                  className="btn btn-danger btn-sm"
                  onClick={handleConfirmar}
                  disabled={borrando}
                >
                  <i className="bi bi-trash me-1"></i>
                  {borrando ? "Eliminando..." : "Confirmar eliminación"}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ModalEliminarCuenta;
</file>

<file path="genesis-app-web/src/components/cuentas/SucursalesDots.jsx">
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
</file>

<file path="genesis-app-web/src/components/dashboard/GraficoAtraso.jsx">
import React from "react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import Panel from "./Panel";
import { labelMes, ordenarMes } from "./helpers";

function GraficoAtraso({ data }) {
  const chartData = [...(data || [])].sort(ordenarMes).map(d => ({
    mes: labelMes(d.anio, d.mes),
    "Atraso entrada": d.min_entrada,
    "Salida anticipada": d.min_salida,
  }));

  return (
    <Panel titulo="Minutos de atraso por mes">
      {chartData.length === 0 ? <p className="text-muted mb-0">Sin datos.</p> : (
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="mes" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="Atraso entrada" stroke="#0d6efd" strokeWidth={2} />
            <Line type="monotone" dataKey="Salida anticipada" stroke="#dc3545" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      )}
    </Panel>
  );
}

export default GraficoAtraso;
</file>

<file path="genesis-app-web/src/components/dashboard/GraficoAusentismo.jsx">
import React from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import Panel from "./Panel";
import { labelMes, ordenarMes } from "./helpers";

function GraficoAusentismo({ data }) {
  const chartData = [...(data || [])].sort(ordenarMes).map(d => ({
    mes: labelMes(d.anio, d.mes),
    Ausencias: d.ausencias,
  }));

  return (
    <Panel titulo="Ausencias por mes">
      {chartData.length === 0 ? <p className="text-muted mb-0">Sin datos.</p> : (
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="mes" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="Ausencias" fill="#ffc107" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </Panel>
  );
}

export default GraficoAusentismo;
</file>

<file path="genesis-app-web/src/components/dashboard/GraficoCargaFuncion.jsx">
import React from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import Panel from "./Panel";

function GraficoCargaFuncion({ data }) {
  const chartData = [...(data || [])]
    .sort((a, b) => b.total_horas - a.total_horas)
    .map(d => ({ funcion: d.funcion, Horas: d.total_horas }));

  return (
    <Panel titulo="Carga horaria por función (mes actual)">
      {chartData.length === 0 ? <p className="text-muted mb-0">Sin datos.</p> : (
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={chartData} layout="vertical" margin={{ left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" unit="h" />
            <YAxis type="category" dataKey="funcion" width={90} />
            <Tooltip formatter={(v) => `${v} h`} />
            <Bar dataKey="Horas" fill="#0d6efd" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </Panel>
  );
}

export default GraficoCargaFuncion;
</file>

<file path="genesis-app-web/src/components/dashboard/GraficoComparativa.jsx">
import React from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import Panel from "./Panel";

function GraficoComparativa({ data }) {
  const chartData = (data || []).map(d => ({
    sucursal: d.sucursal,
    "Prom. entrada": d.prom_min_entrada,
    "Prom. salida": d.prom_min_salida,
  }));

  return (
    <Panel titulo="Comparativa entre sucursales (atraso promedio por marca, min)">
      {chartData.length === 0 ? <p className="text-muted mb-0">Sin datos.</p> : (
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="sucursal" />
            <YAxis unit="m" />
            <Tooltip formatter={(v) => `${v} min`} />
            <Legend />
            <Bar dataKey="Prom. entrada" fill="#0d6efd" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Prom. salida" fill="#dc3545" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </Panel>
  );
}

export default GraficoComparativa;
</file>

<file path="genesis-app-web/src/components/dashboard/GraficoPuntualidad.jsx">
import React from "react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import Panel from "./Panel";
import { labelMes, ordenarMes } from "./helpers";

function GraficoPuntualidad({ data }) {
  const chartData = [...(data || [])].sort(ordenarMes).map(d => ({
    mes: labelMes(d.anio, d.mes),
    Puntualidad: d.pct_puntualidad,
  }));

  return (
    <Panel titulo="% de puntualidad por mes">
      {chartData.length === 0 ? <p className="text-muted mb-0">Sin datos.</p> : (
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="mes" />
            <YAxis domain={[0, 100]} unit="%" />
            <Tooltip formatter={(v) => `${v}%`} />
            <Line type="monotone" dataKey="Puntualidad" stroke="#198754" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      )}
    </Panel>
  );
}

export default GraficoPuntualidad;
</file>

<file path="genesis-app-web/src/components/dashboard/helpers.js">
export const MESES = ["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"];
export const DIAS = ["","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"];

export const labelMes = (anio, mes) => `${MESES[mes - 1]} ${String(anio).slice(2)}`;
export const ordenarMes = (a, b) => (a.anio - b.anio) || (a.mes - b.mes);
export const ultimoMes = (arr) =>
  [...(arr || [])].sort((a, b) => (b.anio * 100 + b.mes) - (a.anio * 100 + a.mes))[0] || null;
</file>

<file path="genesis-app-web/src/components/dashboard/KpiResumen.jsx">
import React from "react";
import { ultimoMes } from "./helpers";

function KpiResumen({ totalAtraso, ausentismo, puntualidad, marcasSinHorario }) {
  const ta = ultimoMes(totalAtraso);
  const au = ultimoMes(ausentismo);
  const pu = ultimoMes(puntualidad);
  const ms = ultimoMes(marcasSinHorario);

  const kpis = [
    { label: "Atraso total (mes)", valor: ta ? `${ta.min_total} min` : "—", icon: "bi-clock-history", color: "text-danger" },
    { label: "Puntualidad", valor: pu ? `${pu.pct_puntualidad}%` : "—", icon: "bi-check-circle", color: "text-success" },
    { label: "Ausencias (mes)", valor: au ? au.ausencias : "—", icon: "bi-person-x", color: "text-warning" },
    { label: "Marcas sin horario", valor: ms ? ms.marcas : "—", icon: "bi-question-circle", color: "text-secondary" },
  ];

  return (
    <div className="row g-3">
      {kpis.map((k, i) => (
        <div className="col-6 col-lg-3" key={i}>
          <div className="card shadow-sm h-100">
            <div className="card-body d-flex align-items-center gap-3">
              <i className={`bi ${k.icon} fs-2 ${k.color}`}></i>
              <div>
                <div className="text-muted small">{k.label}</div>
                <div className="fs-4 fw-bold">{k.valor}</div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default KpiResumen;
</file>

<file path="genesis-app-web/src/components/dashboard/Panel.jsx">
import React from "react";

function Panel({ titulo, children }) {
  return (
    <div className="card shadow-sm h-100">
      <div className="card-header bg-white fw-semibold">{titulo}</div>
      <div className="card-body">{children}</div>
    </div>
  );
}

export default Panel;
</file>

<file path="genesis-app-web/src/components/dashboard/TablaTop.jsx">
import React from "react";
import Panel from "./Panel";
import { ultimoMes } from "./helpers";

function TablaTop({ titulo, grupos, tipo }) {
  const filas = ultimoMes(grupos)?.top || [];

  return (
    <Panel titulo={titulo}>
      {filas.length === 0 ? <p className="text-muted mb-0">Sin datos.</p> : (
        <table className="table table-sm align-middle mb-0">
          <thead>
            <tr>
              <th>#</th>
              <th>Empleado</th>
              {tipo === "atraso" ? (
                <><th className="text-end">Entrada</th><th className="text-end">Salida</th><th className="text-end">Total</th></>
              ) : (
                <><th className="text-end">Atraso</th><th className="text-end">Marcas</th></>
              )}
            </tr>
          </thead>
          <tbody>
            {filas.map((f, i) => (
              <tr key={f.id_empleado}>
                <td>{i + 1}</td>
                <td>{f.empleado}</td>
                {tipo === "atraso" ? (
                  <>
                    <td className="text-end">{f.min_entrada}m</td>
                    <td className="text-end">{f.min_salida}m</td>
                    <td className="text-end fw-bold text-danger">{f.min_total}m</td>
                  </>
                ) : (
                  <>
                    <td className="text-end fw-bold text-success">{f.min_atraso}m</td>
                    <td className="text-end">{f.marcas}</td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Panel>
  );
}

export default TablaTop;
</file>

<file path="genesis-app-web/src/components/dashboard/TablaTurnosRepetidos.jsx">
import React from "react";
import Panel from "./Panel";
import { DIAS } from "./helpers";

function TablaTurnosRepetidos({ data }) {
  const ordenado = [...(data || [])].sort(
    (a, b) => a.dia_semana - b.dia_semana || b.cantidad - a.cantidad
  );

  return (
    <Panel titulo="Turnos repetidos por día (mes actual)">
      {ordenado.length === 0 ? <p className="text-muted mb-0">Sin datos.</p> : (
        <div className="table-responsive">
          <table className="table table-sm align-middle mb-0">
            <thead>
              <tr>
                <th>Día</th>
                <th>Turno</th>
                <th className="text-end">Cantidad</th>
              </tr>
            </thead>
            <tbody>
              {ordenado.map((r, i) => (
                <tr key={i}>
                  <td>{DIAS[r.dia_semana]}</td>
                  <td>{r.entrada} – {r.salida}</td>
                  <td className="text-end">
                    <span className="badge bg-primary rounded-pill">{r.cantidad}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Panel>
  );
}

export default TablaTurnosRepetidos;
</file>

<file path="genesis-app-web/src/components/login/LoginShowcase.jsx">
import React, { useEffect, useState } from "react";
import contenido from "../../assets/home.json";

const LoginShowcase = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (contenido.length === 0) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % contenido.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  if (contenido.length === 0) return null;

  return (
    <div
      className="h-100 position-relative overflow-hidden"
      style={{
        minHeight: "100vh",
      }}
    >
      {/* Imagen */}
      <img
        src={contenido[index].imagen}
        alt="Informacion"
        className="w-100 h-100 object-fit-cover position-absolute top-0 start-0"
        style={{
          filter: "brightness(0.55)",
          transition: "all 0.8s ease",
        }}
      />

      {/* Overlay */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          background:
            "linear-gradient(135deg, rgba(13,110,253,0.35), rgba(0,0,0,0.6))",
        }}
      ></div>

      {/* Contenido */}
      <div className="position-relative h-100 d-flex align-items-center justify-content-center p-5 text-white">
        <div style={{ maxWidth: "600px" }}>
          <h1
            className="fw-bold mb-4"
            style={{
                fontSize: "3rem",
                lineHeight: "1.1",
            }}
            >
            {contenido[index].titulo}
            </h1>

          <p
            className="fs-5"
            style={{
              lineHeight: "1.8",
            }}
          >
            {contenido[index].texto}
          </p>

          {/* Indicadores */}
          <div className="d-flex gap-2 mt-4">
            {contenido.map((_, i) => (
              <div
                key={i}
                style={{
                  width: i === index ? "32px" : "10px",
                  height: "10px",
                  borderRadius: "999px",
                  background: i === index ? "white" : "rgba(255,255,255,0.4)",
                  transition: "all .3s ease",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginShowcase;
</file>

<file path="genesis-app-web/src/components/login/OtpInput.jsx">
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
      <div className="d-flex justify-content-center align-items-center">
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
                width: "44px",
                height: "56px",
                fontSize: "1.6rem",
                fontFamily: "monospace",
                textTransform: "uppercase",
              }}
            />
            {i < length - 1 && (
              <span
                className="text-muted fw-bold mx-1"
                style={{
                  fontSize: "1.4rem",
                  userSelect: "none",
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
</file>

<file path="genesis-app-web/src/components/registrar_horas_huellero/ModalConfirmarReemplazo.jsx">
// src/components/registrar_horas_huellero/ModalConfirmarReemplazo.jsx
import React from "react";

function ModalConfirmarReemplazo({ fechas = [], onConfirmar, onCancelar, cargando }) {
  const total = fechas.length;
  const fechaInicio = fechas[0];
  const fechaFin = fechas[fechas.length - 1];

  return (
    <>
      <div className="modal show d-block" tabIndex="-1" role="dialog">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">
                <i className="bi bi-exclamation-triangle-fill text-warning me-2"></i>
                Ya existen registros en este rango
              </h5>
              <button
                type="button"
                className="btn-close"
                onClick={onCancelar}
                disabled={cargando}
              ></button>
            </div>
            <div className="modal-body">
              <p>
                Hay registros previos del huellero en <strong>{total}</strong>{" "}
                {total === 1 ? "fecha" : "fechas"} dentro del rango{" "}
                <strong>{fechaInicio}</strong> a <strong>{fechaFin}</strong>.
              </p>
              <p className="mb-2">
                Si continuás, esos registros previos se{" "}
                <strong>eliminarán y se reemplazarán</strong> por los del archivo
                que estás subiendo.
              </p>
              <details>
                <summary className="text-secondary" style={{ cursor: "pointer" }}>
                  Ver fechas afectadas
                </summary>
                <div className="mt-2" style={{ maxHeight: "150px", overflowY: "auto" }}>
                  <ul className="mb-0 small">
                    {fechas.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>
              </details>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onCancelar}
                disabled={cargando}
              >
                Cancelar
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={onConfirmar}
                disabled={cargando}
              >
                {cargando ? "Procesando..." : "Reemplazar registros"}
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop show"></div>
    </>
  );
}

export default ModalConfirmarReemplazo;
</file>

<file path="genesis-app-web/src/components/registrar_horas_huellero/VisorRegistros.jsx">
// src/components/registrar_horas_huellero/VisorRegistros.jsx
import React, { useEffect, useMemo, useState } from "react";
import { getRegistrosHuelleroPorRango } from "../../utils/apis/api-app/get";
import mesesJson from "../../assets/meses.json";

function nombreMes(mesKey) {
  const [anio, mes] = mesKey.split("-").map(Number);
  const info = mesesJson.find((m) => m.numero === mes);
  return `${info?.nombre || mes} ${anio}`;
}

function badgeTipo(tipo) {
  switch (tipo) {
    case "ENTRADA": return "bg-success";
    case "SALIDA": return "bg-primary";
    case "SIN_HORARIO": return "bg-warning text-dark";
    case "SIN MARCA": return "bg-danger";
    default: return "bg-secondary";
  }
}

function VisorRegistros({ idSucursal, recargarToken }) {
  const [data, setData] = useState(null);
  const [mesSel, setMesSel] = useState(null);
  const [empSel, setEmpSel] = useState(null);
  const [tablaAbierta, setTablaAbierta] = useState(true);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  const { desde, hasta, mesActualKey } = useMemo(() => {
    const hoy = new Date();
    const base = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
    const ini = new Date(base); ini.setMonth(base.getMonth() - 3);
    const fin = new Date(base); fin.setMonth(base.getMonth() + 3);
    const fmt = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    return { desde: fmt(ini), hasta: fmt(fin), mesActualKey: fmt(base) };
  }, []);

  useEffect(() => {
    if (!idSucursal) return;
    const cargar = async () => {
      setCargando(true);
      setError(null);
      try {
        const res = await getRegistrosHuelleroPorRango(idSucursal, desde, hasta);
        setData(res);
        setMesSel(mesActualKey);
        setEmpSel(res.empleados?.[0]?.id_empleado ?? null);
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };
    cargar();
  }, [idSucursal, desde, hasta, mesActualKey, recargarToken]);

  if (cargando) return <div className="alert alert-info mt-3">Cargando registros...</div>;
  if (error) return <div className="alert alert-danger mt-3">{error}</div>;
  if (!data) return null;

  const empleado = data.empleados.find((e) => e.id_empleado === empSel);
  const datosMes = empleado?.meses?.[mesSel] || { registros: [], horarios: [] };

  const horarioPorFecha = new Map();
  datosMes.horarios.forEach((h) => horarioPorFecha.set(h.fecha, h));
  const registrosPorFecha = new Map();
  datosMes.registros.forEach((r) => {
    const arr = registrosPorFecha.get(r.fecha) || [];
    arr.push(r);
    registrosPorFecha.set(r.fecha, arr);
  });
  const fechas = [...new Set([...horarioPorFecha.keys(), ...registrosPorFecha.keys()])].sort();

  const filas = [];
  for (const fecha of fechas) {
    const h = horarioPorFecha.get(fecha);
    const regs = registrosPorFecha.get(fecha) || [];
    const turno = h ? `${h.hora_entrada} - ${h.hora_salida}` : "—";
    if (regs.length === 0) {
      filas.push({ fecha, turno, hora: "—", tipo: "SIN MARCA", retraso: "—" });
    } else {
      regs.forEach((r) => {
        const retraso = r.retraso && r.retraso !== "00:00:00" ? r.retraso : "—";
        filas.push({ fecha, turno, hora: r.hora, tipo: r.tipo, retraso });
      });
    }
  }

  return (
    <div className="mt-4">
      {/* Navegación de meses */}
      <nav>
        <ul className="pagination justify-content-center flex-wrap">
          {data.meses.map((mk) => (
            <li key={mk} className={`page-item ${mesSel === mk ? "active" : ""}`}>
              <button className="page-link" onClick={() => setMesSel(mk)}>
                {nombreMes(mk)}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Tabs de empleados diferenciados */}
      <div className="bg-light border rounded-3 p-2 my-3">
        <div className="text-muted small text-center mb-2">Empleados</div>
        <ul className="nav nav-pills flex-wrap justify-content-center gap-2 mb-0">
          {data.empleados.map((e) => (
            <li key={e.id_empleado} className="nav-item">
              <button
                className={`nav-link border ${
                  empSel === e.id_empleado ? "active" : "bg-white text-dark"
                }`}
                onClick={() => setEmpSel(e.id_empleado)}
              >
                {e.nombre}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Tabla en card colapsable (parte abierta) */}
      {empleado ? (
        <div className="card">
          <div
            className="card-header d-flex justify-content-between align-items-center"
            style={{ cursor: "pointer" }}
            onClick={() => setTablaAbierta((t) => !t)}
          >
            <span className="fw-semibold">
              {empleado.nombre} — {nombreMes(mesSel)}
            </span>
            <i className={`bi ${tablaAbierta ? "bi-chevron-up" : "bi-chevron-down"}`}></i>
          </div>

          {tablaAbierta && (
            <div className="card-body p-0">
              {filas.length === 0 ? (
                <div className="alert alert-secondary text-center m-3">
                  Sin registros ni horarios en {nombreMes(mesSel)}.
                </div>
              ) : (
                <table className="table table-striped mb-0">
                  <thead>
                    <tr>
                      <th>Fecha</th>
                      <th>Turno esperado</th>
                      <th>Hora marca</th>
                      <th>Tipo</th>
                      <th>Retraso</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filas.map((f, i) => (
                      <tr key={i}>
                        <td>{f.fecha}</td>
                        <td>{f.turno}</td>
                        <td>{f.hora}</td>
                        <td><span className={`badge ${badgeTipo(f.tipo)}`}>{f.tipo}</span></td>
                        <td>{f.retraso}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="alert alert-secondary text-center">No hay empleados en esta sucursal.</div>
      )}
    </div>
  );
}

export default VisorRegistros;
</file>

<file path="genesis-app-web/src/components/reglas_turno/DiaReglaCard.jsx">
import React, { useState, useEffect } from "react";
import { postReglasTurno } from "../../utils/apis/api-app/post";
import { patchReglaTurno } from "../../utils/apis/api-app/put";
import { deleteReglaTurno } from "../../utils/apis/api-app/delete";

function DiaReglaCard({ dia, regla, id_sucursal, id_tipo_turno, onRefresh }) {
  const [nombre, setNombre] = useState(regla?.nombre || "");
  const [horaEntrada, setHoraEntrada] = useState(regla?.hora_entrada?.slice(0, 5) || "");
  const [horaSalida, setHoraSalida] = useState(regla?.hora_salida?.slice(0, 5) || "");
  const [editando, setEditando] = useState(!regla);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");

  // sincroniza con cambios externos (refresh)
  useEffect(() => {
    setNombre(regla?.nombre || "");
    setHoraEntrada(regla?.hora_entrada?.slice(0, 5) || "");
    setHoraSalida(regla?.hora_salida?.slice(0, 5) || "");
    setEditando(!regla);
    setError("");
  }, [regla]);

  const validar = () => {
    if (!nombre.trim()) return "Ingresa un nombre";
    if (nombre.length > 20) return "Máximo 20 caracteres";
    if (!horaEntrada) return "Ingresa hora de entrada";
    if (!horaSalida) return "Ingresa hora de salida";
    if (horaEntrada === horaSalida) return "Las horas no pueden ser iguales";
    return "";
  };

  const handleGuardar = async () => {
    const err = validar();
    if (err) { setError(err); return; }
    setError("");
    setGuardando(true);
    try {
      if (regla) {
        await patchReglaTurno(regla.id_regla, {
          nombre: nombre.trim(),
          hora_entrada: horaEntrada,
          hora_salida: horaSalida,
        });
      } else {
        await postReglasTurno(id_sucursal, id_tipo_turno, [{
          dia_semana: dia.numero,
          nombre: nombre.trim(),
          hora_entrada: horaEntrada,
          hora_salida: horaSalida,
        }]);
      }
      await onRefresh();
    } catch (e) {
      setError(e.message || "Error al guardar");
    } finally {
      setGuardando(false);
    }
  };

  const handleEditar = () => {
    setEditando(true);
    setError("");
  };

  const handleBorrar = async () => {
    if (!regla) return;
    if (!window.confirm(`¿Borrar la regla del ${dia.nombre}?`)) return;
    setGuardando(true);
    try {
      await deleteReglaTurno(regla.id_regla);
      await onRefresh();
    } catch (e) {
      setError(e.message || "Error al borrar");
      setGuardando(false);
    }
  };

  const inputsDisabled = !editando || guardando;

  return (
    <div className="card">
      <div className="card-body py-2 px-3">
        <div className="row g-2 align-items-center">

          <div className="col-md-1 col-2 text-center">
            <span className="badge bg-secondary fs-6 w-100">{dia.abreviacion}</span>
          </div>

          <div className="col-md-3 col-10">
            <input
              type="text"
              className="form-control form-control-sm"
              placeholder="Nombre"
              maxLength={20}
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              disabled={inputsDisabled}
            />
          </div>

          <div className="col-md-2 col-6">
            <input
              type="time"
              className="form-control form-control-sm"
              value={horaEntrada}
              onChange={(e) => setHoraEntrada(e.target.value)}
              disabled={inputsDisabled}
            />
          </div>

          <div className="col-md-2 col-6">
            <input
              type="time"
              className="form-control form-control-sm"
              value={horaSalida}
              onChange={(e) => setHoraSalida(e.target.value)}
              disabled={inputsDisabled}
            />
          </div>

          <div className="col-md-4 col-12 d-flex gap-1 justify-content-end">
            <button
              className="btn btn-primary btn-sm"
              onClick={handleGuardar}
              disabled={!editando || guardando}
              title="Guardar"
            >
              <i className="bi bi-check-lg me-1" />Guardar
            </button>
            <button
              className="btn btn-outline-secondary btn-sm"
              onClick={handleEditar}
              disabled={editando || !regla || guardando}
              title="Editar"
            >
              <i className="bi bi-pencil me-1" />Editar
            </button>
            <button
              className="btn btn-outline-danger btn-sm"
              onClick={handleBorrar}
              disabled={!regla || guardando}
              title="Borrar"
            >
              <i className="bi bi-trash me-1" />Borrar
            </button>
          </div>
        </div>

        {error && <div className="text-danger small mt-1">{error}</div>}
      </div>
    </div>
  );
}

export default DiaReglaCard;
</file>

<file path="genesis-app-web/src/components/reglas_turno/TipoTurnoGroup.jsx">
import React from "react";
import dias from "../../assets/dias.json";
import DiaReglaCard from "./DiaReglaCard";

function TipoTurnoGroup({ tipoTurno, reglas, id_sucursal, onRefresh }) {
  // mapa dia_semana → regla
  const reglasPorDia = reglas.reduce((acc, r) => {
    acc[r.dia_semana] = r;
    return acc;
  }, {});

  return (
    <fieldset className="border rounded p-3 mb-4 bg-light">
      <legend className="float-none w-auto px-2 fs-5 fw-bold text-primary">
        {tipoTurno.tipo_turno}
      </legend>

      <div className="d-flex flex-column gap-2">
        {dias.map((d) => (
          <DiaReglaCard
            key={d.numero}
            dia={d}
            regla={reglasPorDia[d.numero] || null}
            id_sucursal={id_sucursal}
            id_tipo_turno={tipoTurno.id_tipo_turno}
            onRefresh={onRefresh}
          />
        ))}
      </div>
    </fieldset>
  );
}

export default TipoTurnoGroup;
</file>

<file path="genesis-app-web/src/components/sucursales/FormCrearSucursal.jsx">
import { useState, useEffect } from "react";
import Alerts from "../Alerts.jsx";
import PaletaColores from "./PaletaColores.jsx";
import { postSucursal } from "../../utils/apis/api-app/post.js";
import {
  getListaRegiones,
  getComunasPorRegion,
} from "../../utils/apis/regiones_comuna";

const FormCrearSucursal = ({ colores, onCreado, onCancelar }) => {
  const [alerta, setAlerta]       = useState(null);
  const [guardando, setGuardando] = useState(false);

  const [formData, setFormData] = useState({
    nombre:    "",
    id_color:  null,
    calle:     "",
    num:       "",
    dpto:      "",
    id_comuna: "",
  });

  const [regiones, setRegiones]         = useState([]);
  const [comunas, setComunas]           = useState([]);
  const [regionSeleccionada, setRegion] = useState("");

  useEffect(() => {
    const init = async () => {
      const regs = await getListaRegiones();
      setRegiones(regs || []);
    };
    init();
  }, []);

  const handleRegionChange = async (e) => {
    const region = e.target.value;
    setRegion(region);
    setFormData((prev) => ({ ...prev, id_comuna: "" }));
    const coms = await getComunasPorRegion(region);
    setComunas(coms || []);
  };

  const handleGuardar = async () => {
    if (!formData.nombre.trim()) {
      setAlerta({ tipo: "danger", mensaje: "El nombre es obligatorio" });
      return;
    }
    if (!formData.id_color) {
      setAlerta({ tipo: "danger", mensaje: "Debe seleccionar un color" });
      return;
    }
    if (!formData.calle || !formData.num || !formData.id_comuna) {
      setAlerta({ tipo: "danger", mensaje: "Calle, número y comuna son obligatorios" });
      return;
    }

    setGuardando(true);
    setAlerta(null);

    try {
      const nueva = await postSucursal({
        nombre:   formData.nombre,
        id_color: formData.id_color,
        direccion: {
          calle:     formData.calle,
          num:       formData.num,
          dpto:      formData.dpto || null,
          id_comuna: formData.id_comuna,
        },
      });

      // Enriquecer con Color completo para que TarjetaSucursal lo muestre sin recargar
      const colorCompleto = colores.find((c) => c.id_color === formData.id_color);
      onCreado({
        ...nueva,
        Color: colorCompleto ?? nueva.Color,
      });
    } catch (err) {
      setAlerta({ tipo: "danger", mensaje: err.message });
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="card shadow-sm mb-4 border-primary">
      <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
        <span className="fw-bold">
          <i className="bi bi-plus-circle me-2"></i> Nueva Sucursal
        </span>
        <button
          className="btn btn-sm btn-outline-light"
          onClick={onCancelar}
        >
          <i className="bi bi-x-lg"></i>
        </button>
      </div>

      <div className="card-body">
        {alerta && (
          <Alerts tipo={alerta.tipo} mensaje={alerta.mensaje} onClose={() => setAlerta(null)} />
        )}

        {/* Nombre */}
        <div className="mb-3">
          <strong>Nombre: <span className="text-danger">*</span></strong>
          <input
            className="form-control form-control-sm mt-1"
            placeholder="Ej: San Bernardo"
            value={formData.nombre}
            onChange={(e) => setFormData((p) => ({ ...p, nombre: e.target.value }))}
          />
        </div>

        {/* Paleta */}
        <div className="mb-3">
          <PaletaColores
            colores={colores}
            colorSeleccionado={formData.id_color}
            onChange={(id) => setFormData((p) => ({ ...p, id_color: id }))}
          />
        </div>

        {/* Dirección */}
        <div className="mb-2">
          <strong>Dirección:</strong>
        </div>

        <div className="row mb-2">
          <div className="col-md-6">
            <small>Calle <span className="text-danger">*</span></small>
            <input
              className="form-control form-control-sm"
              value={formData.calle}
              onChange={(e) => setFormData((p) => ({ ...p, calle: e.target.value }))}
            />
          </div>
          <div className="col-md-3">
            <small>Número <span className="text-danger">*</span></small>
            <input
              className="form-control form-control-sm"
              value={formData.num}
              onChange={(e) => setFormData((p) => ({ ...p, num: e.target.value }))}
            />
          </div>
          <div className="col-md-3">
            <small>Dpto.</small>
            <input
              className="form-control form-control-sm"
              value={formData.dpto}
              onChange={(e) => setFormData((p) => ({ ...p, dpto: e.target.value }))}
            />
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-md-6">
            <small>Región <span className="text-danger">*</span></small>
            <select
              className="form-select form-select-sm"
              value={regionSeleccionada}
              onChange={handleRegionChange}
            >
              <option value="">Seleccione región</option>
              {regiones.map((r) => (
                <option key={r.region_number} value={r.region}>
                  {r.region_number} - {r.region}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-6">
            <small>Comuna <span className="text-danger">*</span></small>
            <select
              className="form-select form-select-sm"
              value={formData.id_comuna}
              onChange={(e) => setFormData((p) => ({ ...p, id_comuna: e.target.value }))}
              disabled={!regionSeleccionada}
            >
              <option value="">Seleccione comuna</option>
              {comunas.map((c) => (
                <option key={c.code} value={c.code}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="d-flex justify-content-end gap-2">
          <button className="btn btn-outline-secondary btn-sm" onClick={onCancelar}>
            <i className="bi bi-x-circle me-1"></i> Cancelar
          </button>
          <button
            className="btn btn-primary btn-sm"
            onClick={handleGuardar}
            disabled={guardando}
          >
            <i className="bi bi-plus-circle me-1"></i>
            {guardando ? "Creando..." : "Crear Sucursal"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FormCrearSucursal;
</file>

<file path="genesis-app-web/src/components/sucursales/FormEditarSucursal.jsx">
import { useState, useEffect } from "react";
import Alerts from "../Alerts.jsx";
import PaletaColores from "./PaletaColores.jsx";
import { putSucursal } from "../../utils/apis/api-app/put.js";
import {
  getListaRegiones,
  getComunasPorRegion,
  getNombreComuna,
  getRegionPorCodigoComuna,
} from "../../utils/apis/regiones_comuna";

const FormEditarSucursal = ({ sucursal, colores, onGuardado, onCancelar }) => {
  const [alerta, setAlerta]   = useState(null);
  const [guardando, setGuardando] = useState(false);

  const [formData, setFormData] = useState({
    nombre:    sucursal.nombre,
    id_color:  sucursal.Color ? colores.find((c) => c.codigo_css === sucursal.Color.codigo_css)?.id_color ?? null : null,
    calle:     sucursal.Direccion?.calle    ?? "",
    num:       sucursal.Direccion?.num      ?? "",
    dpto:      sucursal.Direccion?.dpto     ?? "",
    id_comuna: sucursal.Direccion?.id_comuna ?? "",
  });

  const [regiones, setRegiones]             = useState([]);
  const [comunas, setComunas]               = useState([]);
  const [regionSeleccionada, setRegion]     = useState("");

  // Cargar regiones y preseleccionar la de la sucursal
  useEffect(() => {
    const init = async () => {
      const regs = await getListaRegiones();
      setRegiones(regs || []);

      if (sucursal.Direccion?.id_comuna) {
        const region = await getRegionPorCodigoComuna(sucursal.Direccion.id_comuna);
        setRegion(region || "");
        const coms = await getComunasPorRegion(region);
        setComunas(coms || []);
      }
    };
    init();
  }, []);

  const handleRegionChange = async (e) => {
    const region = e.target.value;
    setRegion(region);
    setFormData((prev) => ({ ...prev, id_comuna: "" }));
    const coms = await getComunasPorRegion(region);
    setComunas(coms || []);
  };

  const handleGuardar = async () => {
    if (!formData.nombre.trim()) {
      setAlerta({ tipo: "danger", mensaje: "El nombre es obligatorio" });
      return;
    }
    if (!formData.id_color) {
      setAlerta({ tipo: "danger", mensaje: "Debe seleccionar un color" });
      return;
    }
    if (!formData.calle || !formData.num || !formData.id_comuna) {
      setAlerta({ tipo: "danger", mensaje: "Calle, número y comuna son obligatorios" });
      return;
    }

    setGuardando(true);
    setAlerta(null);
    try {
      await putSucursal(sucursal.id_sucursal, {
        nombre:   formData.nombre,
        id_color: formData.id_color,
        direccion: {
          calle:     formData.calle,
          num:       formData.num,
          dpto:      formData.dpto || null,
          id_comuna: formData.id_comuna,
        },
      });
      onGuardado({
        ...sucursal,
        nombre: formData.nombre,
        Color: colores.find((c) => c.id_color === formData.id_color) ?? sucursal.Color,
        Direccion: {
          calle:     formData.calle,
          num:       formData.num,
          dpto:      formData.dpto || null,
          id_comuna: formData.id_comuna,
        },
      });
    } catch (err) {
      setAlerta({ tipo: "danger", mensaje: err.message });
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="card-body">
      {alerta && (
        <Alerts tipo={alerta.tipo} mensaje={alerta.mensaje} onClose={() => setAlerta(null)} />
      )}

      {/* Nombre */}
      <div className="mb-3">
        <strong>Nombre: <span className="text-danger">*</span></strong>
        <input
          className="form-control form-control-sm mt-1"
          value={formData.nombre}
          onChange={(e) => setFormData((p) => ({ ...p, nombre: e.target.value }))}
        />
      </div>

      {/* Paleta de colores */}
      <div className="mb-3">
        <PaletaColores
          colores={colores}
          colorSeleccionado={formData.id_color}
          onChange={(id) => setFormData((p) => ({ ...p, id_color: id }))}
        />
      </div>

      {/* Dirección */}
      <div className="mb-2">
        <strong>Dirección:</strong>
      </div>

      <div className="row mb-2">
        <div className="col-md-6">
          <small>Calle <span className="text-danger">*</span></small>
          <input
            className="form-control form-control-sm"
            value={formData.calle}
            onChange={(e) => setFormData((p) => ({ ...p, calle: e.target.value }))}
          />
        </div>
        <div className="col-md-3">
          <small>Número <span className="text-danger">*</span></small>
          <input
            className="form-control form-control-sm"
            value={formData.num}
            onChange={(e) => setFormData((p) => ({ ...p, num: e.target.value }))}
          />
        </div>
        <div className="col-md-3">
          <small>Dpto.</small>
          <input
            className="form-control form-control-sm"
            value={formData.dpto}
            onChange={(e) => setFormData((p) => ({ ...p, dpto: e.target.value }))}
          />
        </div>
      </div>

      <div className="row mb-3">
        <div className="col-md-6">
          <small>Región <span className="text-danger">*</span></small>
          <select
            className="form-select form-select-sm"
            value={regionSeleccionada}
            onChange={handleRegionChange}
          >
            <option value="">Seleccione región</option>
            {regiones.map((r) => (
              <option key={r.region_number} value={r.region}>
                {r.region_number} - {r.region}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-6">
          <small>Comuna <span className="text-danger">*</span></small>
          <select
            className="form-select form-select-sm"
            value={formData.id_comuna}
            onChange={(e) => setFormData((p) => ({ ...p, id_comuna: e.target.value }))}
            disabled={!regionSeleccionada}
          >
            <option value="">Seleccione comuna</option>
            {comunas.map((c) => (
              <option key={c.code} value={c.code}>{c.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Botones */}
      <div className="d-flex justify-content-end gap-2">
        <button className="btn btn-outline-secondary btn-sm" onClick={onCancelar}>
          <i className="bi bi-x-circle me-1"></i> Cancelar
        </button>
        <button
          className="btn btn-outline-success btn-sm"
          onClick={handleGuardar}
          disabled={guardando}
        >
          <i className="bi bi-save me-1"></i> {guardando ? "Guardando..." : "Guardar"}
        </button>
      </div>
    </div>
  );
};

export default FormEditarSucursal;
</file>

<file path="genesis-app-web/src/components/sucursales/PaletaColores.jsx">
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
</file>

<file path="genesis-app-web/src/components/AddSelectCircle.jsx">
// src/components/AddSelectCircle.jsx
import React from "react";

const AddSelectCircle = ({ options = [], onSelect }) => {
  return (
    <div className="add-select-circle">
      <div className="add-select-circle__button">+</div>

      <select
        className="add-select-circle__select"
        onChange={(e) => {
          if (e.target.value) {
            onSelect(e.target.value);
            e.target.value = "";
          }
        }}
      >
        <option value=""></option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default AddSelectCircle;
</file>

<file path="genesis-app-web/src/pages/Cobros.jsx">
import { useState } from "react";
import CobrosPendientesPanel from "../components/cobros/CobrosPendientesPanel";
import HistorialCobrosPanel  from "../components/cobros/HistorialCobrosPanel";

export default function Cobros() {
  const [tab, setTab] = useState("pendientes");

  return (
    <div className="container py-4" style={{ marginTop: "70px" }}>
      <div className="d-flex align-items-center mb-4">
        <i className="bi bi-receipt fs-2 text-primary me-2"></i>
        <h2 className="mb-0">Cobros</h2>
      </div>

      <ul className="nav nav-tabs mb-3">
        <li className="nav-item">
          <button
            className={`nav-link ${tab === "pendientes" ? "active" : ""}`}
            onClick={() => setTab("pendientes")}
          >
            <i className="bi bi-exclamation-circle me-1"></i>
            Pendientes
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${tab === "historial" ? "active" : ""}`}
            onClick={() => setTab("historial")}
          >
            <i className="bi bi-clock-history me-1"></i>
            Historial
          </button>
        </li>
      </ul>

      {tab === "pendientes" && <CobrosPendientesPanel />}
      {tab === "historial"  && <HistorialCobrosPanel  />}
    </div>
  );
}
</file>

<file path="genesis-app-web/src/pages/MiCuenta.jsx">
import { useEffect, useState } from "react";
import { getMiCuenta } from "../utils/apis/api-app/get";
import { putMiCuenta } from "../utils/apis/api-app/put";
import Alerts from "../components/Alerts";

function MiCuenta() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [alerta, setAlerta] = useState(null);
  const [guardando, setGuardando] = useState(false);

  const [formDatos, setFormDatos] = useState({
    nombre: "",
    apellido: "",
  });

  useEffect(() => {
    const cargar = async () => {
      try {
        const res = await getMiCuenta();
        setData(res);
        setFormDatos({
          nombre: res.nombre,
          apellido: res.apellido,
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    cargar();
  }, []);

  const handleGuardarDatos = async (e) => {
    e.preventDefault();

    if (!formDatos.nombre.trim() || !formDatos.apellido.trim()) {
      setAlerta({
        tipo: "danger",
        mensaje: "Nombre y apellido son obligatorios",
      });
      return;
    }

    setGuardando(true);
    setAlerta(null);

    try {
      await putMiCuenta({
        nombre: formDatos.nombre,
        apellido: formDatos.apellido,
      });

      setAlerta({
        tipo: "success",
        mensaje: "Datos actualizados correctamente",
      });

      // Actualizar localStorage para refrescar Navbar
      const stored = JSON.parse(localStorage.getItem("usuario") || "{}");

      localStorage.setItem(
        "usuario",
        JSON.stringify({
          ...stored,
          nombre: formDatos.nombre,
          apellido: formDatos.apellido,
        })
      );
    } catch (err) {
      setAlerta({
        tipo: "danger",
        mensaje: err.message,
      });
    } finally {
      setGuardando(false);
    }
  };

  if (loading) {
    return (
      <div className="container mt-4 text-center text-muted">
        <div className="spinner-border spinner-border-sm me-2" />
        Cargando...
      </div>
    );
  }

  return (
    <div className="container mt-4" style={{ maxWidth: 600 }}>
      <h3 className="mb-1">
        <i className="bi bi-gear me-2"></i>
        Mi Cuenta
      </h3>

      <p className="text-muted small mb-4">
        {data?.mail} —{" "}
        <span className="text-capitalize">
          {data?.tipo_cuenta}
        </span>
      </p>

      {alerta && (
        <Alerts
          tipo={alerta.tipo}
          mensaje={alerta.mensaje}
          onClose={() => setAlerta(null)}
        />
      )}

      <div className="card shadow-sm">
        <div className="card-header fw-bold">
          <i className="bi bi-person me-2"></i>
          Datos personales
        </div>

        <div className="card-body">
          <form onSubmit={handleGuardarDatos}>
            <div className="row mb-3">
              <div className="col-md-6">
                <label className="form-label">Nombre</label>

                <input
                  className="form-control"
                  value={formDatos.nombre}
                  onChange={(e) =>
                    setFormDatos((p) => ({
                      ...p,
                      nombre: e.target.value,
                    }))
                  }
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Apellido</label>

                <input
                  className="form-control"
                  value={formDatos.apellido}
                  onChange={(e) =>
                    setFormDatos((p) => ({
                      ...p,
                      apellido: e.target.value,
                    }))
                  }
                />
              </div>
            </div>

            <div className="d-flex justify-content-end">
              <button
                className="btn btn-primary btn-sm"
                disabled={guardando}
              >
                <i className="bi bi-save me-1"></i>

                {guardando
                  ? "Guardando..."
                  : "Guardar cambios"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default MiCuenta;
</file>

<file path="genesis-app-web/src/utils/apis/regiones_comuna.js">
// src/utils/apis/regiones_comuna.js
import { decryptPayload } from '../decrypt.js';

const URL = import.meta.env.VITE_APIS;
const KEY = import.meta.env.VITE_APIS_KEY;
const ENCRYPTION_KEY = import.meta.env.VITE_ENCRYPTION_KEY;

const parseEncryptedJson = async (response) => {
  const { encryptedData } = await response.json();
  const decrypted = decryptPayload(encryptedData, ENCRYPTION_KEY);
  if (!decrypted) throw new Error("No se pudo desencriptar la respuesta");
  return decrypted;
};

export const getListaRegiones = async () => {
  try {
    const response = await fetch(`${URL}/regiones`, {
      headers: { 'x-api-key': KEY },
    });
    
    if (!response.ok) throw new Error("Error al obtener regiones");

    const data = await response.json();

    return data;
  } catch (error) {
    console.error("Error en getListaRegiones:", error);
    return [];
  }
};

export const getComunasPorRegion = async (region) => {
  try {
    // Usamos backticks `` para insertar la variable ${region} directamente en la URL
    const response = await fetch(`${URL}/regiones/${region}/comunas`, {
      method: 'GET', // GET es el valor por defecto, pero es bueno tenerlo claro
      headers: { 
        'Content-Type': 'application/json',
        'x-api-key': KEY // Agrégalo solo si tu API de comunas también requiere la Key
      },
    });

    if (!response.ok) {
        throw new Error(`Error al obtener comunas para la región: ${region}`);
    }

    const data = await response.json();
    return data;

  } catch (error) {
    console.error("Error en getComunasPorRegion:", error);
    return []; // Retornamos un array vacío para evitar que el componente que lo llame falle
  }
};

export const getNombreComuna = async (codigo) => {
  try {
    // Realizamos la petición al puerto 3004 usando el código recibido
    const response = await fetch(`${URL}/comunas/${codigo}`, {
      method: 'GET',
      headers: { 
        'Content-Type': 'application/json',
        'x-api-key': KEY // Descomenta si esta API también pide la llave
      },
    });

    if (!response.ok) {
      throw new Error(`No se encontró la comuna con código: ${codigo}`);
    }

    const data = await response.json();

    // Dependiendo de cómo responda tu API, podrías devolver data.nombre 
    // o el objeto completo. Aquí devuelvo el objeto para que sea flexible.
    return data.name; 

  } catch (error) {
    console.error("Error en getNombreComuna:", error);
    return null; // Retornamos null porque buscamos un dato específico que no se halló
  }
};

export const getRegionPorCodigoComuna = async (codigo) => {
  try {
    const response = await fetch(`${URL}/regiones/comuna/${codigo}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': KEY // descomenta si aplica
      },
    });

    if (!response.ok) {
      throw new Error(`No se encontró la región para la comuna con código: ${codigo}`);
    }

    const data = await response.json();

    // Retornamos la región (puede ser objeto completo)
    return data.region;

  } catch (error) {
    console.error('Error en getRegionPorCodigoComuna:', error);
    return null;
  }
};
</file>

<file path="genesis-app-web/src/utils/auth/getTokenPayload.js">
// src/utils/auth/getTokenPayload.js
// Decodifica el payload del JWT guardado en localStorage.
// Esta es la ÚNICA fuente confiable de rol/local en el frontend:
// el JWT está firmado, el usuario no puede modificarlo sin invalidar
// la firma (que valida el backend).
export const getTokenPayload = () => {
  const token = localStorage.getItem("token");
  if (!token) return null;

  try {
    return JSON.parse(atob(token.split(".")[1]));
    // Retorna { id, rol, local, exp, iat }
  } catch (error) {
    return null;
  }
};
</file>

<file path="genesis-app-web/src/utils/validators/disponibilidad.js">
// utils/validators/disponibilidad.js

// Normaliza fecha yyyy-mm-dd a Date sin hora
const parseDate = (dateStr) => {
  if (!dateStr) return null;
  const [y, m, d] = dateStr.split("-");
  return new Date(Number(y), Number(m) - 1, Number(d));
};

export const validarDisponibilidad = ({
  disponibilidad,
  fecha_inicio,
  fecha_termino,
}) => {
  const errores = {};

  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  const inicio = parseDate(fecha_inicio);
  const termino = parseDate(fecha_termino);

  const requiereFechas =
    disponibilidad === "LICENCIA" ||
    disponibilidad === "VACACIONES";

  /* =========================
     VALIDACIONES GENERALES
  ========================= */

  if (!disponibilidad) {
    errores.disponibilidad = "Debe seleccionar una disponibilidad";
    return errores;
  }

  /* =========================
     DISPONIBILIDADES SIN FECHA
  ========================= */
  if (!requiereFechas) {
    // Si no requiere fechas, no validamos nada más
    return errores;
  }

  /* =========================
     FECHAS OBLIGATORIAS
  ========================= */
  if (!fecha_inicio) {
    errores.fecha_inicio = "Debe seleccionar fecha de inicio";
  }

  if (!fecha_termino) {
    errores.fecha_termino = "Debe seleccionar fecha de término";
  }

  if (errores.fecha_inicio || errores.fecha_termino) {
    return errores;
  }

  /* =========================
     FECHA INICIO >= HOY
  ========================= */
  if (inicio < hoy) {
    errores.fecha_inicio =
      "La fecha de inicio no puede ser anterior a hoy";
  }

  /* =========================
     TERMINO >= INICIO
  ========================= */
  if (termino < inicio) {
    errores.fecha_termino =
      "La fecha de término no puede ser anterior a la fecha de inicio";
  }

  return errores;
};
</file>

<file path="genesis-app-web/src/utils/format.js">
const MESES = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

export const nombreMes = (mes) => MESES[mes - 1] ?? "";

export const formatearMonto = (n) =>
  (Number(n) || 0).toLocaleString("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  });

export const formatearFecha = (fecha) => {
  if (!fecha) return "—";
  return new Date(fecha).toLocaleDateString("es-CL");
};

export const diasHasta = (fecha) => {
  if (!fecha) return null;
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const f = new Date(fecha);
  f.setHours(0, 0, 0, 0);
  return Math.round((f - hoy) / (1000 * 60 * 60 * 24));
};
</file>

<file path="genesis-app-web/.npmrc">
# Seguridad
strict-peer-dependencies=true
minimum-release-age=1440   # 24 horas

# Opcional pero útil
shamefully-hoist=true      # si tienes problemas con estilos o dependencias
public-hoist-pattern[]=*
</file>

<file path="genesis-app-web/pnpm-workspace.yaml">
allowBuilds:
  esbuild: true
</file>

<file path=".gitignore">
**/node_modules/

**/.env
**/.env.local
**/.env.development.local
**/.env.test.local
**/.env.production.local

**/dist/
**/build/
**/.next/
**/.cache/

npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*

.DS_Store
Thumbs.db

.vscode/
.idea/
*.swp
*.swo
</file>

<file path="genesis-api-app/config/huellero.js">
// config/huellero.js

// ============================================================================
// PARSEO DE MARCAS DEL JSON DEL HUELLERO
// ============================================================================

/**
 * Convierte un string crudo de marcas del huellero ("00:46\n17:48")
 * en un array ordenado de objetos con timestamp completo y la hora original.
 */
export function parseMarcasDelDia(rawHoras, fechaISO) {
  if (!rawHoras || typeof rawHoras !== "string") return [];

  const horasStr = rawHoras
    .split("\n")
    .map((h) => h.trim())
    .filter((h) => /^\d{1,2}:\d{2}$/.test(h));

  return horasStr
    .map((horaStr) => {
      const horaCompleta = horaStr.padStart(5, "0") + ":00";
      return {
        timestamp: new Date(`${fechaISO}T${horaCompleta}`),
        horaStr: horaCompleta, // "HH:MM:SS"
      };
    })
    .sort((a, b) => a.timestamp - b.timestamp);
}

/**
 * Aplana todas las marcas de un empleado del JSON en un array global ordenado.
 * Itera por índice del array para asignar fechas consecutivas a partir de fechaInicio.
 */
export function aplanarMarcasEmpleado(asistencia, fechaInicio) {
  const inicio = new Date(`${fechaInicio}T00:00:00`);
  const todas = [];

  for (let i = 0; i < asistencia.length; i++) {
    const dia = asistencia[i];
    const fechaDia = new Date(inicio);
    fechaDia.setDate(inicio.getDate() + i);
    const fechaISO = fechaDia.toISOString().slice(0, 10);

    const marcas = parseMarcasDelDia(dia.horas?.[0], fechaISO);
    marcas.forEach(({ timestamp, horaStr }, posicionEnDia) => {
      todas.push({ timestamp, horaStr, fechaISO, posicionEnDia });
    });
  }

  return todas.sort((a, b) => a.timestamp - b.timestamp);
}

// ============================================================================
// CONSTRUCCIÓN DE RANURAS DESDE LA TABLA Horario
// ============================================================================

/**
 * Convierte una lista de Horario en ranuras (ENTRADA/SALIDA) con timestamp
 * completo. Si hora_salida <= hora_entrada, la salida cae al día siguiente
 * (turno que cruza medianoche).
 */
export function construirRanuras(horarios) {
  const ranuras = [];

  for (const h of horarios) {
    const fechaBase = h.fecha; // "YYYY-MM-DD"
    const tsEntrada = new Date(`${fechaBase}T${h.hora_entrada}`);
    const tsSalida = new Date(`${fechaBase}T${h.hora_salida}`);

    if (tsSalida <= tsEntrada) {
      tsSalida.setDate(tsSalida.getDate() + 1);
    }

    const ref = {
      fecha: h.fecha,
      id_empleado: h.id_empleado,
      id_sucursal: h.id_sucursal,
    };

    ranuras.push({ timestamp: tsEntrada, tipo: "ENTRADA", id_horario: ref });
    ranuras.push({ timestamp: tsSalida, tipo: "SALIDA", id_horario: ref });
  }

  return ranuras.sort((a, b) => a.timestamp - b.timestamp);
}

// ============================================================================
// CÁLCULO DE RETRASO
// ============================================================================

/**
 * Retraso desfavorable entre una marca y la ranura esperada (en ms).
 * - ENTRADA: max(0, marca - ranura)  → llegó tarde
 * - SALIDA:  max(0, ranura - marca)  → salió antes
 */
function calcularRetrasoMs(timestampMarca, timestampRanura, tipo) {
  const diff = tipo === "ENTRADA"
    ? timestampMarca - timestampRanura
    : timestampRanura - timestampMarca;
  return Math.max(0, diff);
}

/**
 * Convierte milisegundos a "HH:MM:SS" para guardar en DataTypes.TIME.
 */
function msATime(ms) {
  const totalSeg = Math.floor(ms / 1000);
  const h = Math.floor(totalSeg / 3600);
  const m = Math.floor((totalSeg % 3600) / 60);
  const s = totalSeg % 60;
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(h)}:${pad(m)}:${pad(s)}`;
}

// ============================================================================
// ALGORITMO DE EMPAREJAMIENTO (Enfoque A: posicional cronológico)
// ============================================================================

// Anticipación máxima razonable para considerar una marca como ENTRADA.
// Por encima de esto, la marca es una salida de turno previo / huérfana → SIN_HORARIO.
// No afecta llegadas tarde (esas no tienen límite).
const MAX_ANTICIPO_ENTRADA_MS = 4 * 60 * 60 * 1000; // 4 horas

export function emparejarMarcasConRanuras(marcas, ranuras) {
  const asignaciones = [];
  const ranurasSinMarca = [];

  let i = 0;
  let j = 0;

  while (i < marcas.length) {
    if (j >= ranuras.length) {
      asignaciones.push({
        marca: marcas[i],
        tipo: "SIN_HORARIO",
        id_horario: null,
        retraso: "00:00:00",
      });
      i++;
      continue;
    }

    const marca = marcas[i];
    const ranura = ranuras[j];
    const distActual = Math.abs(marca.timestamp - ranura.timestamp);

    // ¿La marca está más cerca de la siguiente ranura? La actual queda sin marca.
    if (j + 1 < ranuras.length) {
      const distSiguiente = Math.abs(marca.timestamp - ranuras[j + 1].timestamp);
      if (distSiguiente < distActual) {
        ranurasSinMarca.push(ranura);
        j++;
        continue;
      }
    }

    // BLINDAJE: una ENTRADA no puede marcarse demasiado antes de su hora esperada.
    // anticipo = ranura - marca (positivo si la marca ocurrió antes del turno).
    if (ranura.tipo === "ENTRADA") {
      const anticipoMs = ranura.timestamp - marca.timestamp;
      if (anticipoMs > MAX_ANTICIPO_ENTRADA_MS) {
        // Es una salida huérfana / sin contexto. NO consumimos la ranura:
        // queda libre para la próxima marca (la entrada real).
        asignaciones.push({
          marca,
          tipo: "SIN_HORARIO",
          id_horario: null,
          retraso: "00:00:00",
        });
        i++;
        continue;
      }
    }

    const retrasoMs = calcularRetrasoMs(marca.timestamp, ranura.timestamp, ranura.tipo);
    asignaciones.push({
      marca,
      tipo: ranura.tipo,
      id_horario: ranura.id_horario,
      retraso: msATime(retrasoMs),
    });

    i++;
    j++;
  }

  while (j < ranuras.length) {
    ranurasSinMarca.push(ranuras[j]);
    j++;
  }

  return { asignaciones, ranurasSinMarca };
}
</file>

<file path="genesis-api-app/models/Local.js">
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

class Local extends Model {}

Local.init(
    {
        id_local: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        rut: { type: DataTypes.STRING(15), allowNull: false },
        nombre_local: { type: DataTypes.STRING(30), allowNull: false },
        mail: { type: DataTypes.STRING(100), allowNull: true },
        suspendido:   { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
    },
    { sequelize, modelName: "Local", tableName: "Local", timestamps: false }
);

export default Local;
</file>

<file path="genesis-api-app/models/TipoCuenta.js">
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

class TipoCuenta extends Model {}

TipoCuenta.init(
    {
        id_tipo_cuenta: { type: DataTypes.TINYINT.UNSIGNED, primaryKey: true, autoIncrement: true },
        tipo_cuenta: { type: DataTypes.STRING(15), allowNull: false },
        precio: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    },
    { sequelize, modelName: "TipoCuenta", tableName: "TipoCuenta", timestamps: false }
);

export default TipoCuenta;
</file>

<file path="genesis-api-app/models/TipoJornada.js">
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

class TipoJornada extends Model {}

TipoJornada.init(
  {
    id_jornada: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    jornada: { type: DataTypes.STRING(25), allowNull: false },
    cant_horas: { type: DataTypes.TIME, allowNull: true },
    fecha_aplicarse: { type: DataTypes.DATE, allowNull: true },
    fecha_termino: { type: DataTypes.DATEONLY, allowNull: true },
  },
  { sequelize, modelName: "TipoJornada", tableName: "TipoJornada", timestamps: false }
);

export default TipoJornada;
</file>

<file path="genesis-api-app/models/TipoTurno.js">
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Local from "./Local.js";

class TipoTurno extends Model {}

TipoTurno.init(
    {
        id_tipo_turno: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        tipo_turno: { type: DataTypes.STRING(15), allowNull: false },
        id_local: { type: DataTypes.INTEGER, allowNull: false, references: { model: "Local", key: "id_local" } },
    },
    { sequelize, modelName: "TipoTurno", tableName: "TipoTurno", timestamps: false }
);

TipoTurno.belongsTo(Local, { foreignKey: "id_local" });
Local.hasMany(TipoTurno, { foreignKey: "id_local" });

export default TipoTurno;
</file>

<file path="genesis-api-app/services/combo.service.js">
// services/combo.service.js
import Empleado from "../models/Empleado.js";
import Sucursal from "../models/Sucursal.js";
import DetalleFuncion from "../models/DetalleFuncion.js";
import Funcion from "../models/Funcion.js";
import Color from "../models/Color.js";
import TipoDisponibilidad from "../models/TipoDisponibilidad.js";
import DetalleJornadaLocal from "../models/DetalleJornadaLocal.js";
import TipoJornada from "../models/TipoJornada.js";
import { Op } from "sequelize";

export default class CombosService {
  constructor() {}

  async getEmpleadosCombo(id_local) {
    if (!id_local) throw new Error("id_local es requerido");

    const empleados = await Empleado.findAll({
      attributes: ["id_empleado", "nombre", "ap_paterno", "ap_materno", "apodo"],
      include: [
        {
          model: Sucursal,
          attributes: ["id_sucursal", "nombre"],
          where: { id_local }, // 🔥 filtro por local a través de sucursal
          include: [{ model: Color, attributes: ["codigo_css"] }],
        },
        {
          model: DetalleFuncion,
          include: [
            {
              model: Funcion,
              attributes: ["id_funcion", "nombre"],
              include: [{ model: Color, attributes: ["codigo_css"] }],
            },
          ],
        },
      ],
      order: [["nombre", "ASC"]],
    });

    return empleados.map((emp) => {
      const e = emp.get({ plain: true });

      let display = e.apodo;
      if (!display) {
        display = `${e.nombre} ${e.ap_paterno}`;
        if (e.ap_materno) display += ` ${e.ap_materno.charAt(0)}.`;
      }

      return {
        id_empleado: e.id_empleado,
        display,
        sucursal: {
          id_sucursal: e.Sucursal?.id_sucursal ?? null,
          nombre:      e.Sucursal?.nombre ?? null,
          codigo_css:  e.Sucursal?.Color?.codigo_css ?? null,
        },
        funciones: (e.DetalleFuncions ?? []).map((df) => ({   // 👈 fix
          id_funcion: df.Funcion?.id_funcion ?? null,
          nombre:     df.Funcion?.nombre ?? null,
          codigo_css: df.Funcion?.Color?.codigo_css ?? null,
        })),
      };
    });
  }

  async getSucursalesCombo(id_local) {
    if (!id_local) throw new Error("id_local es requerido");

    const sucursales = await Sucursal.findAll({
      where: { id_local },
      attributes: ["id_sucursal", "nombre"],
      include: [{ model: Color, attributes: ["codigo_css"] }],
      order: [["nombre", "ASC"]],
    });

    return sucursales.map((s) => {
      const plain = s.get({ plain: true });
      return {
        id_sucursal: plain.id_sucursal,
        nombre:      plain.nombre,
        codigo_css:  plain.Color?.codigo_css ?? null,
      };
    });
  }

  async getFuncionesCombo(id_local) {
    if (!id_local) throw new Error("id_local es requerido");

    const funciones = await Funcion.findAll({
      where: { id_local },
      attributes: ["id_funcion", "nombre"],
      include: [{ model: Color, attributes: ["codigo_css"] }],
      order: [["nombre", "ASC"]],
    });

    return funciones.map((f) => {
      const plain = f.get({ plain: true });
      return {
        id_funcion: plain.id_funcion,
        nombre:     plain.nombre,
        codigo_css: plain.Color?.codigo_css ?? null,
      };
    });
  }

  async getDisponibilidadesCombo() {
    const tipos = await TipoDisponibilidad.findAll({
      attributes: ["id_tipo_disponibilidad", "tipo_disponibilidad"],
      order: [["tipo_disponibilidad", "ASC"]],
    });

    // TipoDisponibilidad no tiene Color en el modelo,
    // se retorna igual para mantener consistencia con los otros CBOs
    return tipos.map((t) => {
      const plain = t.get({ plain: true });
      return {
        id_tipo_disponibilidad: plain.id_tipo_disponibilidad,
        nombre:                 plain.tipo_disponibilidad,
        codigo_css:             null,
      };
    });
  }

  async getJornadasCombo(id_local) {
    if (!id_local) throw new Error("id_local es requerido");

    const hoy = new Date().toISOString().split("T")[0];

    const detalles = await DetalleJornadaLocal.findAll({
      where: { id_local },
      include: [
        {
          model: TipoJornada,
          attributes: ["id_jornada", "jornada", "cant_horas", "fecha_aplicarse", "fecha_termino"],
          where: {
            // Ya empezó a aplicar (o no tiene inicio definido)
            [Op.and]: [
              {
                [Op.or]: [
                  { fecha_aplicarse: null },
                  { fecha_aplicarse: { [Op.lte]: hoy } },
                ],
              },
              // Aún no termina (o no tiene término definido)
              {
                [Op.or]: [
                  { fecha_termino: null },
                  { fecha_termino: { [Op.gte]: hoy } },
                ],
              },
            ],
          },
        },
      ],
    });

    return detalles.map((d) => {
      const j = d.TipoJornada;
      const horas = j.cant_horas ? j.cant_horas.split(":")[0] : null;
      const texto = horas
        ? `${j.jornada.toUpperCase()} (${horas} hrs.)`
        : j.jornada.toUpperCase();

      return {
        id_jornada: j.id_jornada,
        jornada: j.jornada,
        cant_horas: j.cant_horas,
        texto,
      };
    });
  }

  async getComboPantallaEmpleados(id_local) {
    const [sucursales, funciones, disponibilidades, jornadas] = await Promise.all([
      this.getSucursalesCombo(id_local),
      this.getFuncionesCombo(id_local),
      this.getDisponibilidadesCombo(),
      this.getJornadasCombo(id_local),  // 👈
    ]);

    return { sucursales, funciones, disponibilidades, jornadas };
  }
}
</file>

<file path="genesis-apis/config/holidays.js">
// config/holidays.js
import fetch from 'node-fetch';
import dotenv from 'dotenv';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

let holidaysCache = {};

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ================================
// Transformar API -> formato local
// ================================
function transformarEstructura(apiData) {
  return apiData.map(h => ({
    date: h.date,   // ISO COMPLETO
    localName: h.localName,
    type: "constante"
  }));
}


// ================================
// Cargar desde archivo por año
// ================================
async function cargarArchivoPorYear(year) {
  try {
    const filePath = path.join(
      __dirname,
      `../assets/holidays/holidays_${year}.json`
    );

    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data);
  } catch {
    return null;
  }
}

// ================================
// Cargar archivo base
// ================================
async function cargarArchivoBase() {
  try {
    const filePath = path.join(
      __dirname,
      "../assets/holidays.json"
    );

    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data);
  } catch {
    return null;
  }
}

// ================================
// Obtener holidays SIN guardar archivo
// ================================
export async function obtenerHolidaysDelYear(year) {

  if (holidaysCache[year]) {
    return holidaysCache[year];
  }

  // 1️⃣ Intentar API
  try {
    const url = `${process.env.DATE_HOLIDAYS}/${year}/CL`;
    const response = await fetch(url);

    if (!response.ok) throw new Error("API error");

    const apiData = await response.json();
    const transformed = transformarEstructura(apiData);

    holidaysCache[year] = transformed;
    return transformed;

  } catch (err) {
    console.warn("⚠ API falló, intentando archivo local...");
  }

  // 2️⃣ Archivo por año
  const fileYear = await cargarArchivoPorYear(year);
  if (fileYear) {
    holidaysCache[year] = fileYear;
    return fileYear;
  }

  // 3️⃣ Archivo base
  const base = await cargarArchivoBase();
  holidaysCache[year] = base || [];

  return base || [];
}

// ================================
// FUNCIÓN PARA GENERAR ARCHIVO (MANUAL)
// ================================
export async function generarArchivoHolidays(year) {

  const dir = path.join(__dirname, "../assets/holidays");
  const filePath = path.join(dir, `holidays_${year}.json`);

  // ✅ NO GENERAR SI YA EXISTE
  try {
    await fs.access(filePath);
    console.log("✔ Holidays ya existen");
    return;
  } catch {}

  try {
    const url = `${process.env.DATE_HOLIDAYS}/${year}/CL`;
    const response = await fetch(url);

    if (!response.ok) throw new Error("API error");

    const apiData = await response.json();
    const transformed = transformarEstructura(apiData);

    await fs.mkdir(dir, { recursive: true });

    await fs.writeFile(
      filePath,
      JSON.stringify(transformed, null, 2),
      "utf-8"
    );

    console.log(`✅ Archivo generado: ${filePath}`);

  } catch (err) {
    console.error("❌ No se pudo generar archivo:", err.message);
  }
}
</file>

<file path="genesis-app-web/src/components/cuentas/FilaCuenta.jsx">
import BadgeTipo from "./BadgeTipo.jsx";
import SucursalesDots from "./SucursalesDots.jsx";

const FilaCuenta = ({ cuenta, esMia = false, onEditar, onEliminar }) => {
  const esSupervisor = cuenta.tipo_cuenta?.toLowerCase() === "supervisor";
  const mostrarAcciones = !esMia && esSupervisor;

  return (
    <tr className={esMia ? "table-active fw-semibold" : ""}>
      <td>
        <div className="d-flex align-items-center gap-2">
          {esMia && (
            <span className="badge bg-success me-1" title="Tu cuenta">
              <i className="bi bi-person-fill"></i> Tú
            </span>
          )}
          {cuenta.nombre} {cuenta.apellido}
        </div>
      </td>
      <td className="text-muted small">{cuenta.mail}</td>
      <td><SucursalesDots sucursales={cuenta.sucursales} /></td>
      <td><BadgeTipo tipo={cuenta.tipo_cuenta} /></td>
      <td>
        {cuenta.bloqueada ? (
          <span className="badge bg-danger">
            <i className="bi bi-lock-fill me-1"></i>Bloqueada
          </span>
        ) : cuenta.activada ? (
          <span className="badge bg-success">
            <i className="bi bi-check-circle me-1"></i>Activa
          </span>
        ) : (
          <span className="badge bg-warning text-dark">
            <i className="bi bi-dash-circle me-1"></i>Inactiva
          </span>
        )}
      </td>
      <td className="text-end">
        {mostrarAcciones && (
          <div className="d-flex gap-1 justify-content-end">
            <button
              className="btn btn-outline-warning btn-sm"
              onClick={() => onEditar?.(cuenta)}
              title="Cambiar sucursal"
            >
              <i className="bi bi-pencil"></i>
            </button>
            <button
              className="btn btn-outline-danger btn-sm"
              onClick={() => onEliminar?.(cuenta)}
              title="Eliminar cuenta"
            >
              <i className="bi bi-trash"></i>
            </button>
          </div>
        )}
      </td>
    </tr>
  );
};

export default FilaCuenta;
</file>

<file path="genesis-app-web/src/components/cuentas/FormCrearCuenta.jsx">
import { useState } from "react";
import Alerts from "../Alerts.jsx";
import { postCuentaAdmin } from "../../utils/apis/api-app/post.js";

const ID_TIPO_SUPERVISOR = 2;

const FormCrearCuenta = ({ sucursales = [], tiposCuenta = [], onCreado, onCancelar }) => {
  const [alerta,    setAlerta]    = useState(null);
  const [guardando, setGuardando] = useState(false);

  const [formData, setFormData] = useState({
    nombre:      "",
    apellido:    "",
    mail:        "",
    id_sucursal: null,
  });

  const tipoSupervisor = tiposCuenta.find((t) => t.id_tipo_cuenta === ID_TIPO_SUPERVISOR);

  const handleGuardar = async () => {
    if (!formData.nombre.trim() || !formData.apellido.trim()) {
      setAlerta({ tipo: "danger", mensaje: "Nombre y apellido son obligatorios" });
      return;
    }
    if (!formData.mail.trim()) {
      setAlerta({ tipo: "danger", mensaje: "El correo es obligatorio" });
      return;
    }

    setGuardando(true);
    setAlerta(null);
    try {
      const nueva = await postCuentaAdmin({
        nombre:         formData.nombre,
        apellido:       formData.apellido,
        mail:           formData.mail,
        id_tipo_cuenta: ID_TIPO_SUPERVISOR,
        sucursales:     formData.id_sucursal ? [formData.id_sucursal] : [],
      });
      onCreado(nueva);
    } catch (err) {
      setAlerta({ tipo: "danger", mensaje: err.message });
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="card shadow-sm mb-4 border-primary">
      <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
        <span className="fw-bold">
          <i className="bi bi-person-plus me-2"></i>Nueva Cuenta de Supervisor
        </span>
        <button className="btn btn-sm btn-outline-light" onClick={onCancelar}>
          <i className="bi bi-x-lg"></i>
        </button>
      </div>

      <div className="card-body">
        {alerta && (
          <Alerts tipo={alerta.tipo} mensaje={alerta.mensaje} onClose={() => setAlerta(null)} />
        )}

        {/* Info del rol */}
        {tipoSupervisor && (
          <div className="alert alert-info py-2 mb-3 d-flex align-items-center">
            <i className="bi bi-info-circle me-2"></i>
            <span>
              Se creará una cuenta de <strong>Supervisor</strong>
              {" — "}${tipoSupervisor.precio.toLocaleString("es-CL")}/mes
            </span>
          </div>
        )}

        {/* Nombre y Apellido */}
        <div className="row mb-3">
          <div className="col-md-6">
            <strong>Nombre: <span className="text-danger">*</span></strong>
            <input
              className="form-control form-control-sm mt-1"
              placeholder="Ej: Ana"
              value={formData.nombre}
              onChange={(e) => setFormData((p) => ({ ...p, nombre: e.target.value }))}
            />
          </div>
          <div className="col-md-6">
            <strong>Apellido: <span className="text-danger">*</span></strong>
            <input
              className="form-control form-control-sm mt-1"
              placeholder="Ej: Pérez"
              value={formData.apellido}
              onChange={(e) => setFormData((p) => ({ ...p, apellido: e.target.value }))}
            />
          </div>
        </div>

        {/* Mail */}
        <div className="mb-3">
          <strong>Correo: <span className="text-danger">*</span></strong>
          <input
            type="email"
            className="form-control form-control-sm mt-1"
            placeholder="ana@ejemplo.cl"
            value={formData.mail}
            onChange={(e) => setFormData((p) => ({ ...p, mail: e.target.value }))}
          />
        </div>

        {/* Sucursal (única) */}
        <div className="mb-4">
          <strong>Sucursal asignada:</strong>
          <div className="d-flex flex-wrap gap-2 mt-2">
            {sucursales.map((s) => {
              const seleccionada = formData.id_sucursal === s.id_sucursal;
              return (
                <button
                  key={s.id_sucursal}
                  type="button"
                  className={`btn btn-sm ${seleccionada ? "btn-primary" : "btn-outline-secondary"}`}
                  style={{ borderLeft: `4px solid ${s.codigo_css || "#ccc"}` }}
                  onClick={() => setFormData((p) => ({ ...p, id_sucursal: s.id_sucursal }))}
                >
                  {seleccionada && <i className="bi bi-check me-1"></i>}
                  {s.nombre}
                </button>
              );
            })}
            {sucursales.length === 0 && (
              <span className="text-muted small">No hay sucursales disponibles</span>
            )}
          </div>
        </div>

        {/* Botones */}
        <div className="d-flex justify-content-end gap-2">
          <button className="btn btn-outline-secondary btn-sm" onClick={onCancelar}>
            <i className="bi bi-x-circle me-1"></i>Cancelar
          </button>
          <button
            className="btn btn-primary btn-sm"
            onClick={handleGuardar}
            disabled={guardando}
          >
            <i className="bi bi-person-plus me-1"></i>
            {guardando ? "Creando..." : "Crear Cuenta"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FormCrearCuenta;
</file>

<file path="genesis-app-web/src/components/cuentas/TablaCuentas.jsx">
import FilaCuenta from "./FilaCuenta.jsx";

const TablaCuentas = ({ miCuenta, cuentas = [], onEditar, onEliminar }) => {
  const total = cuentas.length + (miCuenta ? 1 : 0);

  return (
    <div className="card shadow-sm">
      <div className="card-header">
        <span className="fw-bold">
          <i className="bi bi-people me-2"></i>Usuarios
        </span>
      </div>

      <div className="table-responsive">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>Nombre</th>
              <th>Correo</th>
              <th>Sucursales</th>
              <th>Rol</th>
              <th>Estado</th>
              <th className="text-end">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {miCuenta && (
              <>
                <FilaCuenta cuenta={miCuenta} esMia />
                <tr>
                  <td colSpan="6" className="p-0" style={{ borderTop: "2px solid #dee2e6" }} />
                </tr>
              </>
            )}

            {cuentas.length > 0 ? (
              cuentas.map((c) => (
                <FilaCuenta
                  key={c.id_cuenta}
                  cuenta={c}
                  onEditar={onEditar}
                  onEliminar={onEliminar}
                />
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center text-muted py-4">
                  No hay otras cuentas registradas.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="card-footer text-muted small">
        {total} cuenta(s) en total
      </div>
    </div>
  );
};

export default TablaCuentas;
</file>

<file path="genesis-app-web/src/components/empleados/HuelleroCard.jsx">
// src/components/empleados/HuelleroCard.jsx
import React, { useState, useEffect, useRef } from "react";
import { createNombreHuellero } from "../../utils/apis/api-app/post";
import { deleteNombreHuellero } from "../../utils/apis/api-app/delete";
import { updateNombreHuellero } from "../../utils/apis/api-app/put";

const HuelleroCard = ({ empleado, sucursales = [], onActualizar }) => {
  const [editando, setEditando] = useState(false);
  const [registrosHuellero, setRegistrosHuellero] = useState([]);
  const [eliminados, setEliminados] = useState([]);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState(null);

  // Snapshot del estado original para diferenciar modificados al guardar
  const originalRef = useRef([]);
  // Contador para IDs temporales de registros nuevos (evita colisiones de Date.now())
  const idTempRef = useRef(0);

  useEffect(() => {
    const inicial = (empleado?.NombreHuelleros || []).map((r) => {
      let id_sucursal = r.id_sucursal ?? r.Sucursal?.id_sucursal;

      // Fallback: si no hay ID, buscar por nombre en el array de sucursales
      if (!id_sucursal && r.Sucursal?.nombre) {
        const match = sucursales.find((s) => s.nombre === r.Sucursal.nombre);
        id_sucursal = match?.id_sucursal;
      }

      return { ...r, id_sucursal: id_sucursal || "" };
    });
    setRegistrosHuellero(inicial);
    originalRef.current = inicial.map((r) => ({ ...r }));
    setEliminados([]);
    setError(null);
  }, [empleado, sucursales]); // ← agregar sucursales

  // ─── Acciones de modo ────────────────────────────────────────
  const handleEditar = () => {
    setEditando(true);
    setError(null);
  };

  const handleCancelar = () => {
    setRegistrosHuellero(originalRef.current.map((r) => ({ ...r })));
    setEliminados([]);
    setError(null);
    setEditando(false);
  };

  // ─── Edición de filas ────────────────────────────────────────
  const handleChange = (index, field, value) => {
    setRegistrosHuellero((prev) =>
      prev.map((r, i) => (i === index ? { ...r, [field]: value } : r))
    );
  };

  const handleAgregar = () => {
    idTempRef.current += 1;
    setRegistrosHuellero([
      ...registrosHuellero,
      {
        id_nombre_huellero: `nuevo-${idTempRef.current}`,
        _isNew: true,
        id_sucursal: "",
        nombre_empleado: "",
        num: "",
      },
    ]);
  };

  const handleEliminar = (index) => {
    const registro = registrosHuellero[index];
    // Si tiene ID real (no es nuevo), guardarlo para borrar en el backend
    if (!registro._isNew) {
      setEliminados((prev) => [...prev, registro.id_nombre_huellero]);
    }
    setRegistrosHuellero((prev) => prev.filter((_, i) => i !== index));
  };

  // ─── Guardado con diff ───────────────────────────────────────
  const fueModificado = (actual) => {
    const original = originalRef.current.find(
      (o) => o.id_nombre_huellero === actual.id_nombre_huellero
    );
    if (!original) return false;
    return (
      Number(original.id_sucursal) !== Number(actual.id_sucursal) ||
      (original.nombre_empleado || "") !== (actual.nombre_empleado || "") ||
      Number(original.num ?? 0) !== Number(actual.num ?? 0)
    );
  };

  const handleGuardar = async () => {
    setError(null);

    // Validación
    for (const r of registrosHuellero) {
      if (!r.id_sucursal) {
        setError("Todos los registros deben tener una sucursal asignada.");
        return;
      }
      if (!r.nombre_empleado?.trim()) {
        setError("Todos los registros deben tener un nombre.");
        return;
      }
      if (r.nombre_empleado.length > 20) {
        setError("El nombre no puede superar los 20 caracteres.");
        return;
      }
    }

    const nuevos = registrosHuellero.filter((r) => r._isNew);
    const modificados = registrosHuellero.filter(
      (r) => !r._isNew && fueModificado(r)
    );

    // Si no hay cambios, salir sin pegar al backend
    if (
      nuevos.length === 0 &&
      modificados.length === 0 &&
      eliminados.length === 0
    ) {
      setEditando(false);
      return;
    }

    setGuardando(true);
      try {
        // 1. Primero eliminar (libera espacio para nuevos registros con la misma sucursal)
        if (eliminados.length > 0) {
          await Promise.all(eliminados.map((id) => deleteNombreHuellero(id)));
        }

        // 2. Luego crear y actualizar en paralelo (entre sí no chocan)
        await Promise.all([
          ...nuevos.map((r) =>
            createNombreHuellero({
              id_empleado: empleado.id_empleado,
              id_sucursal: Number(r.id_sucursal),
              nombre_empleado: r.nombre_empleado.trim(),
              num: r.num !== "" ? Number(r.num) : null,
            })
          ),
          ...modificados.map((r) =>
            updateNombreHuellero(r.id_nombre_huellero, {
              id_sucursal: Number(r.id_sucursal),
              nombre_empleado: r.nombre_empleado.trim(),
              num: r.num !== "" ? Number(r.num) : null,
            })
          ),
        ]);

        setEliminados([]);
        setEditando(false);
        if (onActualizar) await onActualizar();
      } catch (err) {
        setError(err?.message || "Error al guardar los cambios.");
      } finally {
        setGuardando(false);
      }
  };
  // ─── Filtrado de sucursales (descarta las ya usadas) ──────────
  const sucursalesUsadasIds = new Set(
    registrosHuellero
      .map((r) => Number(r.id_sucursal))
      .filter((id) => !isNaN(id) && id > 0)
  );

  const todasUsadas =
    sucursales.length > 0 && sucursalesUsadasIds.size >= sucursales.length;

  const getNombreSucursal = (item) => {
    // 1. Si el registro trae la asociación del backend, usarla
    if (item?.Sucursal?.nombre) return item.Sucursal.nombre;

    // 2. Si no (ej. registro recién creado), buscar por id en sucursales
    const id = Number(item?.id_sucursal);
    if (!id) return "—";
    const suc = sucursales.find((s) => Number(s.id_sucursal) === id);
    return suc?.nombre || "—";
  };

  // ─── Render ──────────────────────────────────────────────────
  return (
    <div className="card mb-4 shadow-sm">
      <div className="card-header d-flex justify-content-between align-items-center">
        <span className="fw-bold">
          <i className="bi bi-fingerprint me-2"></i> Datos Huellero
        </span>

        {!editando ? (
          <button
            className="btn btn-outline-warning btn-sm"
            onClick={handleEditar}
          >
            <i className="bi bi-pencil me-1"></i> Editar
          </button>
        ) : (
          <div>
            <button
              className="btn btn-outline-secondary btn-sm me-2"
              onClick={handleCancelar}
              disabled={guardando}
            >
              <i className="bi bi-x-circle me-1"></i> Cancelar
            </button>
            <button
              className="btn btn-outline-success btn-sm"
              onClick={handleGuardar}
              disabled={guardando}
            >
              {guardando ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-1"
                    role="status"
                  />
                  Guardando...
                </>
              ) : (
                <>
                  <i className="bi bi-save me-1"></i> Guardar
                </>
              )}
            </button>
          </div>
        )}
      </div>

      <div className="card-body text-start">
        {error && (
          <div className="alert alert-danger py-2 mb-3" role="alert">
            <i className="bi bi-exclamation-triangle me-2"></i>
            {error}
          </div>
        )}

        {registrosHuellero.length === 0 && !editando ? (
          <div className="text-muted">No hay registros de huellero —</div>
        ) : (
          <div className="table-responsive">
            <table className="table table-sm table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th style={{ width: "35%" }}>SUCURSAL</th>
                  <th style={{ width: "35%" }}>NOMBRE</th>
                  <th style={{ width: "15%" }}>N°</th>
                  {editando && <th style={{ width: "15%" }}></th>}
                </tr>
              </thead>
              <tbody>
                {registrosHuellero.map((item, index) => {
                  const idActual = Number(item.id_sucursal);
                  const opcionesDisponibles = sucursales.filter(
                    (s) =>
                      s.id_sucursal === idActual ||
                      !sucursalesUsadasIds.has(s.id_sucursal)
                  );

                  return (
                    <tr key={item.id_nombre_huellero}>
                      <td>
                        {editando ? (
                          <select
                            className="form-select form-select-sm"
                            value={item.id_sucursal || ""}
                            onChange={(e) =>
                              handleChange(
                                index,
                                "id_sucursal",
                                e.target.value ? Number(e.target.value) : ""
                              )
                            }
                          >
                            <option value="">Seleccione...</option>
                            {opcionesDisponibles.map((suc) => (
                              <option
                                key={suc.id_sucursal}
                                value={suc.id_sucursal}
                              >
                                {suc.nombre}
                              </option>
                            ))}
                          </select>
                        ) : (
                          getNombreSucursal(item)
                        )}
                      </td>

                      <td>
                        {editando ? (
                          <input
                            className="form-control form-control-sm"
                            maxLength={20}
                            value={item.nombre_empleado || ""}
                            onChange={(e) =>
                              handleChange(
                                index,
                                "nombre_empleado",
                                e.target.value
                              )
                            }
                          />
                        ) : (
                          item.nombre_empleado || "—"
                        )}
                      </td>

                      <td>
                        {editando ? (
                          <input
                            type="number"
                            min="0"
                            className="form-control form-control-sm"
                            value={item.num ?? ""}
                            onChange={(e) =>
                              handleChange(index, "num", e.target.value)
                            }
                          />
                        ) : (
                          item.num ?? "—"
                        )}
                      </td>

                      {editando && (
                        <td className="text-center">
                          <button
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => handleEliminar(index)}
                            disabled={guardando}
                            title="Eliminar"
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Botón Agregar — fuera de la tabla, estilo dashed ghost */}
        {editando && (
          <button
            type="button"
            className="btn w-100 mt-3 py-2 d-flex align-items-center justify-content-center gap-2"
            style={{
              border: "2px dashed #adb5bd",
              borderRadius: "0.5rem",
              color: todasUsadas ? "#adb5bd" : "#0d6efd",
              backgroundColor: "transparent",
              transition: "all 0.15s ease-in-out",
              cursor: todasUsadas ? "not-allowed" : "pointer",
            }}
            onMouseEnter={(e) => {
              if (!todasUsadas) {
                e.currentTarget.style.borderColor = "#0d6efd";
                e.currentTarget.style.backgroundColor = "#f0f7ff";
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "#adb5bd";
              e.currentTarget.style.backgroundColor = "transparent";
            }}
            onClick={handleAgregar}
            disabled={todasUsadas || guardando}
          >
            <i className="bi bi-plus-lg"></i>
            {todasUsadas
              ? "Todas las sucursales ya están asignadas"
              : "Agregar huellero"}
          </button>
        )}
      </div>
    </div>
  );
};

export default HuelleroCard;
</file>

<file path="genesis-app-web/src/components/registrar_horas_huellero/ResumenImportacion.jsx">
// src/components/registrar_horas_huellero/ResumenImportacion.jsx
import React, { useState } from "react";

function ResumenImportacion({ resumen }) {
  const [abierto, setAbierto] = useState(true);
  const {
    insertados = 0,
    sin_horario = 0,
    turnos_sin_marca = [],
    empleados_no_registrados = [],
  } = resumen;

  return (
    <div className="card mt-3">
      <div
        className="card-header bg-success text-white d-flex justify-content-between align-items-center"
        style={{ cursor: "pointer" }}
        onClick={() => setAbierto((a) => !a)}
      >
        <span>
          <i className="bi bi-check-circle-fill me-2"></i>
          Importación completada
        </span>
        <i className={`bi ${abierto ? "bi-chevron-up" : "bi-chevron-down"}`}></i>
      </div>

      {abierto && (
        <div className="card-body">
          <div className="row text-center mb-3">
            <div className="col">
              <div className="border rounded p-2">
                <div className="fs-4 fw-bold text-success">{insertados}</div>
                <div className="small text-muted">Marcas registradas</div>
              </div>
            </div>
            <div className="col">
              <div className="border rounded p-2">
                <div className="fs-4 fw-bold text-warning">{sin_horario}</div>
                <div className="small text-muted">Sin horario asignado</div>
              </div>
            </div>
            <div className="col">
              <div className="border rounded p-2">
                <div className="fs-4 fw-bold text-warning">{turnos_sin_marca.length}</div>
                <div className="small text-muted">Turnos sin marca</div>
              </div>
            </div>
            <div className="col">
              <div className="border rounded p-2">
                <div className="fs-4 fw-bold text-danger">{empleados_no_registrados.length}</div>
                <div className="small text-muted">Empleados no registrados</div>
              </div>
            </div>
          </div>

          {turnos_sin_marca.length > 0 && (
            <details className="mb-2">
              <summary className="text-secondary" style={{ cursor: "pointer" }}>
                <strong>Turnos sin marca</strong> ({turnos_sin_marca.length})
              </summary>
              <div className="mt-2" style={{ maxHeight: "200px", overflowY: "auto" }}>
                <table className="table table-sm">
                  <thead>
                    <tr><th>Fecha</th><th>ID Empleado</th><th>Falta</th></tr>
                  </thead>
                  <tbody>
                    {turnos_sin_marca.map((t, i) => (
                      <tr key={i}>
                        <td>{t.fecha}</td>
                        <td>{t.id_empleado}</td>
                        <td><span className="badge bg-warning text-dark">{t.tipo_ranura_faltante}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          )}

          {empleados_no_registrados.length > 0 && (
            <details>
              <summary className="text-secondary" style={{ cursor: "pointer" }}>
                <strong>Empleados del huellero sin registrar en el sistema</strong>{" "}
                ({empleados_no_registrados.length})
              </summary>
              <div className="mt-2" style={{ maxHeight: "200px", overflowY: "auto" }}>
                <ul className="mb-0">
                  {empleados_no_registrados.map((e, i) => (
                    <li key={i}>
                      <strong>ID {e.id_huellero}</strong> — {e.nombre || "(sin nombre)"}
                    </li>
                  ))}
                </ul>
                <p className="small text-muted mt-2 mb-0">
                  Aparecieron en el archivo pero no están dados de alta en NombreHuellero
                  para esta sucursal. Sus marcas no se importaron.
                </p>
              </div>
            </details>
          )}
        </div>
      )}
    </div>
  );
}

export default ResumenImportacion;
</file>

<file path="genesis-app-web/src/components/sucursales/TarjetaSucursal.jsx">
import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import Alerts from "../Alerts.jsx";
import FormEditarSucursal from "./FormEditarSucursal.jsx";
import { deleteSucursal } from "../../utils/apis/api-app/delete.js";
import {
  getNombreComuna,
  getRegionPorCodigoComuna,
} from "../../utils/apis/regiones_comuna";

const AjustarMapa = ({ coords }) => {
  const map = useMap();
  useEffect(() => {
    if (coords) map.setView([coords.lat, coords.lng], 16);
  }, [coords]);
  return null;
};

const geocodeCache = new Map();

const geocodificar = async (texto) => {
  if (!texto) return null;
  if (geocodeCache.has(texto)) return geocodeCache.get(texto);
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(texto)}&limit=1&countrycodes=cl`,
      { headers: { "User-Agent": "GenesisApp/1.0 (contacto@genesis.cl)" } }
    );
    if (!res.ok) return null;
    const data = await res.json();
    if (!data.length) return null;
    const coords = { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) };
    geocodeCache.set(texto, coords);
    return coords;
  } catch {
    return null;
  }
};

const TarjetaSucursal = ({ sucursal: sucursalInicial, colores, onEliminado }) => {
  const [sucursal, setSucursal]             = useState(sucursalInicial);
  const [editando, setEditando]             = useState(false);
  const [eliminando, setEliminando]         = useState(false);
  const [borrando, setBorrando]             = useState(false);
  const [alerta, setAlerta]                 = useState(null);
  const [coords, setCoords]                 = useState(null);
  const [direccionTexto, setDireccionTexto] = useState("—");

  const dir = sucursal.Direccion;

  useEffect(() => {
    let cancelado = false;

    const init = async () => {
      if (!dir?.calle || !dir?.id_comuna) return;

      const comuna = await getNombreComuna(dir.id_comuna);
      const region = await getRegionPorCodigoComuna(dir.id_comuna);

      if (cancelado) return;

      let texto = `${dir.calle} ${dir.num || ""}`;
      if (dir.dpto)  texto += `, ${dir.dpto}`;
      if (comuna)    texto += `, ${comuna}`;
      setDireccionTexto(texto + ".");

      const query = [dir.calle, dir.num, comuna, region, "Chile"].filter(Boolean).join(", ");
      const c = await geocodificar(query);
      if (!cancelado && c) setCoords(c);
    };

    setCoords(null);          // resetear mapa al cambiar dirección
    setDireccionTexto("—");
    init();
    return () => (cancelado = true);
  }, [dir?.calle, dir?.num, dir?.dpto, dir?.id_comuna]);

  const handleGuardado = (sucursalActualizada) => {
    setSucursal(sucursalActualizada);
    setEditando(false);
  };

  const handleConfirmarEliminar = async () => {
    setBorrando(true);
    setAlerta(null);
    try {
      await deleteSucursal(sucursal.id_sucursal);
      onEliminado?.(sucursal.id_sucursal);
      // No hace falta limpiar más estado: el componente se desmonta al filtrarse en el padre
    } catch (err) {
      setAlerta({ tipo: "danger", mensaje: err.message });
    } finally {
      setBorrando(false);
    }
  };

  const handleCancelarEliminar = () => {
    setEliminando(false);
    setAlerta(null);
  };

  return (
    <div className="card shadow-sm mb-4">
      {/* Header */}
      <div
        className="card-header d-flex align-items-center gap-2"
        style={{ borderLeft: `5px solid ${sucursal.Color?.codigo_css || "#ccc"}` }}
      >
        <span
          className="rounded-circle d-inline-block"
          style={{
            width: 14,
            height: 14,
            backgroundColor: sucursal.Color?.codigo_css || "#ccc",
            flexShrink: 0,
          }}
        />
        <strong className="fs-5">{sucursal.nombre}</strong>

        <div className="ms-auto d-flex gap-1">
          {!editando && !eliminando && (
            <>
              <button
                className="btn btn-outline-warning btn-sm"
                onClick={() => setEditando(true)}
              >
                <i className="bi bi-pencil me-1"></i> Editar
              </button>
              <button
                className="btn btn-outline-danger btn-sm"
                onClick={() => setEliminando(true)}
              >
                <i className="bi bi-trash me-1"></i> Eliminar
              </button>
            </>
          )}
        </div>
      </div>

      {/* Modo edición */}
      {editando ? (
        <FormEditarSucursal
          sucursal={sucursal}
          colores={colores}
          onGuardado={handleGuardado}
          onCancelar={() => setEditando(false)}
        />
      ) : eliminando ? (
        <div className="card-body">
          {alerta && (
            <Alerts
              tipo={alerta.tipo}
              mensaje={alerta.mensaje}
              onClose={() => setAlerta(null)}
            />
          )}

          {!alerta && (
            <div className="alert alert-warning d-flex align-items-start gap-2 mb-3">
              <i className="bi bi-exclamation-triangle-fill fs-5 mt-1"></i>
              <div>
                <strong>¿Eliminar la sucursal "{sucursal.nombre}"?</strong>
                <div className="small mt-1">
                  Esta acción no se puede deshacer. Se eliminarán también los registros antiguos asociados (horarios anteriores, reglas de turno y nombres de huellero).
                </div>
              </div>
            </div>
          )}

          <div className="d-flex justify-content-end gap-2">
            <button
              className="btn btn-outline-secondary btn-sm"
              onClick={handleCancelarEliminar}
              disabled={borrando}
            >
              <i className="bi bi-x-circle me-1"></i> {alerta ? "Cerrar" : "Cancelar"}
            </button>
            {!alerta && (
              <button
                className="btn btn-danger btn-sm"
                onClick={handleConfirmarEliminar}
                disabled={borrando}
              >
                <i className="bi bi-trash me-1"></i>
                {borrando ? "Eliminando..." : "Confirmar eliminación"}
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="card-body">
          <p className="mb-3">
            <i className="bi bi-geo-alt me-2 text-secondary"></i>
            {direccionTexto}
          </p>

          {coords ? (
            <div style={{ height: "220px" }}>
              <MapContainer
                center={[coords.lat, coords.lng]}
                zoom={16}
                style={{ height: "100%", width: "100%" }}
              >
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <AjustarMapa coords={coords} />
                <Marker position={[coords.lat, coords.lng]}>
                  <Popup>🏢 {sucursal.nombre}</Popup>
                </Marker>
              </MapContainer>
            </div>
          ) : dir?.calle ? (
            <div className="text-center text-muted py-3">
              <div className="spinner-border spinner-border-sm me-2" />
              Cargando mapa...
            </div>
          ) : (
            <p className="text-muted small mb-0">Sin dirección registrada.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default TarjetaSucursal;
</file>

<file path="genesis-app-web/src/components/ver_horarios/ReporteHorasTabla.jsx">
// src/components/ver_horarios/ReporteHorasTabla.jsx
import React, { useState } from "react";
import { sumarHoras } from "../../utils/normalizers/fecha";

const buildReporte = (dataSucursales) => {
  const mapaEmp = {};

  dataSucursales.forEach(suc => {
    suc.horarios.forEach(({ empleados }) => {
      empleados.forEach(emp => {
        if (!mapaEmp[emp.id_empleado]) {
          mapaEmp[emp.id_empleado] = {
            id_empleado:          emp.id_empleado,
            displayName:          emp.apodo || emp.nombre,
            sucursal_base:        emp.nombre_sucursal_base ?? "Sin sucursal",
            horas: {}
          };
        }
        if (!mapaEmp[emp.id_empleado].horas[suc.nombre]) {
          mapaEmp[emp.id_empleado].horas[suc.nombre] = [];
        }
        mapaEmp[emp.id_empleado].horas[suc.nombre].push(emp.total_hora);
      });
    });
  });

  return Object.values(mapaEmp).map(emp => {
    const horasPorSucursal = {};
    let todasLasHoras = [];

    Object.entries(emp.horas).forEach(([sucNombre, horas]) => {
      horasPorSucursal[sucNombre] = sumarHoras(horas);
      todasLasHoras = todasLasHoras.concat(horas);
    });

    return {
      id_empleado:     emp.id_empleado,
      displayName:     emp.displayName,
      sucursal_base:   emp.sucursal_base,
      horasPorSucursal,
      total:           sumarHoras(todasLasHoras)
    };
  }).sort((a, b) => a.displayName.localeCompare(b.displayName));
};

function ReporteHorasTabla({ dataSucursales = [] }) {
  const reporte    = buildReporte(dataSucursales);
  const sucursales = dataSucursales.map(s => ({ nombre: s.nombre, codigo_css: s.codigo_css }));

  // Obtener tabs únicos (sucursales base con empleados)
  const tabs = [...new Set(reporte.map(r => r.sucursal_base))].sort();
  const [tabActivo, setTabActivo] = useState(tabs[0] ?? "");

  if (reporte.length === 0) {
    return <p className="text-muted fst-italic text-center">Sin datos de horas para esta semana.</p>;
  }

  const empleadosTab = reporte.filter(r => r.sucursal_base === tabActivo);

  return (
    <div>
      {/* Tabs */}
      <ul className="nav nav-tabs mb-3">
        {tabs.map(tab => {
          const sucInfo = dataSucursales.find(s => s.nombre === tab);
          return (
            <li className="nav-item" key={tab}>
              <button
                className={`nav-link ${tabActivo === tab ? "active" : ""}`}
                onClick={() => setTabActivo(tab)}
                style={{
                  borderBottom: tabActivo === tab
                    ? `3px solid ${sucInfo?.codigo_css || "#0d6efd"}`
                    : "3px solid transparent"
                }}
              >
                <span
                  className="me-1"
                  style={{
                    display: "inline-block",
                    width: 10, height: 10,
                    borderRadius: "50%",
                    backgroundColor: sucInfo?.codigo_css || "#ccc"
                  }}
                />
                {tab}
              </button>
            </li>
          );
        })}
      </ul>

      {/* Tabla del tab activo */}
      <div className="table-responsive">
        <table className="table table-bordered table-sm text-center align-middle">
          <thead>
            <tr className="table-dark">
              <th className="text-start">Empleado</th>
              {sucursales.map(suc => (
                <th key={suc.nombre}>
                  <span
                    className="me-1"
                    style={{
                      display: "inline-block",
                      width: 10, height: 10,
                      borderRadius: "50%",
                      backgroundColor: suc.codigo_css || "#ccc"
                    }}
                  />
                  {suc.nombre}
                </th>
              ))}
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {empleadosTab.length === 0 ? (
              <tr>
                <td colSpan={sucursales.length + 2} className="text-muted fst-italic">
                  Sin empleados para esta sucursal.
                </td>
              </tr>
            ) : (
              empleadosTab.map(row => (
                <tr key={row.id_empleado}>
                  <td className="text-start fw-semibold">{row.displayName}</td>
                  {sucursales.map(suc => (
                    <td key={suc.nombre}>
                      {row.horasPorSucursal[suc.nombre] ?? (
                        <span className="text-muted">—</span>
                      )}
                    </td>
                  ))}
                  <td className="fw-bold text-primary">{row.total}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ReporteHorasTabla;
</file>

<file path="genesis-app-web/src/components/ProtectedRoute.jsx">
import { Navigate } from "react-router-dom";
import { isTokenExpired } from "../utils/auth/isTokenExpired";
import { getTokenPayload } from "../utils/auth/getTokenPayload";

const ProtectedRoute = ({ children, roles }) => {
  const token = localStorage.getItem("token");

  // Sin token o expirado → al login
  if (!token || isTokenExpired(token)) {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    return <Navigate to="/login" replace />;
  }

  // Si la ruta restringe por rol, validar contra el JWT firmado
  // (NO contra localStorage.user, que es manipulable).
  if (roles && roles.length > 0) {
    const payload = getTokenPayload();

    if (!payload || !roles.includes(payload.rol)) {
      return <Navigate to="/" replace />;
    }
  }

  return children;
};

export default ProtectedRoute;
</file>

<file path="genesis-app-web/src/components/ToggleSwitch.jsx">
// src/components/ToggleSwitch.jsx
import React from "react";

const ToggleSwitch = ({ checked, onChange, labelOn = "Sí", labelOff = "No" }) => {
  return (
    <label className="toggle-switch">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span className="slider">
        <span className="label on">{labelOn}</span>
        <span className="label off">{labelOff}</span>
      </span>
    </label>
  );
};

export default ToggleSwitch;
</file>

<file path="genesis-app-web/src/pages/AdministrarReglasTurnos.jsx">
import React, { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { getReglasBySucursal } from "../utils/apis/api-app/get";
import TipoTurnoGroup from "../components/reglas_turno/TipoTurnoGroup";

function AdministrarReglasTurnos() {
  const { nombreSucursal } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();

  const id_sucursal = state?.id_sucursal;
  const nombre = nombreSucursal ? decodeURIComponent(nombreSucursal) : "";

  const [gruposTipoTurno, setGruposTipoTurno] = useState([]);
  const [cargando, setCargando] = useState(true);

  // refresh / link directo sin state → volver al selector
  useEffect(() => {
    if (!id_sucursal) {
      navigate("/reglas-turno");
    }
  }, [id_sucursal, navigate]);

  const cargarDatos = useCallback(async () => {
    if (!id_sucursal) return;
    const tipos = await getReglasBySucursal(id_sucursal);
    setGruposTipoTurno(tipos);
    setCargando(false);
    }, [id_sucursal]);

  useEffect(() => {
    cargarDatos();
  }, [cargarDatos]);

  if (!id_sucursal) return null;

  if (cargando) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border text-primary" />
      </div>
    );
  }

  return (
    <div className="container mt-4 mb-5">
      <h3 className="mb-4">
        Administrar Reglas de Turnos —{" "}
        <span className="text-primary">{nombre}</span>
      </h3>

      {gruposTipoTurno.length === 0 ? (
        <div className="alert alert-info">
          No hay reglas de turno cargadas para esta sucursal.
        </div>
      ) : (
        gruposTipoTurno.map((tt) => (
            <TipoTurnoGroup
            key={tt.id_tipo_turno}
            tipoTurno={{ id_tipo_turno: tt.id_tipo_turno, tipo_turno: tt.tipo_turno }}
            reglas={tt.ReglaTurnos || []}
            id_sucursal={id_sucursal}
            onRefresh={cargarDatos}
            />
        ))
      )}
    </div>
  );
}

export default AdministrarReglasTurnos;
</file>

<file path="genesis-app-web/src/pages/SeleccionarSemana.jsx">
// src/pages/SeleccionarSemana.jsx
import React, { useEffect, useState } from "react";
import { getCalendario } from "../utils/apis/calendario";
import SemanasLista from "../components/ver_horarios/SemanasLista";
import mesesJson from "../assets/meses.json";

const cacheCalendarios = {};

function SeleccionarSemana() {
  const hoy = new Date();
  const hoyBase = new Date(hoy.getFullYear(), hoy.getMonth(), 1);

  const [anio, setAnio] = useState(hoyBase.getFullYear());
  const [mes, setMes] = useState(hoyBase.getMonth() + 1);
  const [semanas, setSemanas] = useState([]);

  useEffect(() => {
    const cargar = async () => {
      const key = `${anio}-${mes}`;

      if (cacheCalendarios[key]) {
        setSemanas(cacheCalendarios[key]);
        return;
      }

      const data = await getCalendario(anio, mes);
      if (!data?.semanas) return;

      const semanasTransformadas = data.semanas.map(semana =>
        semana.dias.map(d => ({
          fecha: d.fecha,
          texto: `${d.abreviacion} ${String(d.numero).padStart(2, "0")}`,
          pertenece_mes: d.pertenece_mes
        }))
      );

      cacheCalendarios[key] = semanasTransformadas;
      setSemanas(semanasTransformadas);
    };
    cargar();
  }, [anio, mes]);

  const cambiarMes = (fechaNueva) => {
    const diffMeses =
      (fechaNueva.getFullYear() - hoyBase.getFullYear()) * 12 +
      (fechaNueva.getMonth() - hoyBase.getMonth());
    if (diffMeses < -3 || diffMeses > 3) return;
    setMes(fechaNueva.getMonth() + 1);
    setAnio(fechaNueva.getFullYear());
  };

  const mesesVisibles = [];
  for (let offset = -3; offset <= 3; offset++) {
    const f = new Date(hoyBase);
    f.setMonth(hoyBase.getMonth() + offset);
    const info = mesesJson.find(m => m.numero === f.getMonth() + 1);
    mesesVisibles.push({
      fecha: f,
      nombre: info.nombre,
      mes: f.getMonth() + 1,
      anio: f.getFullYear()
    });
  }

  const mesTitulo = mesesJson.find(m => m.numero === mes);

  return (
    <div className="container mt-4">
      <h2 className="text-center">Ver Horarios</h2>
      <h3 className="text-center mb-4">{mesTitulo?.nombre} {anio}</h3>

      {/* Paginación meses */}
      <nav>
        <ul className="pagination justify-content-center flex-wrap">
          {mesesVisibles.map(({ fecha, nombre, mes: m, anio: a }) => (
            <li
              key={`${a}-${m}`}
              className={`page-item ${mes === m && anio === a ? "active" : ""}`}
            >
              <button className="page-link" onClick={() => cambiarMes(fecha)}>
                {nombre}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <SemanasLista semanas={semanas} />
    </div>
  );
}

export default SeleccionarSemana;
</file>

<file path="genesis-app-web/src/utils/apis/api-app/helper.js">
// src/utils/apis/api-app/helper.js
import { decryptPayload } from '../../decrypt.js';

export const URL = import.meta.env.VITE_API_APP;
export const KEY = import.meta.env.VITE_API_APP_KEY;
export const ENCRYPTION_KEY = import.meta.env.VITE_ENCRYPTION_KEY;

export const parseEncryptedJson = async (response) => {
  const { encryptedData } = await response.json();
  const decrypted = decryptPayload(encryptedData, ENCRYPTION_KEY);
  if (!decrypted) throw new Error("No se pudo desencriptar la respuesta");
  return decrypted;
};

export const handleResponse = async (response, mensajeFallback) => {
  if (!response.ok) {
    // 🔹 Intentar leer el mensaje real del backend
    try {
      const body = await response.json();
      throw new Error(body.error || body.message || mensajeFallback);
    } catch (e) {
      throw new Error(e.message || mensajeFallback);
    }
  }
  return response.json();
};

export const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("No hay token disponible");
  }

  return {
    "Content-Type": "application/json",
    "x-api-key": KEY,
    "Authorization": `Bearer ${token}`
  };
};
</file>

<file path="genesis-app-web/src/utils/apis/calendario.js">
// src/utils/apis/calendario.js
import { getCumpleaniosMes } from "./api-app/get";
import { decryptPayload } from '../decrypt.js';

const URL = import.meta.env.VITE_APIS;
const KEY = import.meta.env.VITE_APIS_KEY;
const ENCRYPTION_KEY = import.meta.env.VITE_ENCRYPTION_KEY;

const parseEncryptedJson = async (response) => {
  const { encryptedData } = await response.json();
  const decrypted = decryptPayload(encryptedData, ENCRYPTION_KEY);
  if (!decrypted) throw new Error("No se pudo desencriptar la respuesta");
  return decrypted;
};

export const getCalendario = async (año, mes) => {
  try {

    // 🔹 Obtener calendario y cumpleaños en paralelo
    const [calResponse, cumpleanios] = await Promise.all([
      fetch(`${URL}/calendario/${año}/${mes}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': KEY
        },
      }),
      getCumpleaniosMes(mes)
    ]);

    if (!calResponse.ok) {
      throw new Error(`Error al obtener el calendario ${mes}/${año}`);
    }

    const calendario = await calResponse.json();

    // ================================
    // 🧠 Indexar cumpleaños por fecha
    // ================================
    const mapaCumple = {};

    cumpleanios.forEach(c => {
      // c.fecha_nacimiento = "12/07"
      mapaCumple[c.fecha_nacimiento] ??= [];
      mapaCumple[c.fecha_nacimiento].push({
        id_empleado: c.id_empleado,
        nombre: c.nombre
      });
    });

    // ================================
    // 🎂 Insertar en calendario
    // ================================
    calendario.semanas.forEach(semana => {
      semana.dias.forEach(dia => {

        const [dd, mm] = dia.fecha.split("/");

        const key = `${dd}/${mm}`;

        dia.cumpleanios = mapaCumple[key] || [];

      });
    });

    return calendario;

  } catch (error) {
    console.error("Error en getCalendario:", error);
    return [];
  }
};
</file>

<file path="genesis-app-web/src/utils/auth/authHeaders.js">
// src/utils/auth/authHeaders.js
export const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`
  };
};
</file>

<file path="genesis-app-web/src/utils/auth/isTokenExpired.js">
// src/utils/auth/isTokenExpired.js
export const isTokenExpired = (token) => {
  if (!token) return true;

  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    const now = Date.now() / 1000;

    return payload.exp < now;
  } catch (error) {
    return true;
  }
};
</file>

<file path="genesis-app-web/src/utils/normalizers/excel_huellero.js">
// src/utils/normalizers/excel_huellero.js
import * as XLSX from "xlsx";

/**
 * Convierte índice de columna a letra (1=A, 2=B...)
 */
export function colNumberToLetter(colNumber) {
  let result = '';
  while (colNumber > 0) {
    const remainder = (colNumber - 1) % 26;
    result = String.fromCharCode('A'.charCodeAt(0) + remainder) + result;
    colNumber = Math.floor((colNumber - 1) / 26);
  }
  return result;
}

/**
 * Convierte letra de columna a número (A=1, B=2...)
 */
export function colLetterToNumber(colLetter) {
  let sum = 0;
  for (let i = 0; i < colLetter.length; i++) {
    sum = sum * 26 + (colLetter.charCodeAt(i) - 'A'.charCodeAt(0) + 1);
  }
  return sum;
}

/**
 * Retorna nombre de mes en español
 */
export function getMonthName(monthIndex) {
  const monthNames = [
    "enero", "febrero", "marzo", "abril", "mayo", "junio",
    "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"
  ];
  return monthNames[monthIndex];
}

/**
 * Descompone una dirección de celda (ej: "C3") en { col: "C", row: 3 }
 */
function parseCellAddress(address) {
  if (!address || typeof address !== "string") {
    throw new Error(`Dirección de celda inválida: ${address}`);
  }
  const colMatch = address.match(/[A-Z]+/);
  const rowMatch = address.match(/\d+/);
  if (!colMatch || !rowMatch) {
    throw new Error(`Dirección de celda mal formada: ${address}`);
  }
  return { col: colMatch[0], row: parseInt(rowMatch[0], 10) };
}

/**
 * Lee el valor de una celda como string limpio
 */
function readCellAsString(worksheet, cellAddress) {
  const cell = worksheet[cellAddress];
  if (!cell || cell.v === undefined || cell.v === null) return undefined;
  return String(cell.v).trim();
}

/**
 * Extrae registros de empleados desde el worksheet
 */
export function extractEmployeeRecords(
  worksheet,
  employeeIdStartCellAddress,
  employeeNameStartCellAddress,
  employeeBlockHeight,
  startDayColLetter,
  endDayColLetter,
  maxEmployeeBlocksToScan
) {
  const employeeRecords = [];

  const idAnchor = parseCellAddress(employeeIdStartCellAddress);
  const nameAnchor = parseCellAddress(employeeNameStartCellAddress);

  const startColNum = colLetterToNumber(startDayColLetter);
  const endColNum = colLetterToNumber(endDayColLetter);

  for (let i = 0; i < maxEmployeeBlocksToScan; i++) {
    const offset = i * employeeBlockHeight;

    const idAddress = `${idAnchor.col}${idAnchor.row + offset}`;
    const nameAddress = `${nameAnchor.col}${nameAnchor.row + offset}`;

    const employeeID = readCellAsString(worksheet, idAddress);
    const employeeName = readCellAsString(worksheet, nameAddress);

    // Cortamos si NO hay ID (es el dato canónico que esperas tener)
    if (!employeeID) break;

    // Las filas de días/horas se anclan al bloque del nombre
    const nameRow = nameAnchor.row + offset;
    const dayNumberRow = nameRow + 1;
    const dayNameRow = nameRow + 2;
    const hourRow = nameRow + 3;

    const attendance = [];

    for (let colNum = startColNum; colNum <= endColNum; colNum++) {
      const colLetter = colNumberToLetter(colNum);

      const dayNumberRaw = readCellAsString(worksheet, `${colLetter}${dayNumberRow}`);
      const dayName = readCellAsString(worksheet, `${colLetter}${dayNameRow}`);
      const hourValue = readCellAsString(worksheet, `${colLetter}${hourRow}`) || '';

      const dayNumber = dayNumberRaw ? parseInt(dayNumberRaw, 10) : undefined;

      if (!dayNumber || !dayName) break;

      attendance.push({
        numeroDia: dayNumber,
        nombreDia: dayName,
        horas: hourValue ? [hourValue] : []
      });
    }

    employeeRecords.push({
      id: employeeID,
      nombre: employeeName,
      asistencia: attendance
    });
  }

  return employeeRecords;
}

/**
 * Procesa un archivo Excel y retorna JSON
 */
export async function procesarExcelAJson(file, config) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: "array" });

        const worksheet = typeof config.sheetNameOrIndex === "number"
          ? workbook.Sheets[workbook.SheetNames[config.sheetNameOrIndex]]
          : workbook.Sheets[config.sheetNameOrIndex];

        if (!worksheet) {
          return reject(new Error(`La hoja "${config.sheetNameOrIndex}" no se encontró`));
        }

        const dateCell = worksheet[config.dateCellAddress];
        if (!dateCell || dateCell.v === undefined || dateCell.v === null) {
          return reject(new Error(`La celda ${config.dateCellAddress} de fechas está vacía o mal formada`));
        }

        const [fechaInicioStr, fechaTerminoStr] = String(dateCell.v).split("~").map(s => s.trim());
        const [year, month] = fechaInicioStr.split("-").map(Number);
        const registro = `${getMonthName(month - 1)} de ${year}`;

        const empleados = extractEmployeeRecords(
          worksheet,
          config.employeeIdStartCellAddress,
          config.employeeNameStartCellAddress,
          config.employeeBlockHeight,
          config.dayDataStartCol,
          config.dayDataEndCol,
          config.maxEmployeeBlocksToScan
        );

        resolve({
          registro,
          fechaInicio: fechaInicioStr,
          fechaTermino: fechaTerminoStr,
          empleados
        });
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = () => reject(new Error("Error leyendo el archivo"));
    reader.readAsArrayBuffer(file);
  });
}
</file>

<file path="genesis-api-app/config/database.js">
// config/database.js
import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const {
  DB_HOST,
  DB_USER,
  DB_PASSWORD,
  DB_NAME,
  DB_PORT,
  DB_DIALECT,
} = process.env;

// ✅ Crear instancia de Sequelize
export const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
  host: DB_HOST,
  dialect: DB_DIALECT,
  port: DB_PORT, // Puedes cambiarlo si tu MariaDB usa otro puerto
  logging: false, // Cambia a true si quieres ver las queries en consola
  dialectOptions: {
    multipleStatements: true, // Permite ejecutar varios statements (útil para procedures)
  },
  define: {
    timestamps: false, // Desactiva createdAt / updatedAt automáticos
    freezeTableName: true, // Mantiene nombres de tablas tal cual están en MariaDB
  },
});

// ✅ Función para probar la conexión
export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Conexión establecida correctamente con la base de datos");
  } catch (error) {
    console.error("❌ Error al conectar con la base de datos:", error.message);
  }
};
</file>

<file path="genesis-api-app/controllers/color.controller.js">
import ColorService from "../services/color.service.js";
const service = new ColorService();

export const getAllColores = async (req, res) => {
  try {
    const data = await service.getAll();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getColorById = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await service.getById(id);
    res.json(data);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
};

export const createColor = async (req, res) => {
  try {
    const data = await service.create(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const updateColor = async (req, res) => {
  try {
    const data = await service.update(req.params.id, req.body);
    res.json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const deleteColor = async (req, res) => {
  try {
    await service.delete(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
</file>

<file path="genesis-api-app/controllers/direccion.controller.js">
import DireccionService from "../services/direccion.service.js";
const service = new DireccionService();

export const getAllDirecciones = async (req, res) => {
  try {
    const data = await service.getAll();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getDireccionById = async (req, res) => {
  try {
    const data = await service.getById(req.params.id);
    res.json(data);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
};

export const createDireccion = async (req, res) => {
  try {
    const data = await service.create(req.body);
    res.status(201).json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateDireccion = async (req, res) => {
  try {
    const data = await service.update(req.params.id, req.body);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteDireccion = async (req, res) => {
  try {
    await service.delete(req.params.id);
    res.status(204).send();
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
</file>

<file path="genesis-api-app/controllers/entrega_uniforme.controller.js">
import EntregaUniformeService from "../services/entrega_uniforme.service.js";
const service = new EntregaUniformeService();

export const getAllEntregaUniformes = async (req, res) => {
  try {
    const data = await service.getAll();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getEntregaUniformeById = async (req, res) => {
  try {
    const data = await service.getById(req.params.id);
    res.json(data);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
};

export const createEntregaUniforme = async (req, res) => {
  try {
    const data = await service.create(req.body);
    res.status(201).json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateEntregaUniforme = async (req, res) => {
  try {
    const data = await service.update(req.params.id, req.body);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteEntregaUniforme = async (req, res) => {
  try {
    await service.delete(req.params.id);
    res.status(204).send();
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
</file>

<file path="genesis-api-app/controllers/tipo_disponibilidad.controller.js">
import TipoDisponibilidadService from "../services/tipo_disponibilidad.service.js";
const service = new TipoDisponibilidadService();

export const getAllTiposDisponibilidades = async (req, res) => {
  try {
    const data = await service.getAll();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getTipoDisponibilidadById = async (req, res) => {
  try {
    const data = await service.getById(req.params.id);
    res.json(data);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
};

export const createTipoDisponibilidad = async (req, res) => {
  try {
    const data = await service.create(req.body);
    res.status(201).json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateTipoDisponibilidad = async (req, res) => {
  try {
    const data = await service.update(req.params.id, req.body);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteTipoDisponibilidad = async (req, res) => {
  try {
    await service.delete(req.params.id);
    res.status(204).send();
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
</file>

<file path="genesis-api-app/controllers/tipo_uniforme.controller.js">
import TipoUniformeService from "../services/tipo_uniforme.service.js";
const service = new TipoUniformeService();

export const getAllTiposUniformes = async (req, res) => {
  try {
    const data = await service.getAll();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getTipoUniformeById = async (req, res) => {
  try {
    const data = await service.getById(req.params.id);
    res.json(data);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
};

export const createTipoUniforme = async (req, res) => {
  try {
    const data = await service.create(req.body);
    res.status(201).json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateTipoUniforme = async (req, res) => {
  try {
    const data = await service.update(req.params.id, req.body);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteTipoUniforme = async (req, res) => {
  try {
    await service.delete(req.params.id);
    res.status(204).send();
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
</file>

<file path="genesis-api-app/controllers/uniforme.controller.js">
import UniformeService from "../services/uniforme.service.js";
const service = new UniformeService();

export const getAllUniformes = async (req, res) => {
  try {
    const data = await service.getAll();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getUniformeById = async (req, res) => {
  try {
    const data = await service.getById(req.params.id);
    res.json(data);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
};

export const createUniforme = async (req, res) => {
  try {
    const data = await service.create(req.body);
    res.status(201).json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateUniforme = async (req, res) => {
  try {
    const data = await service.update(req.params.id, req.body);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteUniforme = async (req, res) => {
  try {
    await service.delete(req.params.id);
    res.status(204).send();
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
</file>

<file path="genesis-api-app/middleware/encryptResponse.js">
// middleware/encryptResponse.js
import crypto from 'crypto';

const algorithm = 'aes-256-cbc'; // algoritmo de cifrado
const secretKey = process.env.RESPONSE_ENCRYPTION_KEY; // 32 bytes clave
const ivLength = 16; // para AES, el vector de inicialización es 16 bytes

export function encryptResponse(req, res, next) {
  // Guardamos referencia a la función original
  const originalJson = res.json;

  res.json = function (data) {
    try {
      const iv = crypto.randomBytes(ivLength);
      const cipher = crypto.createCipheriv(algorithm, Buffer.from(secretKey, 'utf8'), iv);

      let encrypted = cipher.update(JSON.stringify(data));
      encrypted = Buffer.concat([encrypted, cipher.final()]);

      // Enviamos el IV junto con el mensaje cifrado en base64 (para que sea texto)
      const payload = iv.toString('hex') + ':' + encrypted.toString('hex');

      // Enviamos la respuesta cifrada
      originalJson.call(this, { encryptedData: payload });
    } catch (error) {
      console.error('Error cifrando la respuesta:', error);
      // En caso de error, mandamos la data sin cifrar para no romper la app
      originalJson.call(this, data);
    }
  };

  next();
}
</file>

<file path="genesis-api-app/models/Color.js">
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

class Color extends Model {}

Color.init(
  {
    id_color: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nombre: { type: DataTypes.STRING(15), allowNull: false, unique: true },
    codigo_css: { type: DataTypes.STRING(7), allowNull: false, unique: true },
  },
  { sequelize, modelName: "Color", tableName: "Color", timestamps: false }
);

export default Color;
</file>

<file path="genesis-api-app/models/EntregaUniforme.js">
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Empleado from "./Empleado.js";
import Uniforme from "./Uniforme.js";

class EntregaUniforme extends Model {}

EntregaUniforme.init(
  {
    id_uniforme: { type: DataTypes.INTEGER, primaryKey: true },
    id_empleado: { type: DataTypes.INTEGER, primaryKey: true },
    fecha_entrega: { type: DataTypes.DATEONLY, primaryKey: true },
    cant: { type: DataTypes.TINYINT, allowNull: false },
  },
  { sequelize, modelName: "EntregaUniforme", tableName: "EntregaUniforme", timestamps: false }
);

// Relaciones
EntregaUniforme.belongsTo(Empleado, { foreignKey: "id_empleado" });
Empleado.hasMany(EntregaUniforme, { foreignKey: "id_empleado" });

EntregaUniforme.belongsTo(Uniforme, { foreignKey: "id_uniforme" });
Uniforme.hasMany(EntregaUniforme, { foreignKey: "id_uniforme" });

export default EntregaUniforme;
</file>

<file path="genesis-api-app/models/HistorialDisponibilidad.js">
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Empleado from "./Empleado.js";
import TipoDisponibilidad from "./TipoDisponibilidad.js";

class HistorialDisponibilidad extends Model {}

HistorialDisponibilidad.init(
  {
    id_empleado: { type: DataTypes.INTEGER, primaryKey: true, references: { model: "Empleado", key: "id_empleado" } },
    id_tipo_disponibilidad: { type: DataTypes.INTEGER, primaryKey: true, references: { model: "TipoDisponibilidad", key: "id_tipo_disponibilidad" } },
    registro: { type: DataTypes.DATEONLY, primaryKey: true },
    fecha_inicio: { type: DataTypes.DATEONLY, allowNull: true },
    fecha_termino: { type: DataTypes.DATEONLY, allowNull: true },
  },
  { sequelize, modelName: "HistorialDisponibilidad", tableName: "HistorialDisponibilidad", timestamps: false }
);

// Relaciones
HistorialDisponibilidad.belongsTo(Empleado, { foreignKey: "id_empleado" });
Empleado.hasMany(HistorialDisponibilidad, { foreignKey: "id_empleado" });

HistorialDisponibilidad.belongsTo(TipoDisponibilidad, { foreignKey: "id_tipo_disponibilidad" });
TipoDisponibilidad.hasMany(HistorialDisponibilidad, { foreignKey: "id_tipo_disponibilidad" });

export default HistorialDisponibilidad;
</file>

<file path="genesis-api-app/models/HorasLibro.js">
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Empleado from "./Empleado.js";

class HorasLibro extends Model {}

HorasLibro.init(
  {
    id_empleado: { type: DataTypes.INTEGER, primaryKey: true, references: { model: "Empleado", key: "id_empleado" } },
    fecha: { type: DataTypes.DATEONLY, primaryKey: true },
    hora_entrada: { type: DataTypes.TIME, allowNull: false },
    hora_salida: { type: DataTypes.TIME, allowNull: false },
    total_hora: { type: DataTypes.TIME, allowNull: false },
  },
  { sequelize, modelName: "HorasLibro", tableName: "HorasLibro", timestamps: false }
);

// Relaciones
HorasLibro.belongsTo(Empleado, { foreignKey: "id_empleado" });
Empleado.hasMany(HorasLibro, { foreignKey: "id_empleado" });

export default HorasLibro;
</file>

<file path="genesis-api-app/models/NombreHuellero.js">
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Empleado from "./Empleado.js";
import Sucursal from "./Sucursal.js";

class NombreHuellero extends Model {}

NombreHuellero.init(
  {
    id_nombre_huellero: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    id_empleado: { type: DataTypes.INTEGER, allowNull: false, references: { model: "Empleado", key: "id_empleado" } },
    id_sucursal: { type: DataTypes.INTEGER, allowNull: false, references: { model: "Sucursal", key: "id_sucursal" } },
    nombre_empleado: { type: DataTypes.STRING(20), allowNull: false },
    num: { type: DataTypes.INTEGER, allowNull: true },
  },
  { sequelize, modelName: "NombreHuellero", tableName: "NombreHuellero", timestamps: false }
);

// Relaciones
NombreHuellero.belongsTo(Empleado, { foreignKey: "id_empleado" });
Empleado.hasMany(NombreHuellero, { foreignKey: "id_empleado" });

NombreHuellero.belongsTo(Sucursal, { foreignKey: "id_sucursal" });
Sucursal.hasMany(NombreHuellero, { foreignKey: "id_sucursal" });

export default NombreHuellero;
</file>

<file path="genesis-api-app/models/TipoDisponibilidad.js">
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

class TipoDisponibilidad extends Model {}

TipoDisponibilidad.init(
  {
    id_tipo_disponibilidad: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    tipo_disponibilidad: { type: DataTypes.STRING(30), allowNull: false, unique: true },
  },
  { sequelize, modelName: "TipoDisponibilidad", tableName: "TipoDisponibilidad", timestamps: false }
);

export default TipoDisponibilidad;
</file>

<file path="genesis-api-app/models/TipoUniforme.js">
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

class TipoUniforme extends Model {}

TipoUniforme.init(
  {
    id_tipo_uniforme: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    tipo_uniforme: { type: DataTypes.STRING(30), allowNull: false, unique: true },
  },
  { sequelize, modelName: "TipoUniforme", tableName: "TipoUniforme", timestamps: false }
);

export default TipoUniforme;
</file>

<file path="genesis-api-app/models/Uniforme.js">
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import TipoUniforme from "./TipoUniforme.js";

class Uniforme extends Model {}

Uniforme.init(
  {
    id_uniforme: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    talla: { type: DataTypes.STRING(30), allowNull: true },
    color: { type: DataTypes.STRING(15), allowNull: false },
    id_tipo_uniforme: { type: DataTypes.INTEGER, allowNull: false, references: { model: "TipoUniforme", key: "id_tipo_uniforme" } },
    sexo: { type: DataTypes.ENUM("M", "H", "UNISEX"), allowNull: false },
  },
  { sequelize, modelName: "Uniforme", tableName: "Uniforme", timestamps: false }
);

// Relaciones
Uniforme.belongsTo(TipoUniforme, { foreignKey: "id_tipo_uniforme" });
TipoUniforme.hasMany(Uniforme, { foreignKey: "id_tipo_uniforme" });

export default Uniforme;
</file>

<file path="genesis-api-app/routes/color.routes.js">
import express from "express";
import {
  getAllColores,
  getColorById,
  createColor,
  updateColor,
  deleteColor
} from "../controllers/color.controller.js";

const router = express.Router();

router.get("/", getAllColores);
router.get("/:id", getColorById);
router.post("/", createColor);
router.put("/:id", updateColor);
router.delete("/:id", deleteColor);

export default router;
</file>

<file path="genesis-api-app/routes/direccion.routes.js">
import express from "express";
import {
  getAllDirecciones,
  getDireccionById,
  createDireccion,
  updateDireccion,
  deleteDireccion
} from "../controllers/direccion.controller.js";

const router = express.Router();

router.get("/", getAllDirecciones);
router.get("/:id", getDireccionById);
router.post("/", createDireccion);
router.put("/:id", updateDireccion);
router.delete("/:id", deleteDireccion);

export default router;
</file>

<file path="genesis-api-app/routes/entrega_uniforme.routes.js">
import express from "express";
import {
  getAllEntregaUniformes,
  getEntregaUniformeById,
  createEntregaUniforme,
  updateEntregaUniforme,
  deleteEntregaUniforme
} from "../controllers/entrega_uniforme.controller.js";

const router = express.Router();

router.get("/", getAllEntregaUniformes);
router.get("/:id", getEntregaUniformeById);
router.post("/", createEntregaUniforme);
router.put("/:id", updateEntregaUniforme);
router.delete("/:id", deleteEntregaUniforme);

export default router;
</file>

<file path="genesis-api-app/routes/tipo_uniforme.routes.js">
import express from "express";
import {
  getAllTiposUniformes,
  getTipoUniformeById,
  createTipoUniforme,
  updateTipoUniforme,
  deleteTipoUniforme
} from "../controllers/tipo_uniforme.controller.js";

const router = express.Router();

router.get("/", getAllTiposUniformes);
router.get("/:id", getTipoUniformeById);
router.post("/", createTipoUniforme);
router.put("/:id", updateTipoUniforme);
router.delete("/:id", deleteTipoUniforme);

export default router;
</file>

<file path="genesis-api-app/routes/uniforme.routes.js">
import express from "express";
import {
  getAllUniformes,
  getUniformeById,
  createUniforme,
  updateUniforme,
  deleteUniforme
} from "../controllers/uniforme.controller.js";

const router = express.Router();

router.get("/", getAllUniformes);
router.get("/:id", getUniformeById);
router.post("/", createUniforme);
router.put("/:id", updateUniforme);
router.delete("/:id", deleteUniforme);

export default router;
</file>

<file path="genesis-api-app/services/color.service.js">
import Color from "../models/Color.js";

export default class ColorService {
  constructor() {}

  // Obtener todos los colores
  async getAll() {
    return await Color.findAll();
  }

  // Obtener un color por ID
  async getById(id_color) {
    const color = await Color.findByPk(id_color);
    if (!color) throw new Error("Color no encontrado");
    return color;
  }

  // Crear un color
  async create({ nombre, codigo_css }) {
    return Color.create({ nombre, codigo_css });
  }

  // Actualizar un color
  async update(id_color, { nombre, codigo_css }) {
    const color = await this.getById(id_color);
    return color.update({ nombre, codigo_css });
  }

  // Eliminar un color
  async delete(id_color) {
    const color = await this.getById(id_color);
    return color.destroy();
  }
}
</file>

<file path="genesis-api-app/services/entrega_uniforme.service.js">
import EntregaUniforme from "../models/EntregaUniforme.js";

export default class EntregaUniformeService {
  constructor() {}

  async getAll() {
    return await EntregaUniforme.findAll();
  }

  async getById(id) {
    const entrega_uniforme = await EntregaUniforme.findByPk(id);
    if (!entrega_uniforme) throw new Error("Entrega Uniforme no encontrado");
    return entrega_uniforme;
  }

  async create(data) {
    return await EntregaUniforme.create(data);
  }

  async update(id, data) {
    const entrega_uniforme = await this.getById(id);
    return await entrega_uniforme.update(data);
  }

  async delete(id) {
    const entrega_uniforme = await this.getById(id);
    return await entrega_uniforme.destroy();
  }
}
</file>

<file path="genesis-api-app/services/tipo_disponibilidad.service.js">
import TipoDisponibilidad from "../models/TipoDisponibilidad.js";

export default class TipoDisponibilidadService {
  constructor() {}

  async getAll() {
    return await TipoDisponibilidad.findAll();
  }

  async getById(id) {
    const tipo_disponibilidad = await TipoDisponibilidad.findByPk(id);
    if (!tipo_disponibilidad) throw new Error("Tipo Disponibilidad no encontrado");
    return tipo_disponibilidad;
  }

  async create(data) {
    return await TipoDisponibilidad.create(data);
  }

  async update(id, data) {
    const tipo_disponibilidad = await this.getById(id);
    return await tipo_disponibilidad.update(data);
  }

  async delete(id) {
    const tipo_disponibilidad = await this.getById(id);
    return await tipo_disponibilidad.destroy();
  }
}
</file>

<file path="genesis-api-app/services/tipo_uniforme.service.js">
import TipoUniforme from "../models/TipoUniforme.js";

export default class TipoUniformeService {
  constructor() {}

  async getAll() {
    return await TipoUniforme.findAll();
  }

  async getById(id) {
    const tipo_uniforme = await TipoUniforme.findByPk(id);
    if (!tipo_uniforme) throw new Error("Tipo Uniforme no encontrado");
    return tipo_uniforme;
  }

  async create(data) {
    return await TipoUniforme.create(data);
  }

  async update(id, data) {
    const tipo_uniforme = await this.getById(id);
    return await tipo_uniforme.update(data);
  }

  async delete(id) {
    const tipo_uniforme = await this.getById(id);
    return await tipo_uniforme.destroy();
  }
}
</file>

<file path="genesis-api-app/services/uniforme.service.js">
import Uniforme from "../models/Uniforme.js";

export default class UniformeService {
  constructor() {}

  async getAll() {
    return await Uniforme.findAll();
  }

  async getById(id) {
    const uniforme = await Uniforme.findByPk(id);
    if (!uniforme) throw new Error("Uniforme no encontrado");
    return uniforme;
  }

  async create(data) {
    return await Uniforme.create(data);
  }

  async update(id, data) {
    const uniforme = await this.getById(id);
    return await uniforme.update(data);
  }

  async delete(id) {
    const uniforme = await this.getById(id);
    return await uniforme.destroy();
  }
}
</file>

<file path="genesis-apis/assets/regiones_comunas.json">
[
  {
    "region": "Arica y Parinacota",
    "region_number": "XV",
    "region_iso_3166_2": "CL-AP",
    "provincias": [
      {
        "name": "Arica",
        "comunas": [
          {
            "name": "Arica",
            "code": "15101"
          },
          {
            "name": "Camarones",
            "code": "15102"
          }
        ]
      },
      {
        "name": "Parinacota",
        "comunas": [
          {
            "name": "Putre",
            "code": "15201"
          },
          {
            "name": "General Lagos",
            "code": "15202"
          }
        ]
      }
    ]
  },
  {
    "region": "Tarapacá",
    "region_number": "I",
    "region_iso_3166_2": "CL-TA",
    "provincias": [
      {
        "name": "Iquique",
        "comunas": [
          {
            "name": "Iquique",
            "code": "01101"
          },
          {
            "name": "Alto Hospicio",
            "code": "01107"
          }
        ]
      },
      {
        "name": "Tamarugal",
        "comunas": [
          {
            "name": "Pozo Almonte",
            "code": "01401"
          },
          {
            "name": "Camiña",
            "code": "01402"
          },
          {
            "name": "Colchane",
            "code": "01403"
          },
          {
            "name": "Huara",
            "code": "01404"
          },
          {
            "name": "Pica",
            "code": "01405"
          }
        ]
      }
    ]
  },
  {
    "region": "Antofagasta",
    "region_number": "II",
    "region_iso_3166_2": "CL-AN",
    "provincias": [
      {
        "name": "Antofagasta",
        "comunas": [
          {
            "name": "Antofagasta",
            "code": "02101"
          },
          {
            "name": "Mejillones",
            "code": "02102"
          },
          {
            "name": "Sierra Gorda",
            "code": "02103"
          },
          {
            "name": "Taltal",
            "code": "02104"
          }
        ]
      },
      {
        "name": "El Loa",
        "comunas": [
          {
            "name": "Calama",
            "code": "02201"
          },
          {
            "name": "Ollagüe",
            "code": "02202"
          },
          {
            "name": "San Pedro de Atacama",
            "code": "02203"
          }
        ]
      },
      {
        "name": "Tocopilla",
        "comunas": [
          {
            "name": "Tocopilla",
            "code": "02301"
          },
          {
            "name": "María Elena",
            "code": "02302"
          }
        ]
      }
    ]
  },
  {
    "region": "Atacama",
    "region_number": "III",
    "region_iso_3166_2": "CL-AT",
    "provincias": [
      {
        "name": "Copiapó",
        "comunas": [
          {
            "name": "Copiapó",
            "code": "03101"
          },
          {
            "name": "Caldera",
            "code": "03102"
          },
          {
            "name": "Tierra Amarilla",
            "code": "03103"
          }
        ]
      },
      {
        "name": "Chañaral",
        "comunas": [
          {
            "name": "Chañaral",
            "code": "03201"
          },
          {
            "name": "Diego de Almagro",
            "code": "03202"
          }
        ]
      },
      {
        "name": "Huasco",
        "comunas": [
          {
            "name": "Vallenar",
            "code": "03301"
          },
          {
            "name": "Alto del Carmen",
            "code": "03302"
          },
          {
            "name": "Freirina",
            "code": "03303"
          },
          {
            "name": "Huasco",
            "code": "03304"
          }
        ]
      }
    ]
  },
  {
    "region": "Coquimbo",
    "region_number": "IV",
    "region_iso_3166_2": "CL-CO",
    "provincias": [
      {
        "name": "Elqui",
        "comunas": [
          {
            "name": "La Serena",
            "code": "04101"
          },
          {
            "name": "Coquimbo",
            "code": "04102"
          },
          {
            "name": "Andacollo",
            "code": "04103"
          },
          {
            "name": "La Higuera",
            "code": "04104"
          },
          {
            "name": "Paiguano",
            "code": "04105"
          },
          {
            "name": "Vicuña",
            "code": "04106"
          }
        ]
      },
      {
        "name": "Choapa",
        "comunas": [
          {
            "name": "Illapel",
            "code": "04201"
          },
          {
            "name": "Canela",
            "code": "04202"
          },
          {
            "name": "Los Vilos",
            "code": "04203"
          },
          {
            "name": "Salamanca",
            "code": "04204"
          }
        ]
      },
      {
        "name": "Limarí",
        "comunas": [
          {
            "name": "Ovalle",
            "code": "04301"
          },
          {
            "name": "Combarbalá",
            "code": "04302"
          },
          {
            "name": "Monte Patria",
            "code": "04303"
          },
          {
            "name": "Punitaqui",
            "code": "04304"
          },
          {
            "name": "Río Hurtado",
            "code": "04305"
          }
        ]
      }
    ]
  },
  {
    "region": "Valparaíso",
    "region_number": "V",
    "region_iso_3166_2": "CL-VS",
    "provincias": [
      {
        "name": "Valparaíso",
        "comunas": [
          {
            "name": "Valparaíso",
            "code": "05101"
          },
          {
            "name": "Casablanca",
            "code": "05102"
          },
          {
            "name": "Concón",
            "code": "05103"
          },
          {
            "name": "Juan Fernández",
            "code": "05104"
          },
          {
            "name": "Puchuncaví",
            "code": "05105"
          },
          {
            "name": "Quintero",
            "code": "05107"
          },
          {
            "name": "Viña del Mar",
            "code": "05109"
          }
        ]
      },
      {
        "name": "Isla de Pascua",
        "comunas": [
          {
            "name": "Isla de Pascua",
            "code": "05201"
          }
        ]
      },
      {
        "name": "Los Andes",
        "comunas": [
          {
            "name": "Los Andes",
            "code": "05301"
          },
          {
            "name": "Calle Larga",
            "code": "05302"
          },
          {
            "name": "Riconada",
            "code": "05303"
          },
          {
            "name": "San Esteban",
            "code": "05304"
          }
        ]
      },
      {
        "name": "Petorca",
        "comunas": [
          {
            "name": "La Ligua",
            "code": "05401"
          },
          {
            "name": "Cabildo",
            "code": "05402"
          },
          {
            "name": "Papudo",
            "code": "05403"
          },
          {
            "name": "Petorca",
            "code": "05404"
          },
          {
            "name": "Zapallar",
            "code": "05405"
          }
        ]
      },
      {
        "name": "Quillota",
        "comunas": [
          {
            "name": "Quillota",
            "code": "05501"
          },
          {
            "name": "La Calera",
            "code": "05502"
          },
          {
            "name": "Hijuelas",
            "code": "05503"
          },
          {
            "name": "La Cruz",
            "code": "05504"
          },
          {
            "name": "Nogales",
            "code": "05506"
          }
        ]
      },
      {
        "name": "San Antonio",
        "comunas": [
          {
            "name": "San Antonio",
            "code": "05601"
          },
          {
            "name": "Algarrobo",
            "code": "05602"
          },
          {
            "name": "Cartagena",
            "code": "05603"
          },
          {
            "name": "El Quisco",
            "code": "05604"
          },
          {
            "name": "El Tabo",
            "code": "05605"
          },
          {
            "name": "Santo Domingo",
            "code": "05606"
          }
        ]
      },
      {
        "name": "San Felipe de Aconcagua",
        "comunas": [
          {
            "name": "San Felipe",
            "code": "05701"
          },
          {
            "name": "Catemu",
            "code": "05702"
          },
          {
            "name": "Llaillay",
            "code": "05703"
          },
          {
            "name": "Panquehue",
            "code": "05704"
          },
          {
            "name": "Putaendo",
            "code": "05705"
          },
          {
            "name": "Santa María",
            "code": "05706"
          }
        ]
      },
      {
        "name": "Marga Marga",
        "comunas": [
          {
            "name": "Quilpué",
            "code": "05801"
          },
          {
            "name": "Limache",
            "code": "05802"
          },
          {
            "name": "Olmué",
            "code": "05803"
          },
          {
            "name": "Villa Alemana",
            "code": "05804"
          }
        ]
      }
    ]
  },
  {
    "region": "Región del Libertador Gral. Bernardo O'Higgins",
    "region_number": "VI",
    "region_iso_3166_2": "CL-LI",
    "provincias": [
      {
        "name": "Cachapoal",
        "comunas": [
          {
            "name": "Rancagua",
            "code": "06101"
          },
          {
            "name": "Codegua",
            "code": "06102"
          },
          {
            "name": "Coinco",
            "code": "06103"
          },
          {
            "name": "Coltauco",
            "code": "06104"
          },
          {
            "name": "Doñihue",
            "code": "06105"
          },
          {
            "name": "Graneros",
            "code": "06106"
          },
          {
            "name": "Las Cabras",
            "code": "06107"
          },
          {
            "name": "Machalí",
            "code": "06108"
          },
          {
            "name": "Malloa",
            "code": "06109"
          },
          {
            "name": "Mostazal",
            "code": "06110"
          },
          {
            "name": "Olivar",
            "code": "06111"
          },
          {
            "name": "Peumo",
            "code": "06112"
          },
          {
            "name": "Pichidegua",
            "code": "06113"
          },
          {
            "name": "Quinta de Tilcoco",
            "code": "06114"
          },
          {
            "name": "Rengo",
            "code": "06115"
          },
          {
            "name": "Requínoa",
            "code": "06116"
          },
          {
            "name": "San Vicente",
            "code": "06117"
          }
        ]
      },
      {
        "name": "Cardenal Caro",
        "comunas": [
          {
            "name": "Pichilemu",
            "code": "06201"
          },
          {
            "name": "La Estrella",
            "code": "06202"
          },
          {
            "name": "Litueche",
            "code": "06203"
          },
          {
            "name": "Marichihue",
            "code": "06204"
          },
          {
            "name": "Navidad",
            "code": "06205"
          },
          {
            "name": "Paredones",
            "code": "06206"
          }
        ]
      },
      {
        "name": "Colchagua",
        "comunas": [
          {
            "name": "San Fernando",
            "code": "06301"
          },
          {
            "name": "Chépica",
            "code": "06302"
          },
          {
            "name": "Chimbarongo",
            "code": "06303"
          },
          {
            "name": "Lolol",
            "code": "06304"
          },
          {
            "name": "Nancagua",
            "code": "06305"
          },
          {
            "name": "Palmilla",
            "code": "06306"
          },
          {
            "name": "Peralillo",
            "code": "06307"
          },
          {
            "name": "Placilla",
            "code": "06308"
          },
          {
            "name": "Pumanque",
            "code": "06309"
          },
          {
            "name": "Santa Cruz",
            "code": "06310"
          }
        ]
      }
    ]
  },
  {
    "region": "Región del Maule",
    "region_number": "VII",
    "region_iso_3166_2": "CL-ML",
    "provincias": [
      {
        "name": "Talca",
        "comunas": [
          {
            "name": "Talca",
            "code": "07101"
          },
          {
            "name": "Constitución",
            "code": "07102"
          },
          {
            "name": "Curepto",
            "code": "07103"
          },
          {
            "name": "Empedrado",
            "code": "07104"
          },
          {
            "name": "Maule",
            "code": "07105"
          },
          {
            "name": "Pelarco",
            "code": "07106"
          },
          {
            "name": "Pencahue",
            "code": "07107"
          },
          {
            "name": "Río Claro",
            "code": "07108"
          },
          {
            "name": "San Clemente",
            "code": "07109"
          },
          {
            "name": "San Rafael",
            "code": "07110"
          }
        ]
      },
      {
        "name": "Cauquenes",
        "comunas": [
          {
            "name": "Cauquenes",
            "code": "07201"
          },
          {
            "name": "Chanco",
            "code": "07202"
          },
          {
            "name": "Pelluhue",
            "code": "07203"
          }
        ]
      },
      {
        "name": "Curicó",
        "comunas": [
          {
            "name": "Curicó",
            "code": "07301"
          },
          {
            "name": "Hualañé",
            "code": "07302"
          },
          {
            "name": "Licantén",
            "code": "07303"
          },
          {
            "name": "Molina",
            "code": "07304"
          },
          {
            "name": "Rauco",
            "code": "07305"
          },
          {
            "name": "Romeral",
            "code": "07306"
          },
          {
            "name": "Sagrada Familia",
            "code": "07307"
          },
          {
            "name": "Teno",
            "code": "07308"
          },
          {
            "name": "Vichuquén",
            "code": "07309"
          }
        ]
      },
      {
        "name": "Linares",
        "comunas": [
          {
            "name": "Linares",
            "code": "07401"
          },
          {
            "name": "Colbún",
            "code": "07402"
          },
          {
            "name": "Longaví",
            "code": "07403"
          },
          {
            "name": "Parral",
            "code": "07404"
          },
          {
            "name": "Retiro",
            "code": "07405"
          },
          {
            "name": "San Javier",
            "code": "07406"
          },
          {
            "name": "Villa Alegre",
            "code": "07407"
          },
          {
            "name": "Yerbas Buenas",
            "code": "07408"
          }
        ]
      }
    ]
  },
  {
    "region": "Región de Ñuble",
    "region_number": "XVI",
    "region_iso_3166_2": "CL-NB",
    "provincias": [
      {
        "name": "Diguillín",
        "comunas": [
          {
            "name": "Chillán",
            "code": "16101"
          },
          {
            "name": "Chillán Viejo",
            "code": "16102"
          },
          {
            "name": "Quillón",
            "code": "16103"
          },
          {
            "name": "Bulnes",
            "code": "16104"
          },
          {
            "name": "San Ignacio",
            "code": "16105"
          },
          {
            "name": "El Carmen",
            "code": "16106"
          },
          {
            "name": "Pinto",
            "code": "16107"
          },
          {
            "name": "Pemuco",
            "code": "16108"
          },
          {
            "name": "Yungay",
            "code": "16109"
          }
        ]
      },
      {
        "name": "Itata",
        "comunas": [
          {
            "name": "Quirihue",
            "code": "16201"
          },
          {
            "name": "Cobquecura",
            "code": "16202"
          },
          {
            "name": "Ninhue",
            "code": "16203"
          },
          {
            "name": "Treguaco",
            "code": "16204"
          },
          {
            "name": "Coelemu",
            "code": "16205"
          },
          {
            "name": "Portezuelo",
            "code": "16206"
          },
          {
            "name": "Ránqui",
            "code": "16207"
          }
        ]
      },
      {
        "name": "Punilla",
        "comunas": [
          {
            "name": "San Carlos",
            "code": "16301"
          },
          {
            "name": "Ñiquén",
            "code": "16302"
          },
          {
            "name": "Coihueco",
            "code": "16303"
          },
          {
            "name": "San Fabián",
            "code": "16304"
          },
          {
            "name": "San Nico",
            "code": "16305"
          }
        ]
      }
    ]
  },
  {
    "region": "Región del Biobío",
    "region_number": "VIII",
    "region_iso_3166_2": "CL-BI",
    "provincias": [
      {
        "name": "Concepción",
        "comunas": [
          {
            "name": "Concepción",
            "code": "08101"
          },
          {
            "name": "Coronel",
            "code": "08102"
          },
          {
            "name": "Chiguayante",
            "code": "08103"
          },
          {
            "name": "Florida",
            "code": "08104"
          },
          {
            "name": "Hualqui",
            "code": "08105"
          },
          {
            "name": "Lota",
            "code": "08106"
          },
          {
            "name": "Penco",
            "code": "08107"
          },
          {
            "name": "San Pedro de la Paz",
            "code": "08108"
          },
          {
            "name": "Santa Juana",
            "code": "08109"
          },
          {
            "name": "Talcahuano",
            "code": "08110"
          },
          {
            "name": "Tomé",
            "code": "08111"
          },
          {
            "name": "Hualpén",
            "code": "08112"
          }
        ]
      },
      {
        "name": "Arauco",
        "comunas": [
          {
            "name": "Lebu",
            "code": "08201"
          },
          {
            "name": "Arauco",
            "code": "08202"
          },
          {
            "name": "Cañete",
            "code": "08203"
          },
          {
            "name": "Contulmo",
            "code": "08204"
          },
          {
            "name": "Curanilahue",
            "code": "08205"
          },
          {
            "name": "Los Álamos",
            "code": "08206"
          },
          {
            "name": "Tirúa",
            "code": "08207"
          }
        ]
      },
      {
        "name": "Biobío",
        "comunas": [
          {
            "name": "Los Ángeles",
            "code": "08301"
          },
          {
            "name": "Antuco",
            "code": "08302"
          },
          {
            "name": "Cabrero",
            "code": "08303"
          },
          {
            "name": "Laja",
            "code": "08304"
          },
          {
            "name": "Mulchén",
            "code": "08305"
          },
          {
            "name": "Nacimiento",
            "code": "08306"
          },
          {
            "name": "Negrete",
            "code": "08307"
          },
          {
            "name": "Quilaco",
            "code": "08308"
          },
          {
            "name": "Quilleco",
            "code": "08309"
          },
          {
            "name": "San Rosendo",
            "code": "08310"
          },
          {
            "name": "Santa Bárbara",
            "code": "08311"
          },
          {
            "name": "Tucapel",
            "code": "08312"
          },
          {
            "name": "Yumbel",
            "code": "08313"
          },
          {
            "name": "Alto Biobío",
            "code": "08314"
          }
        ]
      }
    ]
  },
  {
    "region": "Región de la Araucanía",
    "region_number": "IX",
    "region_iso_3166_2": "CL-AR",
    "provincias": [
      {
        "name": "Cautín",
        "comunas": [
          {
            "name": "Temuco",
            "code": "09101"
          },
          {
            "name": "Carahue",
            "code": "09102"
          },
          {
            "name": "Cunco",
            "code": "09103"
          },
          {
            "name": "Curarrehue",
            "code": "09104"
          },
          {
            "name": "Freire",
            "code": "09105"
          },
          {
            "name": "Galvarino",
            "code": "09106"
          },
          {
            "name": "Gorbea",
            "code": "09107"
          },
          {
            "name": "Lautaro",
            "code": "09108"
          },
          {
            "name": "Loncoche",
            "code": "09109"
          },
          {
            "name": "Melipeuco",
            "code": "09110"
          },
          {
            "name": "Nueva Imperial",
            "code": "09111"
          },
          {
            "name": "Padre Las Casas",
            "code": "09112"
          },
          {
            "name": "Perquenco",
            "code": "09113"
          },
          {
            "name": "Pitrufquén",
            "code": "09114"
          },
          {
            "name": "Pucón",
            "code": "09115"
          },
          {
            "name": "Saavedra",
            "code": "09116"
          },
          {
            "name": "Teodoro Schmidt",
            "code": "09117"
          },
          {
            "name": "Toltén",
            "code": "09118"
          },
          {
            "name": "Vilcún",
            "code": "09119"
          },
          {
            "name": "Villarrica",
            "code": "09120"
          },
          {
            "name": "Cholchol",
            "code": "09121"
          }
        ]
      },
      {
        "name": "Malleco",
        "comunas": [
          {
            "name": "Angol",
            "code": "09201"
          },
          {
            "name": "Collipulli",
            "code": "09202"
          },
          {
            "name": "Curacautín",
            "code": "09203"
          },
          {
            "name": "Ercilla",
            "code": "09204"
          },
          {
            "name": "Lonquimay",
            "code": "09205"
          },
          {
            "name": "Los Sauces",
            "code": "09206"
          },
          {
            "name": "Lumaco",
            "code": "09207"
          },
          {
            "name": "Purén",
            "code": "09208"
          },
          {
            "name": "Renaico",
            "code": "09209"
          },
          {
            "name": "Traiguén",
            "code": "09210"
          },
          {
            "name": "Victoria",
            "code": "09211"
          }
        ]
      }
    ]
  },
  {
    "region": "Región de los Ríos",
    "region_number": "XIV",
    "region_iso_3166_2": "CL-LR",
    "provincias": [
      {
        "name": "Valdivia",
        "comunas": [
          {
            "name": "Valdivia",
            "code": "14101"
          },
          {
            "name": "Corral",
            "code": "14102"
          },
          {
            "name": "Lanco",
            "code": "14103"
          },
          {
            "name": "Los Lagos",
            "code": "14104"
          },
          {
            "name": "Máfil",
            "code": "14105"
          },
          {
            "name": "Mariquina",
            "code": "14106"
          },
          {
            "name": "Paillaco",
            "code": "14107"
          },
          {
            "name": "Panguipulli",
            "code": "14108"
          }
        ]
      },
      {
        "name": "Ranco",
        "comunas": [
          {
            "name": "La Unión",
            "code": "14201"
          },
          {
            "name": "Futrono",
            "code": "14202"
          },
          {
            "name": "Lago Ranco",
            "code": "14203"
          },
          {
            "name": "Río Bueno",
            "code": "14204"
          }
        ]
      }
    ]
  },
  {
    "region": "Región de los Lagos",
    "region_number": "X",
    "region_iso_3166_2": "CL-LL",
    "provincias": [
      {
        "name": "Llanquihue",
        "comunas": [
          {
            "name": "Puerto Montt",
            "code": "10101"
          },
          {
            "name": "Calbuco",
            "code": "10102"
          },
          {
            "name": "Cochamó",
            "code": "10103"
          },
          {
            "name": "Fresia",
            "code": "10104"
          },
          {
            "name": "Frutillar",
            "code": "10105"
          },
          {
            "name": "Los Muermos",
            "code": "10106"
          },
          {
            "name": "Llanquihue",
            "code": "10107"
          },
          {
            "name": "Maullín",
            "code": "10108"
          },
          {
            "name": "Puerto Varas",
            "code": "10109"
          }
        ]
      },
      {
        "name": "Chiloé",
        "comunas": [
          {
            "name": "Castro",
            "code": "10201"
          },
          {
            "name": "Ancud",
            "code": "10202"
          },
          {
            "name": "Chonchi",
            "code": "10203"
          },
          {
            "name": "Curaco de Vélez",
            "code": "10204"
          },
          {
            "name": "Dalcahue",
            "code": "10205"
          },
          {
            "name": "Puqueldón",
            "code": "10206"
          },
          {
            "name": "Queilén",
            "code": "10207"
          },
          {
            "name": "Quellón",
            "code": "10208"
          },
          {
            "name": "Quemchi",
            "code": "10209"
          },
          {
            "name": "Quinchao",
            "code": "10210"
          }
        ]
      },
      {
        "name": "Osorno",
        "comunas": [
          {
            "name": "Osorno",
            "code": "10301"
          },
          {
            "name": "Puerto Octay",
            "code": "10302"
          },
          {
            "name": "Purranque",
            "code": "10303"
          },
          {
            "name": "Puyehue",
            "code": "10304"
          },
          {
            "name": "Río Negro",
            "code": "10305"
          },
          {
            "name": "San Juan de la Costa",
            "code": "10306"
          },
          {
            "name": "San Pablo",
            "code": "10307"
          }
        ]
      },
      {
        "name": "Palena",
        "comunas": [
          {
            "name": "Chaitén",
            "code": "10401"
          },
          {
            "name": "Futaleufú",
            "code": "10402"
          },
          {
            "name": "Hualaihué",
            "code": "10403"
          },
          {
            "name": "Palena",
            "code": "10404"
          }
        ]
      }
    ]
  },
  {
    "region": "Región Aisén del Gral. Carlos Ibañez del Campo",
    "region_number": "XI",
    "region_iso_3166_2": "CL-AI",
    "provincias": [
      {
        "name": "Coyhaique",
        "comunas": [
          {
            "name": "Coihaique",
            "code": "11101"
          },
          {
            "name": "Lago Verde",
            "code": "11102"
          }
        ]
      },
      {
        "name": "Aisén",
        "comunas": [
          {
            "name": "Aisén",
            "code": "11201"
          },
          {
            "name": "Cisnes",
            "code": "11202"
          },
          {
            "name": "Guaitecas",
            "code": "11203"
          }
        ]
      },
      {
        "name": "Capitán Pratt",
        "comunas": [
          {
            "name": "Cochrane",
            "code": "11301"
          },
          {
            "name": "O'Higgins",
            "code": "11302"
          },
          {
            "name": "Tortel",
            "code": "11303"
          }
        ]
      },
      {
        "name": "General Carrera",
        "comunas": [
          {
            "name": "Chile Chico",
            "code": "11401"
          },
          {
            "name": "Río Ibáñez",
            "code": "11402"
          }
        ]
      }
    ]
  },
  {
    "region": "Región de Magallanes y de la Antártica Chilena",
    "region_number": "XII",
    "region_iso_3166_2": "CL-MA",
    "provincias": [
      {
        "name": "Magallanes",
        "comunas": [
          {
            "name": "Punta Arenas",
            "code": "12101"
          },
          {
            "name": "Laguna Blanca",
            "code": "12102"
          },
          {
            "name": "Río Verde",
            "code": "12103"
          },
          {
            "name": "San Gregorio",
            "code": "12104"
          }
        ]
      },
      {
        "name": "Antártica Chilena",
        "comunas": [
          {
            "name": "Cabo de Hornos",
            "code": "12201"
          },
          {
            "name": "Antártica",
            "code": "12202"
          }
        ]
      },
      {
        "name": "Tierra del Fuego",
        "comunas": [
          {
            "name": "Porvenir",
            "code": "12301"
          },
          {
            "name": "Primavera",
            "code": "12302"
          },
          {
            "name": "Timaukel",
            "code": "12303"
          }
        ]
      },
      {
        "name": "Última Esperanza",
        "comunas": [
          {
            "name": "Natales",
            "code": "12401"
          },
          {
            "name": "Torres del Paine",
            "code": "12402"
          }
        ]
      }
    ]
  },
  {
    "region": "Región Metropolitana de Santiago",
    "region_number": "XIII",
    "region_iso_3166_2": "CL-RM",
    "provincias": [
      {
        "name": "Santiago",
        "comunas": [
          {
            "name": "Santiago",
            "code": "13101"
          },
          {
            "name": "Cerrillos",
            "code": "13102"
          },
          {
            "name": "Cerro Navia",
            "code": "13103"
          },
          {
            "name": "Conchalí",
            "code": "13104"
          },
          {
            "name": "El Bosque",
            "code": "13105"
          },
          {
            "name": "Estación Central",
            "code": "13106"
          },
          {
            "name": "Huechuraba",
            "code": "13107"
          },
          {
            "name": "Independencia",
            "code": "13108"
          },
          {
            "name": "La Cisterna",
            "code": "13109"
          },
          {
            "name": "La Florida",
            "code": "13110"
          },
          {
            "name": "La Granja",
            "code": "13111"
          },
          {
            "name": "La Pintana",
            "code": "13112"
          },
          {
            "name": "La Reina",
            "code": "13113"
          },
          {
            "name": "Las Condes",
            "code": "13114"
          },
          {
            "name": "Lo Barnechea",
            "code": "13115"
          },
          {
            "name": "Lo Espejo",
            "code": "13116"
          },
          {
            "name": "Lo Prado",
            "code": "13117"
          },
          {
            "name": "Macul",
            "code": "13118"
          },
          {
            "name": "Maipú",
            "code": "13119"
          },
          {
            "name": "Ñuñoa",
            "code": "13120"
          },
          {
            "name": "Pedro Aguirre Cerda",
            "code": "13121"
          },
          {
            "name": "Peñalolén",
            "code": "13122"
          },
          {
            "name": "Providencia",
            "code": "13123"
          },
          {
            "name": "Pudahuel",
            "code": "13124"
          },
          {
            "name": "Quilicura",
            "code": "13125"
          },
          {
            "name": "Quinta Normal",
            "code": "13126"
          },
          {
            "name": "Recoleta",
            "code": "13127"
          },
          {
            "name": "Renca",
            "code": "13128"
          },
          {
            "name": "San Joaquín",
            "code": "13129"
          },
          {
            "name": "San Miguel",
            "code": "13130"
          },
          {
            "name": "San Ramón",
            "code": "13131"
          },
          {
            "name": "Vitacura",
            "code": "13132"
          }
        ]
      },
      {
        "name": "Cordillera",
        "comunas": [
          {
            "name": "Puente Alto",
            "code": "13201"
          },
          {
            "name": "Pirque",
            "code": "13202"
          },
          {
            "name": "San José de Maipo",
            "code": "13203"
          }
        ]
      },
      {
        "name": "Chacabuco",
        "comunas": [
          {
            "name": "Colina",
            "code": "13301"
          },
          {
            "name": "Lampa",
            "code": "13302"
          },
          {
            "name": "Tiltil",
            "code": "13303"
          }
        ]
      },
      {
        "name": "Maipo",
        "comunas": [
          {
            "name": "San Bernardo",
            "code": "13401"
          },
          {
            "name": "Buin",
            "code": "13402"
          },
          {
            "name": "Calera de Tango",
            "code": "13403"
          },
          {
            "name": "Paine",
            "code": "13404"
          }
        ]
      },
      {
        "name": "Mellipilla",
        "comunas": [
          {
            "name": "Melipilla",
            "code": "13501"
          },
          {
            "name": "Alhué",
            "code": "13502"
          },
          {
            "name": "Curacaví",
            "code": "13503"
          },
          {
            "name": "María Pinto",
            "code": "13504"
          },
          {
            "name": "San Pedro",
            "code": "13505"
          }
        ]
      },
      {
        "name": "Talagante",
        "comunas": [
          {
            "name": "Talagante",
            "code": "13601"
          },
          {
            "name": "El Monte",
            "code": "13602"
          },
          {
            "name": "Isla de Maipo",
            "code": "13603"
          },
          {
            "name": "Padre Hurtado",
            "code": "13604"
          },
          {
            "name": "Peñaflor",
            "code": "13605"
          }
        ]
      }
    ]
  }
]
</file>

<file path="genesis-apis/config/regiones_comunas.js">
// config/regiones_comunas.js
import fetch from 'node-fetch';
import dotenv from 'dotenv';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

let dataCache = null;

// Necesario para usar __dirname en ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function cargarDatos() {
  if (dataCache) {
    return dataCache;
  }

  // 1. Intentar cargar desde la API
  try {
    const response = await fetch(process.env.JSON_COMUNAS);

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    dataCache = await response.json();
    return dataCache;

  } catch (error) {
    console.warn('No se pudo cargar desde la API, usando archivo local:', error.message);
  }

  // 2️. Fallback: cargar desde archivo local
  try {
    const filePath = path.join(__dirname, '../assets/regiones_comunas.json');
    const fileData = await fs.readFile(filePath, 'utf-8');
    dataCache = JSON.parse(fileData);
    return dataCache;

  } catch (error) {
    console.error('Error cargando archivo local de comunas:', error);
    return null;
  }
}

export async function obtenerNombreComunaPorCodigo(codigoBuscado) {
  try {
    const regiones = await cargarDatos();
    if (!regiones) return null;

    for (const region of regiones) {
      for (const provincia of region.provincias) {
        for (const comuna of provincia.comunas) {
          if (comuna.code === codigoBuscado) {
            return comuna.name;
          }
        }
      }
    }

    return null;
  } catch (error) {
    console.error('Error buscando comuna por código:', error);
    return null;
  }
}
</file>

<file path="genesis-apis/middleware/encryptResponse.js">
// middleware/encryptResponse.js
import crypto from 'crypto';

const algorithm = 'aes-256-cbc'; // algoritmo de cifrado
const secretKey = process.env.RESPONSE_ENCRYPTION_KEY; // 32 bytes clave
const ivLength = 16; // para AES, el vector de inicialización es 16 bytes

export function encryptResponse(req, res, next) {
  // Guardamos referencia a la función original
  const originalJson = res.json;

  res.json = function (data) {
    try {
      const iv = crypto.randomBytes(ivLength);
      const cipher = crypto.createCipheriv(algorithm, Buffer.from(secretKey, 'utf8'), iv);

      let encrypted = cipher.update(JSON.stringify(data));
      encrypted = Buffer.concat([encrypted, cipher.final()]);

      // Enviamos el IV junto con el mensaje cifrado en base64 (para que sea texto)
      const payload = iv.toString('hex') + ':' + encrypted.toString('hex');

      // Enviamos la respuesta cifrada
      originalJson.call(this, { encryptedData: payload });
    } catch (error) {
      console.error('Error cifrando la respuesta:', error);
      // En caso de error, mandamos la data sin cifrar para no romper la app
      originalJson.call(this, data);
    }
  };

  next();
}
</file>

<file path="genesis-apis/middleware/key.js">
// middleware/key.js
import dotenv from 'dotenv';

dotenv.config();

export const checkApiKey = (req, res, next) => {
  const clientKey = req.headers['x-api-key'];

  if (!clientKey || clientKey !== process.env.API_KEY) {
    return res.status(403).json({ error: 'Acceso denegado: clave de API inválida' });
  }

  next();
};
</file>

<file path="genesis-apis/models/Comuna.js">
export default class Comuna {
  constructor({ name, code }) {
    this.name = name;
    this.code = code;
  }
}
</file>

<file path="genesis-apis/models/Provincia.js">
import Comuna from './Comuna.js';

export default class Provincia {
  constructor({ name, comunas = [] }) {
    this.name = name;
    this.comunas = comunas.map(comuna => new Comuna(comuna));
  }

  obtenerComunaPorCodigo(codigo) {
    return this.comunas.find(c => c.code === codigo) || null;
  }
}
</file>

<file path="genesis-apis/models/Region.js">
import Provincia from './Provincia.js';

export default class Region {
  constructor({
    region,
    region_number,
    region_iso_3166_2,
    provincias = []
  }) {
    this.name = region;
    this.number = region_number;
    this.iso = region_iso_3166_2;
    this.provincias = provincias.map(p => new Provincia(p));
  }

  obtenerComunaPorCodigo(codigo) {
    for (const provincia of this.provincias) {
      const comuna = provincia.obtenerComunaPorCodigo(codigo);
      if (comuna) return comuna;
    }
    return null;
  }
}
</file>

<file path="genesis-apis/services/calendario.service.js">
// services/calendario.service.js
import Dia from '../models/Dia.js';
import Semana from '../models/Semana.js';
import Mes from '../models/Mes.js';
import { obtenerHolidaysDelYear } from '../config/holidays.js';
import { obtenerCambiosHoraDelYear } from '../config/cambioHora.js';


// ================================
// Helpers
// ================================

function formatearFecha(fecha) {
  const d = String(fecha.getDate()).padStart(2, '0');
  const m = String(fecha.getMonth() + 1).padStart(2, '0');
  const y = fecha.getFullYear();
  return `${d}/${m}/${y}`;
}

function getISOWeekNumber(date) {
  const tmp = new Date(date);
  tmp.setHours(0,0,0,0);
  tmp.setDate(tmp.getDate() + 3 - ((tmp.getDay() + 6) % 7));
  const week1 = new Date(tmp.getFullYear(),0,4);
  return 1 + Math.round(((tmp - week1) / 86400000 - 3 + ((week1.getDay()+6)%7)) / 7);
}


// ================================
// Obtener calendario mensual
// ================================
export async function obtenerCalendarioMes(year, mesNumero) {

  const primerDiaMes = new Date(year, mesNumero - 1, 1);
  const ultimoDiaMes = new Date(year, mesNumero, 0);

  // Ajustar inicio (lunes)
  const inicioSemana = new Date(primerDiaMes);
  const offsetInicio = (inicioSemana.getDay() || 7) - 1;
  inicioSemana.setDate(inicioSemana.getDate() - offsetInicio);

  // Ajustar fin (domingo)
  const finSemana = new Date(ultimoDiaMes);
  const offsetFin = 7 - (finSemana.getDay() || 7);
  finSemana.setDate(finSemana.getDate() + offsetFin);


  // ===============================
  // ⭐ Cargar datos necesarios
  // ===============================
  const yearsNecesarios = new Set([
    inicioSemana.getFullYear(),
    finSemana.getFullYear()
  ]);

  let feriados    = [];
  let cambiosHora = [];

  for (const y of yearsNecesarios) {
    const f = await obtenerHolidaysDelYear(y);
    feriados = feriados.concat(f);

    // obtenerCambiosHoraDelYear es síncrono (usa Intl, no requiere API)
    cambiosHora = cambiosHora.concat(obtenerCambiosHoraDelYear(y));
  }

  // Mapa fecha → cambio_hora para lookup O(1)
  const mapaCambiosHora = {};
  for (const c of cambiosHora) {
    mapaCambiosHora[c.fecha] = {
      tipo:     c.tipo,       // "adelantar" | "atrasar"
      estacion: c.estacion,   // "verano"    | "invierno"
      offset_anterior: c.offset_anterior,
      offset_nuevo:    c.offset_nuevo
    };
  }


  // ===============================
  // Generar semanas
  // ===============================
  const semanas = [];
  let cursor = new Date(inicioSemana);

  while (cursor <= finSemana) {

    const diasSemana = [];

    for (let i=0;i<7;i++) {

      const fechaActual = new Date(cursor);
      const fechaStr    = formatearFecha(fechaActual);

      const diaModel = await Dia.crearDesdeFecha(fechaActual, feriados);

      diasSemana.push({
        numero:          fechaActual.getDate(),
        nombre:          diaModel.nombre,
        abreviacion:     diaModel.abreviacion,
        es_feriado:      diaModel.es_feriado,
        nombre_feriado:  diaModel.nombre_feriado,
        fecha:           fechaStr,
        pertenece_mes:   fechaActual.getMonth() === (mesNumero-1),
        cambio_hora:     mapaCambiosHora[fechaStr] ?? null
      });

      cursor.setDate(cursor.getDate()+1);
    }

    const fechaInicioSemana  = diasSemana[0].fecha;
    const fechaTerminoSemana = diasSemana[6].fecha;

    const fechaInicioReal = new Date(cursor);
    fechaInicioReal.setDate(cursor.getDate() - 7);

    semanas.push(
      new Semana(
        getISOWeekNumber(fechaInicioReal),
        diasSemana,
        fechaInicioSemana,
        fechaTerminoSemana
      )
    );
  }

  return await Mes.crear(mesNumero, semanas);
}
</file>

<file path="genesis-apis/services/comuna.service.js">
import { cargarDatos } from '../config/regiones_comunas.js';

class ComunaService {
  static async obtenerNombrePorCodigo(codigo) {
    const data = await cargarDatos();
    if (!data) return null;

    for (const region of data) {
      for (const provincia of region.provincias) {
        const comuna = provincia.comunas.find(c => c.code === codigo);
        if (comuna) {
          return comuna.name;
        }
      }
    }

    return null;
  }
}

export default ComunaService;
</file>

<file path="genesis-app-web/public/style/cubo-btn.css">
.boton-cubo {
  width: 100px;
  height: 100px;
  background-color: #0d6efd;
  color: white;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  box-shadow: 4px 4px 0 #0a58ca;
  transition: transform 0.1s, box-shadow 0.1s;
  cursor: pointer;
  border-radius: 8px;
  text-align: center;
}

.boton-cubo:hover {
  transform: translate(2px, 2px);
  box-shadow: 2px 2px 0 #0a58ca;
}

.boton-cubo:active {
  transform: translate(4px, 4px);
  box-shadow: none;
}
</file>

<file path="genesis-app-web/public/style/FormularioEmpleado.css">
/* Fondo general de la página */
body {
  background-color: #e9ecef; /* Gris muy claro para el fondo de toda la vista */
}

/* Estilo general del formulario */
form {
  background-color: #dee2e6; /* Gris medio para el formulario */
  border-radius: 10px;
  padding: 20px;
}

/* Fieldsets con fondo más claro (casi blanco) para contraste */
form fieldset {
  background-color: #bfd1e4; /* Gris muy claro */
  border: 1px solid #b9bfc4;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
}

/* Leyenda (título del fieldset) */
form fieldset legend {
  font-weight: 600;
  color: #495057;
}

/* Inputs, selects, etc. */
form input,
form select,
form textarea {
  background-color: #ffffff;
  border: 1px solid #ced4da;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

form input:focus,
form select:focus,
form textarea:focus {
  border-color: #495057;
  box-shadow: 0 0 0 0.2rem rgba(73, 80, 87, 0.25);
}

/* Botón de envío */
form button[type="submit"] {
  background-color: #4d8ac7; /* Gris oscuro */
  color: #fff;
  border: none;
  padding: 10px 20px;
  font-weight: 500;
  transition: background-color 0.2s ease;
}

form button[type="submit"]:hover {
  background-color: #3088e1;
}
</file>

<file path="genesis-app-web/public/vite.svg">
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" aria-hidden="true" role="img" class="iconify iconify--logos" width="31.88" height="32" preserveAspectRatio="xMidYMid meet" viewBox="0 0 256 257"><defs><linearGradient id="IconifyId1813088fe1fbc01fb466" x1="-.828%" x2="57.636%" y1="7.652%" y2="78.411%"><stop offset="0%" stop-color="#41D1FF"></stop><stop offset="100%" stop-color="#BD34FE"></stop></linearGradient><linearGradient id="IconifyId1813088fe1fbc01fb467" x1="43.376%" x2="50.316%" y1="2.242%" y2="89.03%"><stop offset="0%" stop-color="#FFEA83"></stop><stop offset="8.333%" stop-color="#FFDD35"></stop><stop offset="100%" stop-color="#FFA800"></stop></linearGradient></defs><path fill="url(#IconifyId1813088fe1fbc01fb466)" d="M255.153 37.938L134.897 252.976c-2.483 4.44-8.862 4.466-11.382.048L.875 37.958c-2.746-4.814 1.371-10.646 6.827-9.67l120.385 21.517a6.537 6.537 0 0 0 2.322-.004l117.867-21.483c5.438-.991 9.574 4.796 6.877 9.62Z"></path><path fill="url(#IconifyId1813088fe1fbc01fb467)" d="M185.432.063L96.44 17.501a3.268 3.268 0 0 0-2.634 3.014l-5.474 92.456a3.268 3.268 0 0 0 3.997 3.378l24.777-5.718c2.318-.535 4.413 1.507 3.936 3.838l-7.361 36.047c-.495 2.426 1.782 4.5 4.151 3.78l15.304-4.649c2.372-.72 4.652 1.36 4.15 3.788l-11.698 56.621c-.732 3.542 3.979 5.473 5.943 2.437l1.313-2.028l72.516-144.72c1.215-2.423-.88-5.186-3.54-4.672l-25.505 4.922c-2.396.462-4.435-1.77-3.759-4.114l16.646-57.705c.677-2.35-1.37-4.583-3.769-4.113Z"></path></svg>
</file>

<file path="genesis-app-web/src/assets/react.svg">
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" aria-hidden="true" role="img" class="iconify iconify--logos" width="35.93" height="32" preserveAspectRatio="xMidYMid meet" viewBox="0 0 256 228"><path fill="#00D8FF" d="M210.483 73.824a171.49 171.49 0 0 0-8.24-2.597c.465-1.9.893-3.777 1.273-5.621c6.238-30.281 2.16-54.676-11.769-62.708c-13.355-7.7-35.196.329-57.254 19.526a171.23 171.23 0 0 0-6.375 5.848a155.866 155.866 0 0 0-4.241-3.917C100.759 3.829 77.587-4.822 63.673 3.233C50.33 10.957 46.379 33.89 51.995 62.588a170.974 170.974 0 0 0 1.892 8.48c-3.28.932-6.445 1.924-9.474 2.98C17.309 83.498 0 98.307 0 113.668c0 15.865 18.582 31.778 46.812 41.427a145.52 145.52 0 0 0 6.921 2.165a167.467 167.467 0 0 0-2.01 9.138c-5.354 28.2-1.173 50.591 12.134 58.266c13.744 7.926 36.812-.22 59.273-19.855a145.567 145.567 0 0 0 5.342-4.923a168.064 168.064 0 0 0 6.92 6.314c21.758 18.722 43.246 26.282 56.54 18.586c13.731-7.949 18.194-32.003 12.4-61.268a145.016 145.016 0 0 0-1.535-6.842c1.62-.48 3.21-.974 4.76-1.488c29.348-9.723 48.443-25.443 48.443-41.52c0-15.417-17.868-30.326-45.517-39.844Zm-6.365 70.984c-1.4.463-2.836.91-4.3 1.345c-3.24-10.257-7.612-21.163-12.963-32.432c5.106-11 9.31-21.767 12.459-31.957c2.619.758 5.16 1.557 7.61 2.4c23.69 8.156 38.14 20.213 38.14 29.504c0 9.896-15.606 22.743-40.946 31.14Zm-10.514 20.834c2.562 12.94 2.927 24.64 1.23 33.787c-1.524 8.219-4.59 13.698-8.382 15.893c-8.067 4.67-25.32-1.4-43.927-17.412a156.726 156.726 0 0 1-6.437-5.87c7.214-7.889 14.423-17.06 21.459-27.246c12.376-1.098 24.068-2.894 34.671-5.345a134.17 134.17 0 0 1 1.386 6.193ZM87.276 214.515c-7.882 2.783-14.16 2.863-17.955.675c-8.075-4.657-11.432-22.636-6.853-46.752a156.923 156.923 0 0 1 1.869-8.499c10.486 2.32 22.093 3.988 34.498 4.994c7.084 9.967 14.501 19.128 21.976 27.15a134.668 134.668 0 0 1-4.877 4.492c-9.933 8.682-19.886 14.842-28.658 17.94ZM50.35 144.747c-12.483-4.267-22.792-9.812-29.858-15.863c-6.35-5.437-9.555-10.836-9.555-15.216c0-9.322 13.897-21.212 37.076-29.293c2.813-.98 5.757-1.905 8.812-2.773c3.204 10.42 7.406 21.315 12.477 32.332c-5.137 11.18-9.399 22.249-12.634 32.792a134.718 134.718 0 0 1-6.318-1.979Zm12.378-84.26c-4.811-24.587-1.616-43.134 6.425-47.789c8.564-4.958 27.502 2.111 47.463 19.835a144.318 144.318 0 0 1 3.841 3.545c-7.438 7.987-14.787 17.08-21.808 26.988c-12.04 1.116-23.565 2.908-34.161 5.309a160.342 160.342 0 0 1-1.76-7.887Zm110.427 27.268a347.8 347.8 0 0 0-7.785-12.803c8.168 1.033 15.994 2.404 23.343 4.08c-2.206 7.072-4.956 14.465-8.193 22.045a381.151 381.151 0 0 0-7.365-13.322Zm-45.032-43.861c5.044 5.465 10.096 11.566 15.065 18.186a322.04 322.04 0 0 0-30.257-.006c4.974-6.559 10.069-12.652 15.192-18.18ZM82.802 87.83a323.167 323.167 0 0 0-7.227 13.238c-3.184-7.553-5.909-14.98-8.134-22.152c7.304-1.634 15.093-2.97 23.209-3.984a321.524 321.524 0 0 0-7.848 12.897Zm8.081 65.352c-8.385-.936-16.291-2.203-23.593-3.793c2.26-7.3 5.045-14.885 8.298-22.6a321.187 321.187 0 0 0 7.257 13.246c2.594 4.48 5.28 8.868 8.038 13.147Zm37.542 31.03c-5.184-5.592-10.354-11.779-15.403-18.433c4.902.192 9.899.29 14.978.29c5.218 0 10.376-.117 15.453-.343c-4.985 6.774-10.018 12.97-15.028 18.486Zm52.198-57.817c3.422 7.8 6.306 15.345 8.596 22.52c-7.422 1.694-15.436 3.058-23.88 4.071a382.417 382.417 0 0 0 7.859-13.026a347.403 347.403 0 0 0 7.425-13.565Zm-16.898 8.101a358.557 358.557 0 0 1-12.281 19.815a329.4 329.4 0 0 1-23.444.823c-7.967 0-15.716-.248-23.178-.732a310.202 310.202 0 0 1-12.513-19.846h.001a307.41 307.41 0 0 1-10.923-20.627a310.278 310.278 0 0 1 10.89-20.637l-.001.001a307.318 307.318 0 0 1 12.413-19.761c7.613-.576 15.42-.876 23.31-.876H128c7.926 0 15.743.303 23.354.883a329.357 329.357 0 0 1 12.335 19.695a358.489 358.489 0 0 1 11.036 20.54a329.472 329.472 0 0 1-11 20.722Zm22.56-122.124c8.572 4.944 11.906 24.881 6.52 51.026c-.344 1.668-.73 3.367-1.15 5.09c-10.622-2.452-22.155-4.275-34.23-5.408c-7.034-10.017-14.323-19.124-21.64-27.008a160.789 160.789 0 0 1 5.888-5.4c18.9-16.447 36.564-22.941 44.612-18.3ZM128 90.808c12.625 0 22.86 10.235 22.86 22.86s-10.235 22.86-22.86 22.86s-22.86-10.235-22.86-22.86s10.235-22.86 22.86-22.86Z"></path></svg>
</file>

<file path="genesis-app-web/src/components/crear_horarios/SemanasAccordion.jsx">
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
                    if (dia.esFeriado) emojis += " 🎉";
                    if (dia.cumpleanios && dia.cumpleanios.length > 0) emojis += " 🎂";

                    let popoverMsgs = [];
                    if (dia.esFeriado) popoverMsgs.push(`Feriado: ${dia.nombreFeriado}`);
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
</file>

<file path="genesis-app-web/src/components/registrar_horas_libro/HorasLibroTabs.jsx">
// src/components/registrar_horas_libro/HorasLibroTabs.jsx
import React, { useEffect, useState, useCallback, useRef } from "react";
import { useParams } from "react-router-dom";
import { getHorasLibro } from "../../utils/apis/api-app/get";
import TablasSemanas from "./TablasSemanas";

const INTERVALO_MS = 30000;

function HorasLibroTabs({ semanas, mes, anio, idSucursal, mesInicio, anioInicio, mesFin, anioFin }) {

  const [empleados, setEmpleados] = useState([]);
  const [cacheData, setCacheData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [ultimaActualizacion, setUltimaActualizacion] = useState(null);
  const cargadoRef = useRef(false); // 👈 evita cargas duplicadas

  const cargarDatos = useCallback(async (mostrarLoading = false) => {
    if (!idSucursal || !mesInicio || !anioInicio || !mesFin || !anioFin) return;

    if (mostrarLoading) setLoading(true);
    try {
      const data = await getHorasLibro(mesInicio, anioInicio, mesFin, anioFin);
      setCacheData(data);
      setUltimaActualizacion(new Date());
      cargadoRef.current = true; // 👈 marca como cargado
    } catch (err) {
      console.error("Error cargando horas libro:", err);
      setCacheData(null);
    } finally {
      if (mostrarLoading) setLoading(false);
    }
  }, [idSucursal, mesInicio, anioInicio, mesFin, anioFin]);

  const semanasFiltradas = semanas.filter(semana =>
    semana.dias.some(d => {
      const [, mm, yyyy] = d.fecha.split("/");
      return parseInt(mm) === mes && parseInt(yyyy) === anio;
    })
  );

  // Función que actualiza cacheData localmente sin llamar a la API
  const handleGuardarHoras = useCallback((idEmpleado, horasActualizadas) => {
    setCacheData(prev => {
      if (!prev) return prev;
      return prev.map(suc => ({
        ...suc,
        empleados: suc.empleados.map(emp => {
          if (emp.id_empleado !== idEmpleado) return emp;

          // Combina: quita los registros del empleado que se editaron y agrega los nuevos
          const fechasActualizadas = horasActualizadas.map(h => h.fecha);
          const horasAntiguas = emp.horas_libro.filter(
            h => !fechasActualizadas.includes(h.fecha)
          );

          return {
            ...emp,
            horas_libro: [...horasAntiguas, ...horasActualizadas]
              .sort((a, b) => a.fecha.localeCompare(b.fecha))
          };
        })
      }));
    });
  }, []);

  // ── Carga inicial: solo si no se ha cargado antes ──
  useEffect(() => {
    if (cargadoRef.current) return; // 👈 ya cargado, no repetir
    cargarDatos(true);
  }, [cargarDatos]);

  // ── Polling: refresca el cache sin mostrar loading ──
  useEffect(() => {
    const intervalo = setInterval(() => {
      cargarDatos(false);
    }, INTERVALO_MS);
    return () => clearInterval(intervalo);
  }, [cargarDatos]);

  // ── Sin filtro por mes → pasa todos los registros ──
  useEffect(() => {
    if (!cacheData || !idSucursal) return;

    const sucursalData = cacheData.find(s => s.id_sucursal === idSucursal);
    if (!sucursalData) {
      setEmpleados([]);
      return;
    }

    setEmpleados(sucursalData.empleados); // 👈 sin filtrar por mes
  }, [cacheData, idSucursal]);

  if (loading) return <p className="text-center mt-3">Cargando empleados...</p>;

  if (empleados.length === 0) {
    return <p className="text-center text-muted mt-3">No hay empleados en esta sucursal.</p>;
  }

  return (
    <div>
      {/* Última actualización */}
      <div className="text-end mb-2">
        <small className="text-muted">
          <i className="bi bi-arrow-clockwise me-1"></i>
          Actualizado: {ultimaActualizacion?.toLocaleTimeString("es-ES")}
        </small>
      </div>

      {/* NAV TABS */}
      <nav>
        <div className="nav nav-tabs flex-wrap" id="nav-tab" role="tablist">
          {empleados.map((emp, index) => (
            <button
              key={emp.id_empleado}
              className={`nav-link ${index === 0 ? "active" : ""}`}
              id={`nav-${emp.id_empleado}-tab`}
              data-bs-toggle="tab"
              data-bs-target={`#nav-${emp.id_empleado}`}
              type="button"
              role="tab"
              aria-controls={`nav-${emp.id_empleado}`}
              aria-selected={index === 0 ? "true" : "false"}
            >
              {emp.apodo || `${emp.nombre} ${emp.ap_paterno.charAt(0)}.`}
            </button>
          ))}
        </div>
      </nav>

      {/* TAB CONTENT */}
      <div className="tab-content" id="nav-tabContent">
        {empleados.map((emp, index) => (
          <div
            key={emp.id_empleado}
            className={`tab-pane fade ${index === 0 ? "show active" : ""}`}
            id={`nav-${emp.id_empleado}`}
            role="tabpanel"
            aria-labelledby={`nav-${emp.id_empleado}-tab`}
            tabIndex="0"
          >
            <div className="mt-3">
              <TablasSemanas
                semanas={semanasFiltradas}
                idEmpleado={emp.id_empleado}
                horasLibro={emp.horas_libro}
                cantHoras={emp.cant_horas}   // 👈
                onGuardar={handleGuardarHoras}
                mes={mes}
                anio={anio}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HorasLibroTabs;
</file>

<file path="genesis-app-web/src/components/registrar_horas_libro/SemanaTabla.jsx">
// src/components/registrar_horas_libro/SemanaTabla.jsx
import React, { useState, useEffect } from "react";
import { postHorasLibro } from "../../utils/apis/api-app/post";
import { putHorasLibro }  from "../../utils/apis/api-app/put";
import { deleteHorasLibro } from "../../utils/apis/api-app/delete";
import Alerts from "../Alerts";

const normalizarHora = (hora) => hora?.slice(0, 5) ?? "";

const calcularTotalSemana = (dias) => {
  let totalMin = 0;
  dias.forEach(d => {
    if (d.total_hora) {
      const [h, m] = d.total_hora.split(":").map(Number);
      totalMin += h * 60 + m;
    }
  });
  if (totalMin === 0) return "—";
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return `${h}h ${m > 0 ? m + "m" : ""}`.trim();
};

const toMin = (hora) => {
  if (!hora) return 0;
  const partes = hora.split(":").map(Number);
  return partes[0] * 60 + (partes[1] ?? 0);
};

const calcularTotal = (entrada, salida) => {
  if (!entrada || !salida) return null;
  let diff = toMin(salida) - toMin(entrada);
  if (diff <= 0) diff += 1440; // nocturno
  const h = Math.floor(diff / 60);
  const m = diff % 60;
  return `${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}:00`;
};

function SemanaTabla({ semana, idEmpleado, horasLibro = [], cantHoras = null, onGuardar }) {
  const [data, setData]           = useState([]);
  const [editando, setEditando]   = useState(false);
  const [snapshot, setSnapshot]   = useState([]);
  const [alerta, setAlerta]       = useState(null);
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    if (!semana?.dias) return;
    if (editando) return;

    const nuevaData = semana.dias.map(dia => {
      const [dd, mm, yyyy] = dia.fecha.split("/");
      const fechaApi = `${yyyy}-${mm}-${dd}`;
      const registro = horasLibro.find(r => r.fecha === fechaApi);

      return {
        fecha:        dia.fecha,
        fechaApi,
        texto:        dia.texto,
        mes:          parseInt(mm),
        anio:         parseInt(yyyy),
        hora_entrada: registro ? normalizarHora(registro.hora_entrada) : "",
        hora_salida:  registro ? normalizarHora(registro.hora_salida)  : "",
        total_hora:   registro?.total_hora ?? null,
        existeEnBD:   !!registro
      };
    });

    setData(nuevaData);
  }, [semana, horasLibro, editando]);

  // ── Detectar semana con múltiples meses ──
  const mesesEnSemana    = [...new Set(data.map(d => `${d.anio}-${d.mes}`))];
  const esSemanaMultiple = mesesEnSemana.length > 1;

  // ── Totales por mes ──
  const totalesPorMes = {};
  mesesEnSemana.forEach(key => {
    const diasDelMes = data.filter(d => `${d.anio}-${d.mes}` === key && d.total_hora);
    let totalMin = 0;
    diasDelMes.forEach(d => {
      const [h, m] = d.total_hora.split(":").map(Number);
      totalMin += h * 60 + m;
    });
    const h = Math.floor(totalMin / 60);
    const m = totalMin % 60;
    totalesPorMes[key] = totalMin > 0 ? `${h}h ${m > 0 ? m + "m" : ""}`.trim() : "—";
  });

  const totalSemana = calcularTotalSemana(data.filter(d => d.total_hora));

  const nombreMes = (key) => {
    const [yyyy, mm] = key.split("-");
    return new Date(parseInt(yyyy), parseInt(mm) - 1, 1)
      .toLocaleDateString("es-ES", { month: "long" })
      .replace(/^\w/, c => c.toUpperCase());
  };

  // ── Horas extra de la semana ──
  const limiteMin   = toMin(cantHoras);
  const totalMinNum = data.reduce((acc, d) => acc + (d.total_hora ? toMin(d.total_hora) : 0), 0);
  const extraMin    = limiteMin > 0 && totalMinNum > limiteMin ? totalMinNum - limiteMin : 0;
  const horasExtra  = extraMin > 0
    ? `${Math.floor(extraMin / 60)}h ${extraMin % 60 > 0 ? (extraMin % 60) + "m" : ""}`.trim()
    : "—";

  // ── Handlers ──
  const handleEditar = () => {
    setSnapshot(data.map(d => ({ ...d })));
    setEditando(true);
    setAlerta(null);
  };

  const handleCancelar = () => {
    setData(snapshot);
    setEditando(false);
    setAlerta(null);
  };

  const handleChange = (fechaApi, campo, valor) => {
    setData(prev => prev.map(d => {
      if (d.fechaApi !== fechaApi) return d;
      const nuevo = { ...d, [campo]: valor };
      nuevo.total_hora = calcularTotal(nuevo.hora_entrada, nuevo.hora_salida);
      return nuevo;
    }));
  };

  const handleGuardar = async () => {
    setGuardando(true);
    setAlerta(null);
    try {
      for (const dia of data) {
        const tieneEntrada = !!dia.hora_entrada;
        const tieneSalida  = !!dia.hora_salida;
        const snap         = snapshot.find(s => s.fechaApi === dia.fechaApi);

        if (!tieneEntrada && !tieneSalida && dia.existeEnBD) {
          await deleteHorasLibro(idEmpleado, dia.fechaApi);
          continue;
        }

        if (!tieneEntrada && !tieneSalida) continue;

        if (tieneEntrada !== tieneSalida) {
          setAlerta({ tipo: "warning", mensaje: `El día ${dia.texto} tiene solo entrada o solo salida.` });
          setGuardando(false);
          return;
        }

        const cambioEntrada = dia.hora_entrada !== snap?.hora_entrada;
        const cambioSalida  = dia.hora_salida  !== snap?.hora_salida;
        if (!cambioEntrada && !cambioSalida) continue;

        if (dia.existeEnBD) {
          await putHorasLibro({
            id_empleado:  idEmpleado,
            fecha:        dia.fechaApi,
            hora_entrada: dia.hora_entrada,
            hora_salida:  dia.hora_salida
          });
        } else {
          await postHorasLibro({
            id_empleado:  idEmpleado,
            fecha:        dia.fechaApi,
            hora_entrada: dia.hora_entrada,
            hora_salida:  dia.hora_salida
          });
        }
      }

      const horasActualizadas = data
        .filter(d => d.hora_entrada && d.hora_salida)
        .map(d => ({
          fecha:        d.fechaApi,
          hora_entrada: d.hora_entrada + ":00",
          hora_salida:  d.hora_salida  + ":00",
          total_hora:   d.total_hora
        }));
      onGuardar?.(idEmpleado, horasActualizadas);

      setAlerta({ tipo: "success", mensaje: "Horas guardadas correctamente." });
      setEditando(false);
    } catch (err) {
      setAlerta({ tipo: "danger", mensaje: "Error al guardar. Intenta nuevamente." });
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="mb-4">
      {alerta && (
        <Alerts tipo={alerta.tipo} mensaje={alerta.mensaje} onClose={() => setAlerta(null)} />
      )}

      {/* Botones */}
      <div className="d-flex justify-content-end gap-2 mb-2">
        {!editando ? (
          <button className="btn btn-outline-warning btn-sm" onClick={handleEditar}>
            <i className="bi bi-pencil me-1"></i> Editar
          </button>
        ) : (
          <>
            <button className="btn btn-success btn-sm" onClick={handleGuardar} disabled={guardando}>
              <i className="bi bi-save me-1"></i> {guardando ? "Guardando..." : "Guardar"}
            </button>
            <button className="btn btn-secondary btn-sm" onClick={handleCancelar}>
              <i className="bi bi-x-lg me-1"></i> Cancelar
            </button>
          </>
        )}
      </div>

      <div className="table-responsive">
        <table className="table table-bordered text-center align-middle">
          <thead className="table-light">
            <tr>
              <th>DÍA</th>
              {data.map(dia => (
                <th key={dia.fechaApi}>{dia.texto}</th>
              ))}
              {esSemanaMultiple && mesesEnSemana.map(key => (
                <th key={key} className="table-secondary" style={{ fontSize: "0.8rem", minWidth: 80 }}>
                  Total {nombreMes(key)}
                </th>
              ))}
              <th className="fw-bold">TOTAL SEMANA</th>
              {/* 👇 Solo mostrar columna si hay jornada con límite */}
              {limiteMin > 0 && (
                <th className="fw-bold text-danger">HORAS EXTRA</th>
              )}
            </tr>
          </thead>
          <tbody>

            {/* ENTRADA */}
            <tr>
              <th>ENTRADA</th>
              {data.map(dia => (
                <td key={dia.fechaApi}>
                  {editando ? (
                    <input
                      type="time"
                      className="form-control form-control-sm text-center"
                      value={dia.hora_entrada}
                      onChange={e => handleChange(dia.fechaApi, "hora_entrada", e.target.value)}
                    />
                  ) : (
                    dia.hora_entrada || <span className="text-muted">—</span>
                  )}
                </td>
              ))}
              {esSemanaMultiple && mesesEnSemana.map(key => (
                <td key={key} rowSpan="3" className="fw-bold align-middle table-secondary" style={{ fontSize: "0.85rem" }}>
                  {totalesPorMes[key]}
                </td>
              ))}
              <td rowSpan="3" className="fw-bold align-middle fs-6">{totalSemana}</td>
              {/* 👇 Horas extra con rowSpan 3 */}
              {limiteMin > 0 && (
                <td rowSpan="3" className="fw-bold align-middle fs-6 text-danger">
                  {horasExtra}
                </td>
              )}
            </tr>

            {/* SALIDA */}
            <tr>
              <th>SALIDA</th>
              {data.map(dia => (
                <td key={dia.fechaApi}>
                  {editando ? (
                    <input
                      type="time"
                      className="form-control form-control-sm text-center"
                      value={dia.hora_salida}
                      onChange={e => handleChange(dia.fechaApi, "hora_salida", e.target.value)}
                    />
                  ) : (
                    dia.hora_salida || <span className="text-muted">—</span>
                  )}
                </td>
              ))}
            </tr>

            {/* TOTAL */}
            <tr>
              <th>TOTAL</th>
              {data.map(dia => (
                <td key={dia.fechaApi}>
                  {dia.total_hora
                    ? normalizarHora(dia.total_hora)
                    : <span className="text-muted">—</span>
                  }
                </td>
              ))}
            </tr>

          </tbody>
        </table>
      </div>
    </div>
  );
}

export default SemanaTabla;
</file>

<file path="genesis-app-web/src/components/registrar_horas_libro/TablasSemanas.jsx">
// src/components/registrar_horas_libro/TablasSemanas.jsx
import React from "react";
import SemanaTabla from "./SemanaTabla";

// Convierte "HH:MM:SS" o "HH:MM" a minutos
const toMin = (hora) => {
  if (!hora) return 0;
  const partes = hora.split(":").map(Number);
  return partes[0] * 60 + (partes[1] ?? 0);
};

const formatMin = (min) => {
  if (min <= 0) return "—";
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${h}h ${m > 0 ? m + "m" : ""}`.trim();
};

const calcularResumen = (semanas, horasLibro, mes, anio, cantHoras) => {
  let totalMin         = 0;
  let totalDomingosMin = 0;
  let totalExtrasMin   = 0;
  const limiteMin      = toMin(cantHoras); // 0 si es null (por hora)

  semanas.forEach(semana => {
    let semanaMin = 0;

    semana.dias.forEach((dia, idx) => {
      const [dd, mm, yyyy] = dia.fecha.split("/");
      if (parseInt(mm) !== mes || parseInt(yyyy) !== anio) return;

      const fechaApi  = `${yyyy}-${mm}-${dd}`;
      const registro  = horasLibro.find(r => r.fecha === fechaApi);
      if (!registro?.total_hora) return;

      const min = toMin(registro.total_hora);
      totalMin  += min;
      semanaMin += min;

      if (idx === 6) totalDomingosMin += min;
    });

    // 🔹 Horas extra de esta semana
    if (limiteMin > 0 && semanaMin > limiteMin) {
      totalExtrasMin += semanaMin - limiteMin;
    }
  });

  return {
    totalMes:      formatMin(totalMin),
    totalDomingos: formatMin(totalDomingosMin),
    totalExtras:   formatMin(totalExtrasMin),
  };
};

function TablasSemanas({ semanas, idEmpleado, horasLibro = [], cantHoras = null, onGuardar, mes, anio }) {
  if (!semanas || semanas.length === 0) {
    return <p className="mt-3">No hay semanas disponibles.</p>;
  }

  const { totalMes, totalDomingos, totalExtras } = calcularResumen(
    semanas, horasLibro, mes, anio, cantHoras
  );

  return (
    <div>
      <div className="accordion" id={`accordionSemanas-${idEmpleado}`}>
        {semanas.map((semana, index) => {
          const collapseId = `collapseSemana${idEmpleado}-${index}`;
          const headingId  = `headingSemana${idEmpleado}-${index}`;
          return (
            <div className="accordion-item" key={index}>
              <h2 className="accordion-header" id={headingId}>
                <button
                  className={`accordion-button ${index !== 0 ? "collapsed" : ""}`}
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target={`#${collapseId}`}
                  aria-expanded={index === 0 ? "true" : "false"}
                  aria-controls={collapseId}
                >
                  Semana {index + 1}
                </button>
              </h2>
              <div
                id={collapseId}
                className={`accordion-collapse collapse ${index === 0 ? "show" : ""}`}
                aria-labelledby={headingId}
              >
                <div className="accordion-body p-0">
                  <SemanaTabla
                    semana={semana}
                    idEmpleado={idEmpleado}
                    horasLibro={horasLibro}
                    cantHoras={cantHoras}   // 👈
                    onGuardar={onGuardar}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Resumen del mes ── */}
      <div className="mt-3 d-inline-block">
        <table className="table table-bordered table-sm text-center align-middle mb-0">
          <thead className="table-secondary">
            <tr>
              <th>Total MES</th>
              <th>Total DOMINGOS</th>
              <th>Total HORAS EXTRA</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="fw-bold fs-6">{totalMes}</td>
              <td className="fw-bold fs-6">{totalDomingos}</td>
              <td className="fw-bold fs-6 text-danger">{totalExtras}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TablasSemanas;
</file>

<file path="genesis-app-web/src/components/ver_horarios/SemanasLista.jsx">
// src/components/SemanasLista.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { date_toReadable } from "../../utils/normalizers/fecha.js";

function SemanasLista({ semanas }) {
  const navigate = useNavigate();

  const irAVerHorarios = (fechaInicio, fechaFin) => {
    // "23/02/2026" → "23-02-2026"
    const inicio = fechaInicio.replaceAll("/", "-");
    const fin    = fechaFin.replaceAll("/", "-");
    navigate(`/ver+horarios/${inicio}_${fin}`);
  };

  return (
    <ul className="list-group">
      {semanas.map((semana, index) => {
        const fechaInicio = semana[0]?.fecha;
        const fechaFin = semana[semana.length - 1]?.fecha;

        return (
            <li
                key={index}
                className="list-group-item d-flex justify-content-between"
                onClick={() => irAVerHorarios(fechaInicio, fechaFin)}
                style={{ cursor: "pointer" }}
                role="button"
            >
                <strong>{`${index + 1}° Semana:`}</strong> {date_toReadable(fechaInicio)} - {date_toReadable(fechaFin)}
                <span
                  className="icon-link icon-link-hover text-primary"
                  style={{ "--bs-link-hover-color-rgb": "25, 135, 84" }}
                >
                  Ver Horario
                  <i className="bi bi-arrow-right ms-1"></i>
                </span>
            </li>
        );
      })}
    </ul>
  );
}

export default SemanasLista;
</file>

<file path="genesis-app-web/src/components/BadgeDisponibilidad.jsx">
// src/components/BadgeDisponibilidad.jsx
import React from "react";

/**
 * Mapea valores normalizados (trim + lowercase) a clases de bootstrap
 * Añade aquí los casos que uses en tu BD.
 */
const AVAILABILITY_MAP = {
  "disponible": "success",
  "vacaciones": "warning",
  "no disponible": "danger",
  "nodisponible": "danger", // por si viene sin espacio
  "licencia": "info",
  "baja": "danger",
  "media": "warning",
  "alta": "success",
  // agrega más aliases si tu SP devuelve otros textos
};

function BadgeDisponibilidad({ disponibilidad }) {
  const raw = (disponibilidad ?? "").toString().trim().toLowerCase();

  // Normalizar acentos (opcional): convierte "DISPÓNIBLE" -> "disponible"
  const normalize = (s) =>
    s
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "") // quitar diacríticos
      .replace(/\s+/g, " ")
      .trim();

  const key = normalize(raw);
  const color = AVAILABILITY_MAP[key] || "secondary";

  // Usamos text-bg-* (Bootstrap 5.2+). También añadimos bg-* por compatibilidad.
  const className = `badge text-bg-${color} bg-${color} ms-2`;

  return <span className={className}>{disponibilidad || "Desconocido"}</span>;
}

export default BadgeDisponibilidad;
</file>

<file path="genesis-app-web/src/components/BadgeFuncion.jsx">
// src/components/BadgeFuncion.jsx
import React from "react";

// 🔹 Función que calcula el color de texto (blanco o negro) según el fondo
const getContraste = (color) => {
  if (!color) return "#fff";

  // Convertir hex a RGB
  let c = color.charAt(0) === "#" ? color.substring(1) : color;
  if (c.length === 3) {
    c = c.split("").map((ch) => ch + ch).join("");
  }

  const r = parseInt(c.substring(0, 2), 16);
  const g = parseInt(c.substring(2, 4), 16);
  const b = parseInt(c.substring(4, 6), 16);

  // Calcular brillo según fórmula de luminancia perceptual
  const brillo = (r * 299 + g * 587 + b * 114) / 1000;

  // Si es muy claro → texto negro, si es oscuro → texto blanco
  return brillo > 150 ? "#000" : "#fff";
};

const BadgeFuncion = ({ nombre, color = "#6c757d", editable, onDelete }) => {
  const textoColor = getContraste(color);

  return (
    <div className="position-relative me-2 mb-2 d-inline-block">
      <span
        className="badge"
        style={{
          backgroundColor: color,
          color: textoColor,
          padding: "0.6em 0.9em",
          fontSize: "0.875rem",
          borderRadius: "1rem",
          userSelect: "none",
        }}
      >
        {nombre}
      </span>

      {/* Botón para eliminar, solo si editable */}
      {editable && (
        <button
          type="button"
          className="position-absolute top-0 start-100 translate-middle p-1 bg-danger border border-light rounded-circle"
          style={{
            width: "18px",
            height: "18px",
            lineHeight: "1",
          }}
          onClick={onDelete}
        >
          <span
            className="text-white fw-bold"
            style={{ fontSize: "10px" }}
          >
            ×
          </span>
        </button>
      )}
    </div>
  );
};

export default BadgeFuncion;
</file>

<file path="genesis-app-web/src/components/BotonCubo.jsx">
// src/components/BotnCubo.jsx
import React, { useEffect, useRef } from "react";

function BotonCubo({ texto = "Texto", onClick, popover, color }) {
  const btnRef = useRef(null);
  const popoverInstanceRef = useRef(null);

  useEffect(() => {
    const el = btnRef.current;
    if (!el) return;

    if (popoverInstanceRef.current) {
      try { popoverInstanceRef.current.dispose(); } catch (e) {}
      popoverInstanceRef.current = null;
    }

    if (popover && window.bootstrap && window.bootstrap.Popover) {
      el.setAttribute("data-bs-toggle", "popover");

      popoverInstanceRef.current = new window.bootstrap.Popover(el, {
        content: popover,
        trigger: "hover",
        placement: "top",
        container: "body",
      });
    } else {
      el.removeAttribute("data-bs-toggle");
    }

    return () => {
      if (popoverInstanceRef.current) {
        try { popoverInstanceRef.current.dispose(); } catch (e) {}
        popoverInstanceRef.current = null;
      }
    };
  }, [popover]);

  return (
    <button
      ref={btnRef}
      className="boton-cubo btn btn-primary"
      onClick={onClick}
      style={color ? { backgroundColor: color, borderColor: color } : {}}
    >
      {texto}
    </button>
  );
}

export default BotonCubo;
</file>

<file path="genesis-app-web/src/components/CardInformation.jsx">
// src/components/CardInformation.jsx
import React from 'react';

const CardInformation = ({ imagen, texto }) => {
  return (
    <div className="container d-flex shadow rounded overflow-hidden" style={{ maxWidth: '1000px' }}>
      {/* Imagen */}
      <div className="w-50">
        <img
          src={imagen}
          alt="Imagen informativa"
          className="img-fluid h-100 w-100 object-fit-cover"
        />
      </div>

      {/* Texto */}
      <div className="w-50 p-5 d-flex align-items-center bg-white">
        <p className="fs-5">{texto}</p>
      </div>
    </div>
  );
};

export default CardInformation;
</file>

<file path="genesis-app-web/src/components/Select.jsx">
// src/components/Select.jsx
import React, { useState } from "react";

function Select({
  label = "Open this select menu",
  options = [], // Array de { value, label }
  value = "",
  onChange = () => {},
  required = false,
}) {
  const handleChange = (e) => {
    onChange(e.target.value);
  };

  return (
    <select
      className="form-select"
      aria-label={label}
      value={value}
      onChange={handleChange}
      required={required}
    >
      <option value="" disabled>
        {label}
      </option>
      {options.map(({ value, label }, index) => (
        <option key={index} value={value}>
          {label}
        </option>
      ))}
    </select>
  );
}

export default Select;
</file>

<file path="genesis-app-web/src/pages/GestionCuentas.jsx">
import { useEffect, useState } from "react";
import { getCuentasByLocal } from "../utils/apis/api-app/get";
import TablaCuentas from "../components/cuentas/TablaCuentas.jsx";
import FormCrearCuenta from "../components/cuentas/FormCrearCuenta.jsx";
import ModalEditarCuenta from "../components/cuentas/ModalEditarCuenta.jsx";
import ModalEliminarCuenta from "../components/cuentas/ModalEliminarCuenta.jsx";

function GestionCuentas() {
  const [data, setData]             = useState(null);
  const [loading, setLoading]       = useState(true);
  const [creando, setCreando]       = useState(false);
  const [editando, setEditando]     = useState(null);   // cuenta o null
  const [eliminando, setEliminando] = useState(null);   // cuenta o null

  useEffect(() => {
    const cargar = async () => {
      try {
        const res = await getCuentasByLocal();
        setData(res);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    cargar();
  }, []);

  const handleCreado = (nuevaCuenta) => {
    // Enriquecer con sucursales completas para mostrar badges
    const sucursalesCompletas = (nuevaCuenta.sucursales ?? []).map((s) => {
      const suc = data.sucursales_local?.find((sl) => sl.id_sucursal === s.id_sucursal);
      return suc ? { ...s, nombre: suc.nombre, codigo_css: suc.codigo_css } : s;
    });

    setData((prev) => ({
      ...prev,
      cuentas: [...(prev.cuentas ?? []), { ...nuevaCuenta, sucursales: sucursalesCompletas }]
        .sort((a, b) => a.apellido.localeCompare(b.apellido)),
    }));
    setCreando(false);
  };

  const handleSucursalActualizada = (id_cuenta, sucursalNueva) => {
    setData((prev) => ({
      ...prev,
      cuentas: prev.cuentas.map((c) =>
        c.id_cuenta === id_cuenta
          ? {
              ...c,
              sucursales: [{
                id_sucursal: sucursalNueva.id_sucursal,
                nombre:      sucursalNueva.nombre,
                codigo_css:  sucursalNueva.codigo_css,
                registro:    new Date().toISOString(),
              }],
            }
          : c
      ),
    }));
    setEditando(null);
  };

  const handleEliminado = (id_cuenta) => {
    setData((prev) => ({
      ...prev,
      cuentas: prev.cuentas.filter((c) => c.id_cuenta !== id_cuenta),
    }));
    setEliminando(null);
  };

  if (loading) {
    return (
      <div className="container mt-4 text-center text-muted">
        <div className="spinner-border spinner-border-sm me-2" />
        Cargando cuentas...
      </div>
    );
  }

  if (!data) {
    return (
      <div className="container mt-4">
        <p className="text-danger">No se pudieron cargar las cuentas.</p>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="mb-0">Gestión de Cuentas</h3>
        {!creando && (
          <button className="btn btn-primary btn-sm" onClick={() => setCreando(true)}>
            <i className="bi bi-person-plus me-1"></i> Crear cuenta
          </button>
        )}
      </div>

      {creando && (
        <FormCrearCuenta
          sucursales={data.sucursales_local ?? []}
          tiposCuenta={data.tipos_cuenta ?? []}
          onCreado={handleCreado}
          onCancelar={() => setCreando(false)}
        />
      )}

      <TablaCuentas
        miCuenta={data.mi_cuenta}
        cuentas={data.cuentas ?? []}
        onEditar={(cuenta) => setEditando(cuenta)}
        onEliminar={(cuenta) => setEliminando(cuenta)}
      />

      {editando && (
        <ModalEditarCuenta
          cuenta={editando}
          sucursales={data.sucursales_local ?? []}
          onGuardado={handleSucursalActualizada}
          onCancelar={() => setEditando(null)}
        />
      )}

      {eliminando && (
        <ModalEliminarCuenta
          cuenta={eliminando}
          onEliminado={handleEliminado}
          onCancelar={() => setEliminando(null)}
        />
      )}
    </div>
  );
}

export default GestionCuentas;
</file>

<file path="genesis-app-web/src/pages/VerHorarios.jsx">
// src/pages/VerHorarios.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getHorariosSemana } from "../utils/apis/api-app/get";
import HorarioTabla from "../components/ver_horarios/HorarioTabla";
import ReporteHorasTabla from "../components/ver_horarios/ReporteHorasTabla";
import { date_toReadable } from "../utils/normalizers/fecha";
import diasJson from "../assets/dias.json";

// Genera array de 7 días desde fecha inicio "DD-MM-YYYY"
const generarDiasSemana = (fechaInicioStr) => {
  const [dd, mm, yyyy] = fechaInicioStr.split("-");
  const inicio = new Date(parseInt(yyyy), parseInt(mm) - 1, parseInt(dd));
  return diasJson.map((d, i) => {
    const f = new Date(inicio);
    f.setDate(inicio.getDate() + i);
    const y  = f.getFullYear();
    const mo = String(f.getMonth() + 1).padStart(2, "0");
    const dy = String(f.getDate()).padStart(2, "0");
    return {
      fecha: `${y}-${mo}-${dy}`,      // "2026-02-23" → para comparar con API
      label: `${d.abreviacion} ${dy}/${mo}` // "LUN 23/02" → para el header
    };
  });
};

const INTERVALO_MS = 30000; // 30 segundos

function VerHorarios() {
  const { rango } = useParams();
  const [dataSucursales, setDataSucursales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [ultimaActualizacion, setUltimaActualizacion] = useState(null);

  const [fecha_inicio_raw, fecha_fin_raw] = rango.split("_");
  const fecha_inicio_display = fecha_inicio_raw.replaceAll("-", "/");
  const fecha_fin_display    = fecha_fin_raw.replaceAll("-", "/");

  // Convertir "DD-MM-YYYY" → "YYYY-MM-DD" para la API
  const toApiDate = (str) => {
    const [dd, mm, yyyy] = str.split("-");
    return `${yyyy}-${mm}-${dd}`;
  };

  const diasSemana = generarDiasSemana(fecha_inicio_raw);

  const cargarDatos = async (mostrarLoading = false) => {
    if (mostrarLoading) setLoading(true);
    try {
      const data = await getHorariosSemana(
        toApiDate(fecha_inicio_raw),
        toApiDate(fecha_fin_raw)
      );
      setDataSucursales(data || []);
      setUltimaActualizacion(new Date()); // 👈
    } catch (err) {
      console.error("Error cargando horarios:", err);
    } finally {
      if (mostrarLoading) setLoading(false);
    }
  };

  // Carga inicial
  useEffect(() => {
    cargarDatos(true);
  }, [rango]);

  // Polling cada 30 segundos
  useEffect(() => {
    const intervalo = setInterval(() => {
      cargarDatos(false); // sin loading para no interrumpir la vista
    }, INTERVALO_MS);

    return () => clearInterval(intervalo); // limpia al desmontar
  }, [rango]);

  if (loading) return <p className="text-center mt-5">Cargando...</p>;

  return (
    <div className="container mt-4">
      <h2 className="text-center">Horarios por Sucursal</h2>
      <h5 className="text-center text-muted mb-4">
        {date_toReadable(fecha_inicio_display)} — {date_toReadable(fecha_fin_display)}
      </h5>

      {/* Indicador última actualización */}
      <div className="text-end mb-2">
        <small className="text-muted">
          <i className="bi bi-arrow-clockwise me-1"></i>
          Actualizado: {ultimaActualizacion?.toLocaleTimeString("es-ES")}
        </small>
      </div>

      <div className="accordion" id="accordionSucursales">
        {dataSucursales.map((suc) => (
          <div className="accordion-item" key={suc.id_sucursal}>
            <h2 className="accordion-header">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#collapse-${suc.id_sucursal}`}
              >
                <span
                  className="me-2"
                  style={{
                    width: 12, height: 12,
                    borderRadius: "50%",
                    backgroundColor: suc.codigo_css || "#ccc",
                    display: "inline-block"
                  }}
                />
                {suc.nombre}
              </button>
            </h2>
            <div id={`collapse-${suc.id_sucursal}`} className="accordion-collapse collapse">
              <div className="accordion-body p-2">
                <HorarioTabla
                  horariosSucursal={suc.horarios}
                  diasSemana={diasSemana}
                  color={suc.codigo_css}
                  sucursalNombre={suc.nombre}
                  idSucursal={suc.id_sucursal}
                  dataSucursales={dataSucursales}
                  fechaInicio={fecha_inicio_display}
                  fechaFin={fecha_fin_display} 
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <hr className="my-4" />
      <h4 className="text-center mb-3">Resumen de Horas</h4>
      <ReporteHorasTabla dataSucursales={dataSucursales} />
    </div>
  );
}

export default VerHorarios;
</file>

<file path="genesis-app-web/src/utils/normalizers/fono.js">
export const unformatTelefonoChile = (fono) => {
  if (!fono) return "";

  // Quitar todo lo que no sea número
  const numeros = fono.replace(/\D/g, "");

  // Si empieza con 56 → quitar prefijo
  if (numeros.startsWith("56")) {
    return numeros.slice(2);
  }

  return numeros;
};
</file>

<file path="genesis-app-web/src/utils/normalizers/rut.js">
export const unformatRut = (rut) => {
  if (!rut) return "";
  return rut.replace(/\./g, "");
}
</file>

<file path="genesis-app-web/src/utils/validators/direccion.js">
// utils/validators/direccion.js
export const validarDireccion = (formData) => {
  const errores = {};

  const { calle, num, dpto, id_comuna } = formData;

  // 🔹 Detectar si el usuario empezó a ingresar dirección
  const hayAlgoIngresado =
    (calle && calle.trim() !== "") ||
    (num && num.trim() !== "") ||
    (dpto && dpto.trim() !== "") ||
    (id_comuna && id_comuna !== "");

  // ✅ Caso 1: todo vacío → válido
  if (!hayAlgoIngresado) {
    return errores; // sin errores
  }

  // ❌ Caso 2: empezó a escribir → validar completo

  // Calle
  if (!calle || calle.trim() === "") {
    errores.calle = "La calle es obligatoria";
  } else if (calle.length > 100) {
    errores.calle = "La calle no puede superar los 100 caracteres";
  }

  // Número
  if (!num || num.trim() === "") {
    errores.num = "El número es obligatorio";
  } else {
    const numLimpio = num.trim();
    
    // 🟢 VALIDAR QUE SEA NUMÉRICO
    if (!/^\d+$/.test(numLimpio)) {
      errores.num = "El número debe contener solo dígitos";
    } else if (numLimpio.length > 10) {
      errores.num = "El número no puede superar los 10 caracteres";
    }
  }

  // Departamento (opcional)
  if (dpto && dpto.length > 10) {
    errores.dpto = "El departamento no puede superar los 10 caracteres";
  }

  // Comuna (obligatoria si empezó)
  if (!id_comuna) {
    errores.id_comuna = "Debe seleccionar una comuna";
  }

  return errores;
};
</file>

<file path="genesis-app-web/src/utils/decrypt.js">
// utils/decrypt.js
import CryptoJS from 'crypto-js';

export function decryptPayload(encryptedPayload, secretKey) {
  if (!encryptedPayload || typeof encryptedPayload !== 'string' || !encryptedPayload.includes(':')) {
    console.warn('Respuesta vacía o malformada');
    return null;
  }

  try {
    const [ivHex, encryptedHex] = encryptedPayload.split(':');

    const key = CryptoJS.enc.Utf8.parse(secretKey);
    const iv = CryptoJS.enc.Hex.parse(ivHex);
    const encrypted = CryptoJS.enc.Hex.parse(encryptedHex);

    const decrypted = CryptoJS.AES.decrypt(
      { ciphertext: encrypted },
      key,
      {
        iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7,
      }
    );

    const decryptedText = decrypted.toString(CryptoJS.enc.Utf8);
    return JSON.parse(decryptedText);
  } catch (err) {
    console.error('Error desencriptando:', err);
    return null;
  }
}
</file>

<file path="genesis-app-web/.gitignore">
# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

node_modules
dist
dist-ssr
*.local

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?
</file>

<file path="genesis-app-web/eslint.config.js">
import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    rules: {
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
    },
  },
])
</file>

<file path="genesis-app-web/README.md">
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
</file>

<file path="genesis-app-web/vite.config.js">
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3001
  },
})
</file>

<file path="genesis-api-app/config/normalizer.js">
// config/normalizer.js
export function formatearTelefonoChile(fono) {
  if (!fono) return null;

  // 🔹 Eliminamos cualquier carácter que no sea número
  const digitos = fono.toString().replace(/\D/g, "");

  // 🔹 Si viene como 911223344 ⇒ agregamos prefijo "56"
  let base = digitos;
  if (digitos.length === 9 && digitos.startsWith("9")) {
    base = "56" + digitos; 
  }

  // 🔹 Si ya viene como 56911223344 ⇒ lo aceptamos igual
  if (base.length === 11 && base.startsWith("56")) {
    const numero = base.slice(2);   // 9 + 8 dígitos
    return `+56 ${numero[0]} ${numero.slice(1, 5)} ${numero.slice(5)}`;
  }

  // ❌ Sino, devolvemos tal cual (o puedes lanzar error)
  return fono;
}

export function formatRut(rut) {
  if (!rut) return "";

  // Separar dígito verificador
  const [numero, dv] = rut.replace(/\./g, "").split("-");

  if (!numero) return rut;

  // Insertar puntos cada 3 dígitos desde el final
  const numeroConPuntos = numero.replace(/\B(?=(\d{3})+(?!\d))/g, ".");

  return dv ? `${numeroConPuntos}-${dv}` : numeroConPuntos;
}
</file>

<file path="genesis-api-app/controllers/detalle_funcion.controller.js">
import DetalleFuncionService from "../services/detalle_funcion.service.js";
const service = new DetalleFuncionService();

export const getAllDetalleFunciones = async (req, res) => {
  try {
    const data = await service.getAll();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getDetalleFuncionById = async (req, res) => {
  try {
    const data = await service.getById(req.params.id);
    res.json(data);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
};

export const createDetalleFuncion = async (req, res) => {
  try {
    const data = await service.create(req.body);
    res.status(201).json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateDetalleFuncion = async (req, res) => {
  try {
    const data = await service.update(req.params.id, req.body);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteDetalleFuncion = async (req, res) => {
  try {
    await service.delete(req.params.id);
    res.status(204).send();
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const syncFuncionesEmpleado = async (req, res) => {
  try {
    const { id_empleado, funciones } = req.body;

    if (!id_empleado) {
      return res.status(400).json({
        error: "id_empleado es requerido"
      });
    }

    if (!Array.isArray(funciones)) {
      return res.status(400).json({
        error: "funciones debe ser un arreglo de id_funcion"
      });
    }

    const result = await service.syncFuncionesEmpleado(
      id_empleado,
      funciones
    );

    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
</file>

<file path="genesis-api-app/controllers/funcion.controller.js">
import FuncionService from "../services/funcion.service.js";
const service = new FuncionService();

export const getAllFunciones = async (req, res) => {
  try {
    const id_local = req.user.local; // 🔥 viene del token

    const data = await service.getByLocal(id_local);

    res.json(data);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
</file>

<file path="genesis-api-app/controllers/nombre_huellero.controller.js">
import NombreHuelleroService from "../services/nombre_huellero.service.js";
const service = new NombreHuelleroService();

export const getAllNombresHuelleros = async (req, res) => {
  try {
    const data = await service.getAll();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getNombreHuelleroById = async (req, res) => {
  try {
    const data = await service.getById(req.params.id);
    res.json(data);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
};

export const createNombreHuellero = async (req, res) => {
  try {
    const data = await service.create(req.body);
    res.status(201).json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateNombreHuellero = async (req, res) => {
  try {
    const data = await service.update(req.params.id, req.body);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteNombreHuellero = async (req, res) => {
  try {
    await service.delete(req.params.id);
    res.json({ mensaje: "Huellero eliminado correctamente" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
</file>

<file path="genesis-api-app/models/DetalleFuncion.js">
// models/DetalleFuncion.js
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Empleado from "./Empleado.js";
import Funcion from "./Funcion.js";

class DetalleFuncion extends Model {}

DetalleFuncion.init(
  {
    id_empleado: { type: DataTypes.INTEGER, primaryKey: true, references: { model: "Empleado", key: "id_empleado" } },
    id_funcion: { type: DataTypes.INTEGER, primaryKey: true, references: { model: "Funcion", key: "id_funcion" } },
    registro: { type: DataTypes.DATE, allowNull: false },
  },
  { sequelize, modelName: "DetalleFuncion", tableName: "DetalleFuncion", timestamps: false }
);

// Relaciones
DetalleFuncion.belongsTo(Empleado, { foreignKey: "id_empleado" });
Empleado.hasMany(DetalleFuncion, { foreignKey: "id_empleado" });

DetalleFuncion.belongsTo(Funcion, { foreignKey: "id_funcion" });
Funcion.hasMany(DetalleFuncion, { foreignKey: "id_funcion" });

export default DetalleFuncion;
</file>

<file path="genesis-api-app/models/Funcion.js">
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Color from "./Color.js";
import Local from "./Local.js";

class Funcion extends Model {}

Funcion.init(
  {
    id_funcion: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nombre: { type: DataTypes.STRING(30), allowNull: false, unique: true },
    id_color: { type: DataTypes.INTEGER, allowNull: false, references: { model: "Color", key: "id_color" } },
    id_local: { type: DataTypes.INTEGER, allowNull: false, references: { model: "Local", key: "id_local" } },
  },
  { sequelize, modelName: "Funcion", tableName: "Funcion", timestamps: false }
);

// Relación
Funcion.belongsTo(Color, { foreignKey: "id_color" });
Color.hasMany(Funcion, { foreignKey: "id_color" });

Funcion.belongsTo(Local, { foreignKey: "id_local" });
Local.hasMany(Funcion, { foreignKey: "id_local" });

export default Funcion;
</file>

<file path="genesis-api-app/models/RegistroHuellero.js">
// src/models/RegistroHuellero.js
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import NombreHuellero from "./NombreHuellero.js";

class RegistroHuellero extends Model {}

RegistroHuellero.init(
  {
    fecha: { type: DataTypes.DATEONLY, primaryKey: true },
    id_nombre_huellero: { type: DataTypes.INTEGER, primaryKey: true, references: { model: "NombreHuellero", key: "id_nombre_huellero" } },
    id_registro: { type: DataTypes.INTEGER, primaryKey: true },
    hora: { type: DataTypes.TIME, allowNull: false },
    retraso: { type: DataTypes.TIME, allowNull: false },
    tipo: { type: DataTypes.ENUM("ENTRADA", "SALIDA", "SIN_HORARIO"), allowNull: false },
  },
  { sequelize, modelName: "RegistroHuellero", tableName: "RegistroHuellero", timestamps: false }
);

// Relaciones
RegistroHuellero.belongsTo(NombreHuellero, { foreignKey: "id_nombre_huellero" });
NombreHuellero.hasMany(RegistroHuellero, { foreignKey: "id_nombre_huellero" });

export default RegistroHuellero;
</file>

<file path="genesis-api-app/models/Sucursal.js">
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Direccion from "./Direccion.js";
import Color from "./Color.js";
import Local from "./Local.js";

class Sucursal extends Model {}

Sucursal.init(
  {
    id_sucursal: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nombre: { type: DataTypes.STRING(15), allowNull: false, unique: true },
    id_direccion: { type: DataTypes.INTEGER, allowNull: false, references: { model: "Direccion", key: "id_direccion" } },
    id_color: { type: DataTypes.INTEGER, allowNull: false, references: { model: "Color", key: "id_color" } },
    id_local: { type: DataTypes.INTEGER, allowNull: false, references: { model: "Local", key: "id_local" } },
  },
  { sequelize, modelName: "Sucursal", tableName: "Sucursal", timestamps: false }
);

// Relaciones
Sucursal.belongsTo(Direccion, { foreignKey: "id_direccion" });
Direccion.hasMany(Sucursal, { foreignKey: "id_direccion" });

Sucursal.belongsTo(Color, { foreignKey: "id_color" });
Color.hasMany(Sucursal, { foreignKey: "id_color" });

Sucursal.belongsTo(Local, { foreignKey: "id_local" });
Local.hasMany(Sucursal, { foreignKey: "id_local" });

export default Sucursal;
</file>

<file path="genesis-api-app/routes/nombre_huellero.routes.js">
// routes/huellero.router.js
import express from "express";
import {
  createNombreHuellero,
  updateNombreHuellero,
  deleteNombreHuellero
} from "../controllers/nombre_huellero.controller.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

router.post("/", authorizeRoles(1, 2), createNombreHuellero);
router.put("/:id", authorizeRoles(1, 2), updateNombreHuellero);
router.delete("/:id", authorizeRoles(1, 2), deleteNombreHuellero);

export default router;
</file>

<file path="genesis-api-app/services/detalle_funcion.service.js">
import DetalleFuncion from "../models/DetalleFuncion.js";
import { Op } from "sequelize";

export default class DetalleFuncionService {
  constructor() {}

  async getAll() {
    return await DetalleFuncion.findAll();
  }

  async getById(id_empleado, id_funcion) {
    const detalle = await DetalleFuncion.findOne({
      where: { id_empleado, id_funcion }
    });
    if (!detalle) throw new Error("Detalle Funcion no encontrado");
    return detalle;
  }

  async create(data) {
    return await DetalleFuncion.create(data);
  }

  async delete(id_empleado, id_funcion) {
    const detalle = await this.getById(id_empleado, id_funcion);
    return await detalle.destroy();
  }

  /**
   * 🔥 SINCRONIZA las funciones de un empleado
   */
  async syncFuncionesEmpleado(id_empleado, funcionesIds = []) {
    // 1️⃣ Obtener funciones actuales del empleado
    const actuales = await DetalleFuncion.findAll({
      where: { id_empleado }
    });

    const actualesIds = actuales.map(df => df.id_funcion);

    // 2️⃣ Determinar qué agregar
    const funcionesAAgregar = funcionesIds.filter(
      id_funcion => !actualesIds.includes(id_funcion)
    );

    // 3️⃣ Determinar qué eliminar
    const funcionesAEliminar = actualesIds.filter(
      id_funcion => !funcionesIds.includes(id_funcion)
    );

    // 4️⃣ Agregar nuevas funciones
    if (funcionesAAgregar.length > 0) {
      const nuevosRegistros = funcionesAAgregar.map(id_funcion => ({
        id_empleado,
        id_funcion,
        registro: new Date() // DateTime.Now()
      }));

      await DetalleFuncion.bulkCreate(nuevosRegistros);
    }

    // 5️⃣ Eliminar funciones quitadas
    if (funcionesAEliminar.length > 0) {
      await DetalleFuncion.destroy({
        where: {
          id_empleado,
          id_funcion: {
            [Op.in]: funcionesAEliminar
          }
        }
      });
    }

    return {
      message: "Funciones del empleado sincronizadas correctamente",
      agregadas: funcionesAAgregar,
      eliminadas: funcionesAEliminar
    };
  }
}
</file>

<file path="genesis-api-app/services/direccion.service.js">
import Direccion from "../models/Direccion.js";

export default class DireccionService {
  constructor() {}

  async getAll() {
    return await Direccion.findAll();
  }

  async getById(id) {
    const direccion = await Direccion.findByPk(id);
    if (!direccion) throw new Error("Direccion no encontrado");
    return direccion;
  }

  async findByData(data) {
    return await Direccion.findOne({
      where: {
        calle: data.calle,
        num: data.num,
        dpto: data.dpto ?? null,
        id_comuna: data.id_comuna
      }
    });
  }

  async create(data) {
    return await Direccion.create(data);
  }

  async update(id, data) {
    const direccion = await this.getById(id);
    return await direccion.update(data);
  }

  async delete(id) {
    const direccion = await this.getById(id);
    return await direccion.destroy();
  }
}
</file>

<file path="genesis-api-app/services/funcion.service.js">
import Funcion from "../models/Funcion.js";
import Color from "../models/Color.js";

export default class FuncionService {
  constructor() {}

  async getByLocal(id_local) {
    return await Funcion.findAll({
      where: { id_local }, // 🔥 filtro real por local
      include: [
        {
          model: Color,
          attributes: ["nombre", "codigo_css"]
        }
      ]
    });
  }
}
</file>

<file path="genesis-api-app/services/nombre_huellero.service.js">
import { Op } from "sequelize";
import NombreHuellero from "../models/NombreHuellero.js";

export default class NombreHuelleroService {
  constructor() {}

  async getAll() {
    return await NombreHuellero.findAll();
  }

  async getById(id) {
    const nombre_huellero = await NombreHuellero.findByPk(id);
    if (!nombre_huellero) throw new Error("Nombre Huellero no encontrado");
    return nombre_huellero;
  }

  async create(data) {
    const existente = await NombreHuellero.findOne({
      where: {
        id_empleado: data.id_empleado,
        id_sucursal: data.id_sucursal,
      },
    });
    if (existente) {
      throw new Error("Ya existe un huellero para este empleado en esa sucursal");
    }

    return await NombreHuellero.create(data);
  }

  async update(id, data) {
    const nombre_huellero = await this.getById(id);

    // Si cambia la sucursal, verificar que no genere duplicado
    if (
      data.id_sucursal &&
      Number(data.id_sucursal) !== nombre_huellero.id_sucursal
    ) {
      const duplicado = await NombreHuellero.findOne({
        where: {
          id_empleado: nombre_huellero.id_empleado,
          id_sucursal: data.id_sucursal,
          id_nombre_huellero: { [Op.ne]: Number(id) },
        },
      });
      if (duplicado) {
        throw new Error("Ya existe un huellero de este empleado en la nueva sucursal");
      }
    }

    return await nombre_huellero.update(data);
  }

  async delete(id) {
    const nombre_huellero = await this.getById(id);
    return await nombre_huellero.destroy();
  }
}
</file>

<file path="genesis-apis/controllers/comuna.controller.js">
import ComunaService from '../services/comuna.service.js';

export const getComunaByCodigo = async (req, res) => {
  try {
    const { codigo } = req.params;

    const nombre = await ComunaService.obtenerNombrePorCodigo(codigo);

    if (!nombre) {
      return res.status(404).json({ error: 'Comuna no encontrada' });
    }

    res.json({ name: nombre });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
</file>

<file path="genesis-apis/controllers/region.controller.js">
import RegionService from '../services/region.service.js';

export const getRegiones = async (req, res) => {
  try {
    const data = await RegionService.obtenerRegiones();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getComunasByRegion = async (req, res) => {
  try {
    const { region } = req.params;
    const data = await RegionService.obtenerComunasPorRegion(region);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// obtener región por código de comuna
export const getRegionByCodigoComuna = async (req, res) => {
  try {
    const { codigo } = req.params;

    const data = await RegionService.obtenerRegionPorCodigoComuna(codigo);

    if (!data) {
      return res.status(404).json({ error: 'Región no encontrada para la comuna' });
    }

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
</file>

<file path="genesis-apis/services/region.service.js">
import { cargarDatos } from '../config/regiones_comunas.js';
import Region from '../models/Region.js';

class RegionService {

  // Lista de regiones con su número
  static async obtenerRegiones() {
    const data = await cargarDatos();
    if (!data) return [];

    return data.map(r => ({
      region: r.region,
      region_number: r.region_number
    }));
  }

  // Comunas por región
  static async obtenerComunasPorRegion(nombreRegion) {
    const data = await cargarDatos();
    if (!data) return [];

    const regiones = data.map(r => new Region(r));

    const region = regiones.find(
      r => r.name.toLowerCase() === nombreRegion.toLowerCase()
    );

    if (!region) return [];

    return region.provincias.flatMap(p => p.comunas);
  }

  // obtener región por código de comuna
  static async obtenerRegionPorCodigoComuna(codigoComuna) {
    const data = await cargarDatos();
    if (!data) return null;

    for (const region of data) {
      for (const provincia of region.provincias) {
        const comuna = provincia.comunas.find(
          c => c.code === codigoComuna
        );

        if (comuna) {
          return {
            region: region.region
          };
        }
      }
    }

    return null;
  }
}

export default RegionService;
</file>

<file path="genesis-app-web/public/style/main.css">
@import url('../../src/App.css');
@import url('../../src/index.css');
@import url('cubo-btn.css');
@import url('FormularioEmpleado.css');
@import url('add-select.css');
@import url('ToggleSwitch.css');

html,
body {
  margin: 0;
  padding: 0;
}
</file>

<file path="genesis-app-web/src/assets/home.json">
[
    {
        "imagen": "/img/home/home_1.jpeg",
        "titulo": "¿Mucha Pega?",
        "texto": "Bienvenido a Genesis. Aquí puedes gestionar tus horarios fácilmente."
    },
    {
        "imagen": "/img/home/home_2.jpeg",
        "titulo": "Mantén el Control de tu Sucursal",
        "texto": "Consulta los registros de asistencia con un solo clic."
    },
    {
        "imagen": "/img/home/home_3.jpeg",
        "titulo": "Tu personal es clave",
        "texto": "Administra a tus empleados y contabiliza horas de manera efectiva."
    }
]
</file>

<file path="genesis-app-web/src/components/empleados/HistorialDisponibilidadTable.jsx">
// src/components/empleados/HistorialDisponibilidadTable.jsx
import React, { useMemo, useState } from "react";
import { date_fromInputToDisplay } from "../../utils/normalizers/fecha.js";

const ITEMS_PER_PAGE = 5;

const HistorialDisponibilidadTable = ({ editando, data, idEmpleado, onDeleted }) => {
  const [page, setPage] = useState(1);

  // 🔹 Ordenar desc — el primero es el más reciente
  const orderedData = useMemo(
    () => [...data].sort((a, b) => new Date(b.registro) - new Date(a.registro)),
    [data]
  );

  const totalPages = Math.ceil(orderedData.length / ITEMS_PER_PAGE);
  const paginatedData = orderedData.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  // 🔹 El último registro es el primero del array ordenado desc
  const ultimoRegistro = orderedData[0];

  // 🔹 Solo se puede eliminar si el último registro NO es DISPONIBLE
  const ultimoEsEliminable =
    ultimoRegistro &&
    ultimoRegistro.disponibilidad !== "DISPONIBLE";

  return (
    <div className="mt-4">
      <h6 className="fw-bold mb-2">
        <i className="bi bi-clock-history me-2"></i>Historial de Disponibilidad
      </h6>

      <table className="table table-striped table-sm">
        <thead>
          <tr>
            <th>Registro</th>
            <th>Disponibilidad</th>
            <th>Inicio</th>
            <th>Término</th>
            {editando && ultimoEsEliminable && <th className="text-center">Eliminar</th>}
          </tr>
        </thead>

        <tbody>
          {paginatedData.map((row) => {
            // 🔹 Solo el registro más reciente puede eliminarse
            const esUltimo = row.__id === ultimoRegistro?.__id;
            const mostrarBoton = editando && ultimoEsEliminable && esUltimo;

            return (
              <tr key={row.__id}>
                <td>{date_fromInputToDisplay(row.registro)}</td>
                <td>{row.disponibilidad}</td>
                <td>{row.fecha_inicio ? date_fromInputToDisplay(row.fecha_inicio) : "—"}</td>
                <td>{row.fecha_termino ? date_fromInputToDisplay(row.fecha_termino) : "—"}</td>

                {editando && ultimoEsEliminable && (
                  <td className="text-center">
                    {mostrarBoton && (
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => onDeleted(row)}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    )}
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* ====== PAGINACIÓN ====== */}
      {totalPages > 1 && (
        <nav>
          <ul className="pagination pagination-sm justify-content-center mb-0">
            <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
              <button className="page-link" onClick={() => setPage((p) => p - 1)}>
                <i className="bi bi-chevron-left"></i>
              </button>
            </li>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <li key={n} className={`page-item ${page === n ? "active" : ""}`}>
                <button className="page-link" onClick={() => setPage(n)}>
                  {n}
                </button>
              </li>
            ))}

            <li className={`page-item ${page === totalPages ? "disabled" : ""}`}>
              <button className="page-link" onClick={() => setPage((p) => p + 1)}>
                <i className="bi bi-chevron-right"></i>
              </button>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
};

export default HistorialDisponibilidadTable;
</file>

<file path="genesis-app-web/src/components/Alerts.jsx">
// src/components/Alerts.jsx
import React from "react";

// Mapeo de íconos según tipo
const iconClasses = {
  danger: "bi-exclamation-triangle-fill",
  warning: "bi-exclamation-circle-fill",
  success: "bi-check-circle-fill"
};

const Alerts = ({ tipo = "danger", mensaje, onClose }) => {
  return (
    <div
      className={`alert alert-${tipo} d-flex align-items-center alert-dismissible fade show`}
      role="alert"
    >
      {(tipo === "danger" || tipo === "warning" || tipo === "success") && (
        <i className={`bi ${iconClasses[tipo]} flex-shrink-0 me-2`} style={{ fontSize: "1.5rem" }}></i>
      )}

      <div className="flex-grow-1">{mensaje}</div>

      <button
        type="button"
        className="btn-close"
        onClick={onClose}
        aria-label="Close"
      ></button>
    </div>
  );
};

export default Alerts;
</file>

<file path="genesis-app-web/src/pages/GestionSucursales.jsx">
import { useEffect, useState } from "react";
import L from "leaflet";
import { getSucursalesByLocal } from "../utils/apis/api-app/get";
import TarjetaSucursal from "../components/sucursales/TarjetaSucursal.jsx";
import FormCrearSucursal from "../components/sucursales/FormCrearSucursal.jsx";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:       "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:     "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

function GestionSucursales() {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [creando, setCreando] = useState(false);

  useEffect(() => {
    const cargar = async () => {
      try {
        const res = await getSucursalesByLocal();
        setData(res);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    cargar();
  }, []);

  const handleCreado = (nuevaSucursal) => {
    setData((prev) => ({
      ...prev,
      sucursales: [...prev.sucursales, nuevaSucursal]
        .sort((a, b) => a.nombre.localeCompare(b.nombre)),
    }));
    setCreando(false);
  };

  const handleEliminado = (id_sucursal) => {
    setData((prev) => ({
      ...prev,
      sucursales: prev.sucursales.filter((s) => s.id_sucursal !== id_sucursal),
    }));
  };

  if (loading) {
    return (
      <div className="container mt-4 text-center text-muted">
        <div className="spinner-border spinner-border-sm me-2" />
        Cargando sucursales...
      </div>
    );
  }

  if (!data) {
    return (
      <div className="container mt-4">
        <p className="text-danger">No se pudieron cargar las sucursales.</p>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      {/* Cabecera */}
      <p className="text-muted mb-1">
        <i className="bi bi-building me-1"></i>
        {data.nombre_local}
      </p>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="mb-0">Sucursales</h3>
        {!creando && (
          <button
            className="btn btn-primary btn-sm"
            onClick={() => setCreando(true)}
          >
            <i className="bi bi-plus-circle me-1"></i> Nueva Sucursal
          </button>
        )}
      </div>

      {/* Formulario de creación */}
      {creando && (
        <FormCrearSucursal
          colores={data.colores}
          onCreado={handleCreado}
          onCancelar={() => setCreando(false)}
        />
      )}

      {/* Lista de sucursales */}
      <div className="row">
        {data.sucursales.map((suc) => (
          <div className="col-md-6 col-lg-4" key={suc.id_sucursal}>
            <TarjetaSucursal
              sucursal={suc}
              colores={data.colores}
              onEliminado={handleEliminado}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default GestionSucursales;
</file>

<file path="genesis-app-web/src/pages/Home.jsx">
import React, { useEffect, useState } from "react";
import { getDashboard } from "../utils/apis/api-app/get";
import KpiResumen from "../components/dashboard/KpiResumen";
import GraficoAtraso from "../components/dashboard/GraficoAtraso";
import GraficoPuntualidad from "../components/dashboard/GraficoPuntualidad";
import GraficoAusentismo from "../components/dashboard/GraficoAusentismo";
import GraficoCargaFuncion from "../components/dashboard/GraficoCargaFuncion";
import GraficoComparativa from "../components/dashboard/GraficoComparativa";
import TablaTop from "../components/dashboard/TablaTop";
import TablaTurnosRepetidos from "../components/dashboard/TablaTurnosRepetidos";

function Home() {
  const [data, setData] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [sucursalSel, setSucursalSel] = useState(null);

  useEffect(() => {
    (async () => {
      const d = await getDashboard();
      setData(d);
      if (d?.sucursales?.length) setSucursalSel(d.sucursales[0].id_sucursal);
      setCargando(false);
    })();
  }, []);

  if (cargando) {
    return (
      <div className="d-flex align-items-center justify-content-center vh-100">
        <div className="spinner-border text-primary" />
      </div>
    );
  }

  if (!data || !data.sucursales?.length) {
    return (
      <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
        <p className="text-muted">No hay datos para mostrar.</p>
      </div>
    );
  }

  const filtra = (arr) => (arr || []).filter(r => r.id_sucursal === sucursalSel);

  return (
    <div className="container-fluid py-4 px-md-5">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <h3 className="mb-0">Panel de control</h3>
        <div className="btn-group">
          {data.sucursales.map(s => (
            <button
              key={s.id_sucursal}
              className={`btn btn-sm ${sucursalSel === s.id_sucursal ? "btn-primary" : "btn-outline-primary"}`}
              onClick={() => setSucursalSel(s.id_sucursal)}
            >
              {s.nombre}
            </button>
          ))}
        </div>
      </div>

      <KpiResumen
        totalAtraso={filtra(data.total_atraso_sucursal)}
        ausentismo={filtra(data.ausentismo)}
        puntualidad={filtra(data.puntualidad)}
        marcasSinHorario={filtra(data.marcas_sin_horario)}
      />

      <div className="row g-3 mt-1">
        <div className="col-lg-6"><GraficoAtraso data={filtra(data.total_atraso_sucursal)} /></div>
        <div className="col-lg-6"><GraficoPuntualidad data={filtra(data.puntualidad)} /></div>
        <div className="col-lg-6"><GraficoAusentismo data={filtra(data.ausentismo)} /></div>
        <div className="col-lg-6"><GraficoCargaFuncion data={filtra(data.carga_por_funcion)} /></div>
        <div className="col-lg-6"><TablaTop titulo="Top 5 con más atraso" grupos={filtra(data.top_atraso_empleados)} tipo="atraso" /></div>
        <div className="col-lg-6"><TablaTop titulo="Top 5 más puntuales" grupos={filtra(data.top_puntuales)} tipo="puntual" /></div>
        <div className="col-12"><TablaTurnosRepetidos data={filtra(data.turnos_repetidos)} /></div>
        {data.sucursales.length > 1 && (
          <div className="col-12"><GraficoComparativa data={data.comparativa_sucursales} /></div>
        )}
      </div>
    </div>
  );
}

export default Home;
</file>

<file path="genesis-app-web/src/App.css">
#root {
  max-width: 1280px;
  margin: 0 auto;
  padding: 2rem;
  text-align: center;
}

.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.react:hover {
  filter: drop-shadow(0 0 2em #61dafbaa);
}

@keyframes logo-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: no-preference) {
  a:nth-of-type(2) .logo {
    animation: logo-spin infinite 20s linear;
  }
}

.card {
  padding: 2em;
}

.read-the-docs {
  color: #888;
}

.dropdown-menu {
  transition: opacity 0.2s ease, transform 0.2s ease;
  opacity: 0;
  transform: translateY(-10px);
  display: block;
  visibility: hidden;
}

.dropdown-menu.show {
  opacity: 1;
  transform: translateY(0);
  visibility: visible;
}
</file>

<file path="genesis-app-web/src/main.jsx">
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
</file>

<file path="genesis-app-web/index.html">
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/x-icon" href="/icons/Genesis_Logo_Dark.ico" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Genesis</title>
    <link rel="stylesheet" href="/style/main.css">
    <!-- Bootstrap CSS CDN -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" 
          rel="stylesheet"
          integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH"
          crossorigin="anonymous">

    <link
      rel="stylesheet"
      href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.5/font/bootstrap-icons.css"
    />
  </head>
  <body>
    <div id="root"></div>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" 
            integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz"
            crossorigin="anonymous"></script>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
</file>

<file path="genesis-api-app/controllers/historial_disponibilidad.controller.js">
import HistorialDisponibilidadService from "../services/historial_disponibilidad.service.js";
const service = new HistorialDisponibilidadService();

export const getAllHistorialDisponibilidades = async (req, res) => {
  try {
    const data = await service.getAll();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getHistorialDisponibilidadById = async (req, res) => {
  try {
    const data = await service.getById(req.params.id);
    res.json(data);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
};

export const createHistorialDisponibilidad = async (req, res) => {
  try {
    const data = await service.registrarDisponibilidad(req.body);
    res.status(201).json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateHistorialDisponibilidad = async (req, res) => {
  try {
    const data = await service.update(req.params.id, req.body);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteHistorialDisponibilidad = async (req, res) => {
  try {
    const { id_empleado, id_tipo_disponibilidad, registro } = req.body;

    const result = await service.eliminarRegistro({
      id_empleado,
      id_tipo_disponibilidad,
      registro,
    });

    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getDisponibilidadEmpleadoPorFecha = async (req, res) => {
  try {
    const { id, fecha } = req.params;

    if (!fecha) {
      return res.status(400).json({ message: "Debe enviar una fecha" });
    }

    const data = await service.getDisponibilidadEnFecha(id, fecha);

    if (!data) {
      return res.status(404).json({
        message: "No existe disponibilidad para esa fecha",
      });
    }

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
</file>

<file path="genesis-api-app/controllers/horas_libro.controller.js">
// controller/horas_libro.controller.js
import HorasLibroService from "../services/horas_libro.service.js";
const service = new HorasLibroService();

export const getHorasLibroPorCuentaMes = async (req, res) => {
  try {
    const id_cuenta = req.user.id;
    const { mes_inicio, anio_inicio, mes_fin, anio_fin } = req.query;

    const data = await service.getHorasLibroPorCuentaMes(
      Number(id_cuenta),
      Number(mes_inicio),
      Number(anio_inicio),
      Number(mes_fin),
      Number(anio_fin)
    );
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const createHorasLibro = async (req, res) => {
  try {
    const data = await service.createHorasLibro(req.body);
    res.status(201).json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateHorasLibro = async (req, res) => {
  try {
    const { id_empleado, fecha, ...cambios } = req.body;
    const data = await service.updateHorasLibro({ id_empleado, fecha }, cambios);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteHorasLibro = async (req, res) => {
  try {
    const { id_empleado, fecha } = req.body;
    const data = await service.deleteHorasLibro({ id_empleado, fecha });
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
</file>

<file path="genesis-api-app/controllers/registro_huellero.controller.js">
import RegistroHuelleroService from "../services/registro_huellero.service.js";
const service = new RegistroHuelleroService();

export const importarRegistros = async (req, res) => {
  try {
    const { json, id_sucursal, confirmar_reemplazo = false } = req.body;

    if (!json || !id_sucursal) {
      return res.status(400).json({ error: "Faltan parámetros: json y id_sucursal son obligatorios." });
    }

    const resultado = await service.importar(json, Number(id_sucursal), Boolean(confirmar_reemplazo));

    if (resultado.requiere_confirmacion) {
      return res.status(409).json(resultado);
    }
    return res.status(201).json(resultado);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getRegistrosPorRango = async (req, res) => {
  try {
    const { id_sucursal, desde, hasta } = req.query;
    if (!id_sucursal || !desde || !hasta) {
      return res.status(400).json({ error: "Faltan parámetros: id_sucursal, desde, hasta." });
    }
    const data = await service.getRegistrosPorRango(Number(id_sucursal), desde, hasta);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
</file>

<file path="genesis-api-app/middleware/key.js">
// middleware/key.js
import dotenv from 'dotenv';
import crypto from "crypto";

dotenv.config();

export const checkApiKey = (req, res, next) => {

  // ✅ Permitir preflight CORS
  if (req.method === "OPTIONS") {
    return next();
  }

  const clientKey = req.headers['x-api-key'];

  if (!clientKey) {
    return res.status(403).json({ error: "Acceso denegado" });
  }

  const validKey = Buffer.from(process.env.API_KEY);
  const receivedKey = Buffer.from(clientKey);

  if (
    validKey.length !== receivedKey.length ||
    !crypto.timingSafeEqual(validKey, receivedKey)
  ) {
    return res.status(403).json({ error: "Acceso denegado" });
  }

  next();
};
</file>

<file path="genesis-api-app/models/Cuenta.js">
// models/Cuenta.js
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Local from "./Local.js";
import TipoCuenta from "./TipoCuenta.js";

class Cuenta extends Model {}

Cuenta.init(
    {
        id_cuenta: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        nombre: { type: DataTypes.STRING(15), allowNull: false },
        apellido: { type: DataTypes.STRING(15), allowNull: false },
        mail: { type: DataTypes.STRING(100), allowNull: false },
        id_local: { type: DataTypes.INTEGER, allowNull: false, references: { model: "Local", key: "id_local" } },
        id_tipo_cuenta: { type: DataTypes.TINYINT.UNSIGNED, allowNull: false, references: { model: "TipoCuenta", key: "id_tipo_cuenta" } },
    },
    { sequelize, modelName: "Cuenta", tableName: "Cuenta", timestamps: false }
);

Cuenta.belongsTo(Local, { foreignKey: "id_local" });
Local.hasMany(Cuenta, { foreignKey: "id_local" });

Cuenta.belongsTo(TipoCuenta, { foreignKey: "id_tipo_cuenta", as: "rol" });
TipoCuenta.hasMany(Cuenta, { foreignKey: "id_tipo_cuenta" });

export default Cuenta;
</file>

<file path="genesis-api-app/models/Direccion.js">
// models/Direccion.js
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

class Direccion extends Model {}

Direccion.init(
  {
    id_direccion: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    calle: { type: DataTypes.STRING(100), allowNull: true },
    num: { type: DataTypes.STRING(10), allowNull: true },
    dpto: { type: DataTypes.STRING(10), allowNull: true },
    id_comuna: { type: DataTypes.STRING(10), allowNull: true },
    direccion: { type: DataTypes.STRING(255), allowNull: true },
    link_maps: { type: DataTypes.STRING(255), allowNull: true },
  },
  { sequelize, modelName: "Direccion", tableName: "Direccion", timestamps: false }
);

export default Direccion;
</file>

<file path="genesis-api-app/models/Empleado.js">
import dayjs from 'dayjs';
import { formatearTelefonoChile, formatRut } from "../config/normalizer.js";
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Sucursal from "./Sucursal.js";
import Direccion from "./Direccion.js";

class Empleado extends Model {}

Empleado.init(
    {
        id_empleado: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        rut: {
            type: DataTypes.STRING(10),
            allowNull: true,
            get() {
                const raw = this.getDataValue("rut");
                return raw ? formatRut(raw) : null;
            },
        },
        nombre:     { type: DataTypes.STRING(15), allowNull: false },
        ap_paterno: { type: DataTypes.STRING(15), allowNull: false },
        ap_materno: { type: DataTypes.STRING(15), allowNull: true },
        apodo:      { type: DataTypes.STRING(15), allowNull: true },
        nacimiento: {
            type: DataTypes.DATE,
            allowNull: true,
            get() {
                const raw = this.getDataValue("nacimiento");
                return raw ? dayjs(raw).format("DD/MM/YYYY") : null;
            },
        },
        fono: {
            type: DataTypes.CHAR(9),
            allowNull: true,
            get() {
                const raw = this.getDataValue("fono");
                return raw ? formatearTelefonoChile(raw) : null;
            },
        },
        mail:         { type: DataTypes.STRING(50), allowNull: true },
        id_sucursal:  { type: DataTypes.INTEGER,   allowNull: false, references: { model: "Sucursal",  key: "id_sucursal"  } },
        id_direccion: { type: DataTypes.INTEGER,   allowNull: true,  references: { model: "Direccion", key: "id_direccion" } },
        cotizacion:   { type: DataTypes.BOOLEAN,   allowNull: false, defaultValue: true },
    },
    { sequelize, modelName: "Empleado", tableName: "Empleado", timestamps: false }
);

// Relaciones
Empleado.belongsTo(Sucursal,  { foreignKey: "id_sucursal"  });
Sucursal.hasMany(Empleado,    { foreignKey: "id_sucursal"  });

Empleado.belongsTo(Direccion, { foreignKey: "id_direccion" });
Direccion.hasMany(Empleado,   { foreignKey: "id_direccion" });

export default Empleado;
</file>

<file path="genesis-api-app/models/Horario.js">
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
import Empleado from "./Empleado.js";
import Sucursal from "./Sucursal.js";
import TipoTurno from "./TipoTurno.js";
import Funcion from "./Funcion.js";

class Horario extends Model {}

Horario.init(
  {
    id_empleado: { type: DataTypes.INTEGER, primaryKey: true, references: { model: "Empleado", key: "id_empleado" } },
    id_sucursal: { type: DataTypes.INTEGER, primaryKey: true, references: { model: "Sucursal", key: "id_sucursal" } },
    fecha: { type: DataTypes.DATEONLY, primaryKey: true },
    n_personal: { type: DataTypes.TINYINT.UNSIGNED, allowNull: false },
    hora_entrada: { type: DataTypes.TIME, allowNull: false },
    hora_salida: { type: DataTypes.TIME, allowNull: false },
    total_hora: { type: DataTypes.TIME, allowNull: false },
    id_tipo_turno: { type: DataTypes.INTEGER, allowNull: false, references: { model: "TipoTurno", key: "id_tipo_turno" } },
    id_funcion: { type: DataTypes.INTEGER, allowNull: false, references: { model: "Funcion", key: "id_funcion" } },
  },
  { sequelize, modelName: "Horario", tableName: "Horario", timestamps: false }
);

// Relaciones
Horario.belongsTo(Empleado, { foreignKey: "id_empleado" });
Empleado.hasMany(Horario, { foreignKey: "id_empleado" });

Horario.belongsTo(Sucursal, { foreignKey: "id_sucursal" });
Sucursal.hasMany(Horario, { foreignKey: "id_sucursal" });

Horario.belongsTo(TipoTurno, { foreignKey: "id_tipo_turno" });
TipoTurno.hasMany(Horario, { foreignKey: "id_tipo_turno" });

Horario.belongsTo(Funcion, { foreignKey: "id_funcion" });
Funcion.hasMany(Horario, { foreignKey: "id_funcion" });

export default Horario;
</file>

<file path="genesis-api-app/routes/funcion.routes.js">
import express from "express";
import {
  getAllFunciones
} from "../controllers/funcion.controller.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

router.get("/", authorizeRoles(1, 2), getAllFunciones);

export default router;
</file>

<file path="genesis-api-app/routes/horas_libro.routes.js">
// routes/horas_libro.routes.js
import express from "express";
import {
  getHorasLibroPorCuentaMes,
  createHorasLibro,
  updateHorasLibro,
  deleteHorasLibro
} from "../controllers/horas_libro.controller.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

router.get("/",    authorizeRoles(1, 2), getHorasLibroPorCuentaMes);
router.post("/",   authorizeRoles(1, 2), createHorasLibro);
router.put("/",    authorizeRoles(1, 2), updateHorasLibro);
router.delete("/", authorizeRoles(1, 2), deleteHorasLibro);

export default router;
</file>

<file path="genesis-api-app/routes/registro_huellero.routes.js">
import express from "express";
import { importarRegistros, getRegistrosPorRango } from "../controllers/registro_huellero.controller.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

router.post("/importar", authorizeRoles(1, 2), importarRegistros);
router.get("/rango", authorizeRoles(1, 2), getRegistrosPorRango);

export default router;
</file>

<file path="genesis-api-app/routes/tipo_disponibilidad.routes.js">
import express from "express";
import {
  getAllTiposDisponibilidades,
  getTipoDisponibilidadById,
  createTipoDisponibilidad,
  updateTipoDisponibilidad,
  deleteTipoDisponibilidad
} from "../controllers/tipo_disponibilidad.controller.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

router.get("/", authorizeRoles(1, 2), getAllTiposDisponibilidades);
//router.get("/:id", getTipoDisponibilidadById);
//router.post("/", createTipoDisponibilidad);
//router.put("/:id", updateTipoDisponibilidad);
//router.delete("/:id", deleteTipoDisponibilidad);

export default router;
</file>

<file path="genesis-api-app/services/registro_huellero.service.js">
// services/registro_huellero.service.js
import { Op } from "sequelize";
import { sequelize } from "../config/database.js";
import RegistroHuellero from "../models/RegistroHuellero.js";
import NombreHuellero from "../models/NombreHuellero.js";
import Horario from "../models/Horario.js";
import Empleado from "../models/Empleado.js";
import {
  aplanarMarcasEmpleado,
  construirRanuras,
  emparejarMarcasConRanuras,
} from "../config/huellero.js";

export default class RegistroHuelleroService {
  constructor() {}

  // ... métodos getAll, getById, create, update, delete que ya tenés ...

  // ====================================================================
  // IMPORTACIÓN
  // ====================================================================

  /**
   * Devuelve las fechas en las que ya existen RegistroHuellero
   * para la sucursal indicada dentro del rango.
   */
  async verificarColisiones(id_sucursal, fechaInicio, fechaTermino) {
    const registros = await RegistroHuellero.findAll({
      where: { fecha: { [Op.between]: [fechaInicio, fechaTermino] } },
      include: [{
        model: NombreHuellero,
        where: { id_sucursal },
        required: true,
        attributes: [],
      }],
      attributes: ["fecha"],
      raw: true,
    });
    return [...new Set(registros.map((r) => r.fecha))].sort();
  }

  /**
   * Borra todos los RegistroHuellero del rango/sucursal.
   * Se usa solo cuando confirmar_reemplazo = true.
   */
  async borrarRangoSucursal(id_sucursal, fechaInicio, fechaTermino, transaction) {
    const nombres = await NombreHuellero.findAll({
      where: { id_sucursal },
      attributes: ["id_nombre_huellero"],
      raw: true,
    });
    const ids = nombres.map((n) => n.id_nombre_huellero);
    if (ids.length === 0) return 0;

    return await RegistroHuellero.destroy({
      where: {
        fecha: { [Op.between]: [fechaInicio, fechaTermino] },
        id_nombre_huellero: { [Op.in]: ids },
      },
      transaction,
    });
  }

  /**
   * Procesa la importación completa de un JSON del huellero.
   *
   * Flujo:
   * 1. Verificar colisiones. Si hay y no se confirmó, retornar pidiendo confirmación.
   * 2. Cargar NombreHuellero de la sucursal y matchear por (num, id_sucursal).
   * 3. Cargar Horarios del rango extendido (fechaInicio - 1 día) para cubrir
   *    turnos nocturnos que cruzan el borde inicial.
   * 4. Por cada empleado: emparejar marcas con ranuras (Enfoque A) y armar filas.
   * 5. Asignar id_registro como correlativo por (fecha, id_nombre_huellero).
   * 6. Transacción: borrar previos (si corresponde) + bulkCreate.
   */
  async importar(jsonData, id_sucursal, confirmarReemplazo) {
    const { fechaInicio, fechaTermino, empleados } = jsonData;

    // 1. Colisiones
    const fechasEnConflicto = await this.verificarColisiones(id_sucursal, fechaInicio, fechaTermino);
    if (fechasEnConflicto.length > 0 && !confirmarReemplazo) {
      return { requiere_confirmacion: true, fechas_en_conflicto: fechasEnConflicto };
    }

    // 2. NombreHuellero de la sucursal indexados por num
    const nombresHuellero = await NombreHuellero.findAll({ where: { id_sucursal } });
    const mapaPorNum = new Map();
    for (const nh of nombresHuellero) {
      if (nh.num !== null && nh.num !== undefined) {
        mapaPorNum.set(String(nh.num), nh);
      }
    }

    // 3. Rango extendido para cubrir el borde inicial
    const inicioExt = new Date(`${fechaInicio}T00:00:00`);
    inicioExt.setDate(inicioExt.getDate() - 1);
    const fechaInicioExtISO = inicioExt.toISOString().slice(0, 10);

    const idsEmpleados = nombresHuellero.map((nh) => nh.id_empleado);
    const horarios = idsEmpleados.length === 0 ? [] : await Horario.findAll({
      where: {
        id_sucursal,
        id_empleado: { [Op.in]: idsEmpleados },
        fecha: { [Op.between]: [fechaInicioExtISO, fechaTermino] },
      },
      raw: true,
    });
    const horariosPorEmpleado = new Map();
    for (const h of horarios) {
      const arr = horariosPorEmpleado.get(h.id_empleado) || [];
      arr.push(h);
      horariosPorEmpleado.set(h.id_empleado, arr);
    }

    // 4. Procesar cada empleado
    const empleadosNoRegistrados = [];
    const turnosSinMarca = [];
    const filasParaInsertar = [];

    for (const emp of empleados) {
      const numHuellero = String(emp.id);
      const nh = mapaPorNum.get(numHuellero);
      if (!nh) {
        empleadosNoRegistrados.push({ id_huellero: emp.id, nombre: emp.nombre });
        continue;
      }

      const marcas = aplanarMarcasEmpleado(emp.asistencia, fechaInicio);
      const horariosEmp = horariosPorEmpleado.get(nh.id_empleado) || [];
      const ranuras = construirRanuras(horariosEmp);

      const { asignaciones, ranurasSinMarca } = emparejarMarcasConRanuras(marcas, ranuras);

      // 5. id_registro: correlativo por (fecha, id_nombre_huellero)
      const contadores = new Map();
      for (const asig of asignaciones) {
        const fecha = asig.marca.fechaISO;
        const key = `${fecha}|${nh.id_nombre_huellero}`;
        const next = (contadores.get(key) || 0) + 1;
        contadores.set(key, next);

        filasParaInsertar.push({
          fecha,
          id_nombre_huellero: nh.id_nombre_huellero,
          id_registro: next,
          hora: asig.marca.horaStr,
          retraso: asig.retraso,
          tipo: asig.tipo,
        });
      }

      for (const r of ranurasSinMarca) {
        turnosSinMarca.push({
          id_empleado: r.id_horario.id_empleado,
          fecha: r.id_horario.fecha,
          tipo_ranura_faltante: r.tipo,
        });
      }
    }

    // 6. Transacción
    const t = await sequelize.transaction();
    try {
      if (fechasEnConflicto.length > 0 && confirmarReemplazo) {
        await this.borrarRangoSucursal(id_sucursal, fechaInicio, fechaTermino, t);
      }
      if (filasParaInsertar.length > 0) {
        await RegistroHuellero.bulkCreate(filasParaInsertar, { transaction: t });
      }
      await t.commit();
    } catch (err) {
      await t.rollback();
      throw err;
    }

    return {
      insertados: filasParaInsertar.length,
      sin_horario: filasParaInsertar.filter((f) => f.tipo === "SIN_HORARIO").length,
      turnos_sin_marca: turnosSinMarca,
      empleados_no_registrados: empleadosNoRegistrados,
    };
  }

  /**
   * Trae los RegistroHuellero de una sucursal en un rango de meses,
   * agrupados por empleado, junto con los Horario del mismo rango.
   *
   * @param {number} id_sucursal
   * @param {string} desde - "YYYY-MM" (ej "2026-03")
   * @param {string} hasta - "YYYY-MM" (ej "2026-07")
   */
  async getRegistrosPorRango(id_sucursal, desde, hasta) {
  // desde / hasta en formato "YYYY-MM"
  const [anioH, mesH] = hasta.split("-").map(Number);
  const fechaInicio = `${desde}-01`;
  const ultimoDia = new Date(anioH, mesH, 0).getDate();
  const fechaTermino = `${hasta}-${String(ultimoDia).padStart(2, "0")}`;

  // Lista de meses del rango: ["2026-03", "2026-04", ...]
  const mesesRango = [];
  let [a, m] = desde.split("-").map(Number);
  while (a < anioH || (a === anioH && m <= mesH)) {
    mesesRango.push(`${a}-${String(m).padStart(2, "0")}`);
    m++;
    if (m > 12) { m = 1; a++; }
  }

  // TODOS los empleados de la sucursal
  const empleados = await Empleado.findAll({
    where: { id_sucursal },
    attributes: ["id_empleado", "nombre", "ap_paterno"],
    order: [["nombre", "ASC"]],
    raw: true,
  });

  // Inicializar mapa: cada empleado con todos los meses vacíos
  const mapa = new Map();
  for (const emp of empleados) {
    const meses = {};
    for (const mes of mesesRango) {
      meses[mes] = { registros: [], horarios: [] };
    }
    mapa.set(emp.id_empleado, {
      id_empleado: emp.id_empleado,
      nombre: `${emp.nombre} ${emp.ap_paterno}`,
      meses,
    });
  }

  // Registros (vía NombreHuellero solo para resolver id_empleado)
  const registros = await RegistroHuellero.findAll({
    where: { fecha: { [Op.between]: [fechaInicio, fechaTermino] } },
    include: [{
      model: NombreHuellero,
      where: { id_sucursal },
      required: true,
      attributes: ["id_empleado"],
    }],
    order: [["fecha", "ASC"], ["id_registro", "ASC"]],
  });

  for (const reg of registros) {
    const grupo = mapa.get(reg.NombreHuellero.id_empleado);
    if (!grupo) continue;
    const mes = reg.fecha.slice(0, 7);
    if (grupo.meses[mes]) {
      grupo.meses[mes].registros.push({
        fecha: reg.fecha,
        id_registro: reg.id_registro,
        hora: reg.hora,
        retraso: reg.retraso,
        tipo: reg.tipo,
      });
    }
  }

  // Horarios
  const horarios = await Horario.findAll({
    where: { id_sucursal, fecha: { [Op.between]: [fechaInicio, fechaTermino] } },
    attributes: ["id_empleado", "fecha", "hora_entrada", "hora_salida"],
    order: [["fecha", "ASC"]],
    raw: true,
  });

  for (const h of horarios) {
    const grupo = mapa.get(h.id_empleado);
    if (!grupo) continue;
    const mes = h.fecha.slice(0, 7);
    if (grupo.meses[mes]) {
      grupo.meses[mes].horarios.push({
        fecha: h.fecha,
        hora_entrada: h.hora_entrada,
        hora_salida: h.hora_salida,
      });
    }
  }

  return {
    id_sucursal,
    desde,
    hasta,
    meses: mesesRango,
    empleados: [...mapa.values()],
  };
}
}
</file>

<file path="genesis-apis/package.json">
{
  "name": "genesis-apis",
  "version": "1.0.0",
  "main": "server.js",
  "type": "module",
  "scripts": {
    "preinstall": "npx only-allow pnpm",
    "dev": "nodemon server.js",
    "start": "node server.js",
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "description": "",
  "dependencies": {
    "cors": "^2.8.5",
    "crypto": "^1.0.1",
    "dotenv": "^17.2.3",
    "express": "^5.1.0",
    "node-fetch": "^3.3.2"
  },
  "devDependencies": {
    "nodemon": "^3.1.10"
  }
}
</file>

<file path="genesis-app-web/src/pages/ImportarRegistros.jsx">
// src/pages/ImportarRegistros.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { procesarExcelAJson } from "../utils/normalizers/excel_huellero";
import { getSucursalesByCuenta } from "../utils/apis/api-app/get";
import { postImportarRegistrosHuellero } from "../utils/apis/api-app/post";
import ModalConfirmarReemplazo from "../components/registrar_horas_huellero/ModalConfirmarReemplazo";
import ResumenImportacion from "../components/registrar_horas_huellero/ResumenImportacion";
import VisorRegistros from "../components/registrar_horas_huellero/VisorRegistros";

const CONFIG = {
  sheetNameOrIndex: "Registros de asistencia",
  dateCellAddress: "C2",
  employeeIdStartCellAddress: "C3",
  employeeNameStartCellAddress: "L3",
  dayDataStartCol: "A",
  dayDataEndCol: "AE",
  employeeBlockHeight: 4,
  maxEmployeeBlocksToScan: 50,
};

function ImportarRegistros() {
  const { sucursal } = useParams();
  const [idSucursal, setIdSucursal] = useState(null);
  const [jsonData, setJsonData] = useState(null);
  const [confirmacion, setConfirmacion] = useState(null);
  const [resumen, setResumen] = useState(null);
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [recargarToken, setRecargarToken] = useState(0);

  useEffect(() => {
    const cargarIdSucursal = async () => {
      const lista = await getSucursalesByCuenta();
      const encontrada = lista.find((s) => s.nombre === decodeURIComponent(sucursal));
      if (encontrada) setIdSucursal(encontrada.id_sucursal);
      else setError("Sucursal no encontrada.");
    };
    cargarIdSucursal();
  }, [sucursal]);

  const resetEstados = () => {
    setError(null);
    setResumen(null);
    setConfirmacion(null);
    setJsonData(null);
  };

  const handleFileChange = async (e) => {
    if (!idSucursal) return;
    const file = e.target.files[0];
    if (!file) return;

    resetEstados();
    setCargando(true);

    try {
      const json = await procesarExcelAJson(file, CONFIG);
      setJsonData(json);
      const response = await postImportarRegistrosHuellero(json, idSucursal, false);

      if (response?.requiere_confirmacion) {
        setConfirmacion(response);
      } else {
        setResumen(response);
        setRecargarToken((t) => t + 1); // refresca el visor
      }
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setCargando(false);
      e.target.value = "";
    }
  };

  const handleConfirmarReemplazo = async () => {
    setCargando(true);
    try {
      const response = await postImportarRegistrosHuellero(jsonData, idSucursal, true);
      setConfirmacion(null);
      setResumen(response);
      setRecargarToken((t) => t + 1); // refresca el visor
    } catch (err) {
      setError(err.message);
      setConfirmacion(null);
    } finally {
      setCargando(false);
    }
  };

  const handleCancelarReemplazo = () => {
    setConfirmacion(null);
    setJsonData(null);
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center">{decodeURIComponent(sucursal)}</h2>
      <h3 className="text-center mb-4">Registros del Huellero</h3>

      <div className="mb-3">
        <label className="form-label">Importar archivo Excel del huellero</label>
        <input
          type="file"
          accept=".xls,.xlsx"
          className="form-control"
          onChange={handleFileChange}
          disabled={!idSucursal || cargando}
        />
      </div>

      {cargando && (
        <div className="alert alert-info">
          <i className="bi bi-hourglass-split me-2"></i>
          Procesando archivo...
        </div>
      )}

      {error && <div className="alert alert-danger">{error}</div>}
      {resumen && <ResumenImportacion resumen={resumen} />}

      {confirmacion && (
        <ModalConfirmarReemplazo
          fechas={confirmacion.fechas_en_conflicto}
          onConfirmar={handleConfirmarReemplazo}
          onCancelar={handleCancelarReemplazo}
          cargando={cargando}
        />
      )}

      <hr className="my-4" />

      {/* Visualización: carga al entrar, navega por mes/empleado sin re-consultar */}
      <VisorRegistros idSucursal={idSucursal} recargarToken={recargarToken} />
    </div>
  );
}

export default ImportarRegistros;
</file>

<file path="genesis-app-web/src/pages/Login.jsx">
import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  postLoginSolicitar,
  postLoginVerificar,
} from "../utils/apis/api-app/post";

import LoginShowcase from "../components/login/LoginShowcase";
import OtpInput from "../components/login/OtpInput";

const DURACION_CODIGO_SEG = 5 * 60; // 5 minutos
const COOLDOWN_REENVIO_SEG = 30;

function Login() {
  const navigate = useNavigate();
  const otpRef = useRef(null);

  // "solicitar" → pide correo; "verificar" → pide código
  const [vista, setVista] = useState("solicitar");

  // ── Estado solicitar ───────────────────────────
  const [mail, setMail] = useState("");
  const [errorMail, setErrorMail] = useState("");
  const [enviando, setEnviando] = useState(false);

  // ── Estado verificar ───────────────────────────
  const [codigo, setCodigo] = useState("");
  const [errorCodigo, setErrorCodigo] = useState("");
  const [verificando, setVerificando] = useState(false);
  const [segundosRestantes, setSegundosRestantes] = useState(0);
  const [cooldownReenvio, setCooldownReenvio] = useState(0);

  // ── Solicitar código ───────────────────────────
  const handleSolicitar = async (e) => {
    e?.preventDefault();
    setErrorMail("");

    if (!mail.trim()) {
      setErrorMail("Ingresa tu correo");
      return;
    }

    setEnviando(true);
    try {
      await postLoginSolicitar(mail.trim());
      setVista("verificar");
      setSegundosRestantes(DURACION_CODIGO_SEG);
      setCooldownReenvio(COOLDOWN_REENVIO_SEG);
      setCodigo("");
      setErrorCodigo("");
    } catch (err) {
      setErrorMail(err.message || "No se pudo enviar el código");
    } finally {
      setEnviando(false);
    }
  };

  // ── Verificar código ───────────────────────────
  const handleVerificar = async (codigoFinal) => {
    if (verificando) return;
    setErrorCodigo("");
    setVerificando(true);

    try {
      await postLoginVerificar(mail.trim(), codigoFinal);
      navigate("/");
    } catch (err) {
      setErrorCodigo(err.message || "Código inválido");
      otpRef.current?.reset();
    } finally {
      setVerificando(false);
    }
  };

  // ── Reenviar código ────────────────────────────
  const handleReenviar = async () => {
    if (cooldownReenvio > 0 || enviando) return;
    setErrorCodigo("");
    setEnviando(true);
    try {
      await postLoginSolicitar(mail.trim());
      setSegundosRestantes(DURACION_CODIGO_SEG);
      setCooldownReenvio(COOLDOWN_REENVIO_SEG);
      otpRef.current?.reset();
      setCodigo("");
    } catch (err) {
      setErrorCodigo(err.message || "No se pudo reenviar el código");
    } finally {
      setEnviando(false);
    }
  };

  // ── Volver atrás ───────────────────────────────
  const handleVolver = () => {
    setVista("solicitar");
    setCodigo("");
    setErrorCodigo("");
    setSegundosRestantes(0);
    setCooldownReenvio(0);
  };

  // ── Countdown de expiración ────────────────────
  useEffect(() => {
    if (vista !== "verificar" || segundosRestantes <= 0) return;
    const id = setInterval(() => {
      setSegundosRestantes((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [vista, segundosRestantes]);

  // ── Cooldown de reenvío ────────────────────────
  useEffect(() => {
    if (cooldownReenvio <= 0) return;
    const id = setInterval(() => {
      setCooldownReenvio((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [cooldownReenvio]);

  const formatTiempo = (seg) => {
    const m = Math.floor(seg / 60);
    const s = seg % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const codigoExpirado =
    vista === "verificar" && segundosRestantes === 0;

  return (
    <div className="container-fluid min-vh-100">
      <div className="row min-vh-100">

        {/* ───────── COLUMNA LOGIN ───────── */}
        <div
          className="col-lg-4 d-flex align-items-center justify-content-center bg-white p-4"
          style={{
            boxShadow: "0 0 30px rgba(0,0,0,0.08)",
            zIndex: 2,
          }}
        >
          <div style={{ width: "100%", maxWidth: "420px" }}>

            {/* Logo */}
            <div className="text-center mb-5">
              <h1 className="fw-bold text-primary mb-2">Genesis</h1>
              <p className="text-muted">
                {vista === "solicitar"
                  ? "Bienvenido nuevamente"
                  : "Verifica tu identidad"}
              </p>
            </div>

            {/* ── PASO 1: solicitar ── */}
            {vista === "solicitar" && (
              <>
                <h3 className="fw-semibold mb-2">Iniciar sesión</h3>
                <p className="text-muted small mb-4">
                  Ingresa tu correo y te enviaremos un código de acceso
                  de un solo uso.
                </p>

                <form onSubmit={handleSolicitar}>
                  {errorMail && (
                    <div className="alert alert-danger py-2">
                      {errorMail}
                    </div>
                  )}

                  <div className="mb-4">
                    <label className="form-label">Correo</label>
                    <input
                      type="email"
                      className={`form-control form-control-lg ${
                        errorMail ? "is-invalid" : ""
                      }`}
                      placeholder="correo@ejemplo.com"
                      value={mail}
                      onChange={(e) => setMail(e.target.value)}
                      disabled={enviando}
                      autoFocus
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary btn-lg w-100 shadow-sm"
                    disabled={enviando}
                  >
                    {enviando ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" />
                        Enviando código...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-envelope me-2"></i>
                        Enviar código
                      </>
                    )}
                  </button>
                </form>
              </>
            )}

            {/* ── PASO 2: verificar ── */}
            {vista === "verificar" && (
              <>
                <h3 className="fw-semibold mb-2">Ingresa el código</h3>
                <p className="text-muted small mb-4">
                  Enviamos un código de 6 caracteres a{" "}
                  <strong>{mail}</strong>. Tienes 3 intentos.
                </p>

                {errorCodigo && (
                  <div className="alert alert-danger py-2">
                    {errorCodigo}
                  </div>
                )}

                <div className="mb-3">
                  <OtpInput
                    ref={otpRef}
                    length={6}
                    onChange={setCodigo}
                    onComplete={handleVerificar}
                    disabled={verificando || codigoExpirado}
                    error={!!errorCodigo}
                  />
                </div>

                {/* Countdown */}
                <div className="text-center mb-4">
                  {codigoExpirado ? (
                    <span className="text-danger small">
                      <i className="bi bi-exclamation-circle me-1"></i>
                      El código expiró. Solicita uno nuevo.
                    </span>
                  ) : (
                    <span className="text-muted small">
                      <i className="bi bi-clock me-1"></i>
                      Expira en {formatTiempo(segundosRestantes)}
                    </span>
                  )}
                </div>

                {/* Botón verificar manual (fallback si onComplete falla) */}
                <button
                  type="button"
                  className="btn btn-primary btn-lg w-100 mb-3"
                  onClick={() => handleVerificar(codigo)}
                  disabled={
                    verificando ||
                    codigoExpirado ||
                    codigo.length !== 6
                  }
                >
                  {verificando ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" />
                      Verificando...
                    </>
                  ) : (
                    "Ingresar"
                  )}
                </button>

                {/* Reenviar */}
                <button
                  type="button"
                  className="btn btn-outline-secondary w-100 mb-2"
                  onClick={handleReenviar}
                  disabled={cooldownReenvio > 0 || enviando}
                >
                  {enviando ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" />
                      Enviando...
                    </>
                  ) : cooldownReenvio > 0 ? (
                    `Reenviar código en ${cooldownReenvio}s`
                  ) : (
                    <>
                      <i className="bi bi-arrow-clockwise me-2"></i>
                      Reenviar código
                    </>
                  )}
                </button>

                <button
                  type="button"
                  className="btn btn-link w-100 text-decoration-none"
                  onClick={handleVolver}
                  disabled={verificando}
                >
                  ← Cambiar correo
                </button>
              </>
            )}
          </div>
        </div>

        {/* ───────── SHOWCASE ───────── */}
        <div className="col-lg-8 d-none d-lg-block p-0">
          <LoginShowcase />
        </div>
      </div>
    </div>
  );
}

export default Login;
</file>

<file path="genesis-app-web/src/utils/validators/empleado.js">
// utils/validators/empleado.js
import { unformatTelefonoChile } from "../normalizers/fono";

// Expresiones regulares
// Acepta una o dos palabras (segundo nombre opcional), cada una con mayúscula inicial.
// Cada palabra: máx 15 caracteres. Total combinado limitado por la BD si aplica.
const regexNombre = /^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]{1,29}( [A-Za-záéíóúÁÉÍÓÚñÑ][a-záéíóúñ]{0,29}){0,3}$/;
const regexApellido = /^[A-ZÁÉÍÓÚÑ][a-zA-ZáéíóúÁÉÍÓÚñÑ]{0,14}$/;
const regexFono = /^9\d{8}$/;
const regexMail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const regexRut = /^(\d{1,2}\d{3}\d{3})-?([\dkK])$/;

// Función para validar RUT real con cálculo del DV
export const validarRut = (rut) => {
  if (!rut || (typeof rut === "string" && rut.trim() === "")) return true;

  const match = rut.match(regexRut);
  if (!match) return false;

  const numero = match[1];
  let dv = match[2].toUpperCase();

  let suma = 0;
  let multiplo = 2;

  for (let i = numero.length - 1; i >= 0; i--) {
    suma += parseInt(numero[i], 10) * multiplo;
    multiplo = multiplo < 7 ? multiplo + 1 : 2;
  }

  const dvCalculado = 11 - (suma % 11);
  const dvFinal =
    dvCalculado === 11 ? "0" : dvCalculado === 10 ? "K" : dvCalculado.toString();

  return dvFinal === dv;
};

export const validarDatosEmpleado = (formData) => {
  const errores = {};

  // 🟢 CAMPOS OBLIGATORIOS

  // Nombre (uno o dos nombres)
  if (
    !formData.nombre ||
    (typeof formData.nombre === "string" && formData.nombre.trim() === "")
  ) {
    errores.nombre = "Nombre es obligatorio";
  } else if (!regexNombre.test(formData.nombre)) {
    errores.nombre =
      "Nombre: hasta 4 palabras, primera con mayúscula inicial, sin números";
  }

  // Apellido Paterno
  if (
    !formData.ap_paterno ||
    (typeof formData.ap_paterno === "string" && formData.ap_paterno.trim() === "")
  ) {
    errores.ap_paterno = "Apellido paterno es obligatorio";
  } else if (!regexApellido.test(formData.ap_paterno)) {
    errores.ap_paterno =
      "Apellido paterno: max 15 caracteres, sin números y con inicial mayúscula";
  }

  // 🟢 CAMPOS OPCIONALES

  // Apellido Materno
  if (
    formData.ap_materno &&
    typeof formData.ap_materno === "string" &&
    formData.ap_materno.trim() !== ""
  ) {
    if (!regexApellido.test(formData.ap_materno)) {
      errores.ap_materno =
        "Apellido materno: max 15 caracteres, sin números y con inicial mayúscula";
    }
  }

  // Fono
  if (
    formData.fono &&
    typeof formData.fono === "string" &&
    formData.fono.trim() !== ""
  ) {
    const fono = unformatTelefonoChile(formData.fono);
    if (!regexFono.test(fono)) {
      errores.fono = "Teléfono debe ser numérico, comenzar con 9 y tener 9 dígitos";
    }
  }

  // Mail
  if (
    formData.mail &&
    typeof formData.mail === "string" &&
    formData.mail.trim() !== ""
  ) {
    if (!regexMail.test(formData.mail)) {
      errores.mail = "Email inválido";
    }
  }

  // RUT
  if (
    formData.rut &&
    typeof formData.rut === "string" &&
    formData.rut.trim() !== ""
  ) {
    if (!validarRut(formData.rut)) {
      errores.rut = "RUT inválido";
    }
  }

  return errores;
};
</file>

<file path="genesis-api-app/routes/detalle_funcion.routes.js">
import express from "express";
import {
  syncFuncionesEmpleado
} from "../controllers/detalle_funcion.controller.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

router.post("/sync", authorizeRoles(1, 2), syncFuncionesEmpleado);

export default router;
</file>

<file path="genesis-api-app/routes/historial_disponibilidad.routes.js">
import express from "express";
import {
  getAllHistorialDisponibilidades,
  getHistorialDisponibilidadById,
  createHistorialDisponibilidad,
  updateHistorialDisponibilidad,
  deleteHistorialDisponibilidad,
  getDisponibilidadEmpleadoPorFecha
} from "../controllers/historial_disponibilidad.controller.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

//router.get("/", getAllHistorialDisponibilidades);
//router.get("/:id", getHistorialDisponibilidadById);
router.post("/", authorizeRoles(1, 2), createHistorialDisponibilidad);
//router.put("/:id", updateHistorialDisponibilidad);
router.delete("/", authorizeRoles(1, 2), deleteHistorialDisponibilidad);
router.get("/disponibilidad/:id/:fecha", authorizeRoles(1, 2), getDisponibilidadEmpleadoPorFecha);

export default router;
</file>

<file path="genesis-api-app/routes/horario.routes.js">
import express from "express";
import {
  getHorariosPorFiltro,
  createHorario,
  updateHorario,
  deleteHorario,
  getHorariosSemana,
  getHorariosEmpleadoFecha
} from "../controllers/horario.controller.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

router.get("/",        authorizeRoles(1, 2), getHorariosPorFiltro);
router.post("/",       authorizeRoles(1, 2), createHorario);
router.put("/",        authorizeRoles(1, 2), updateHorario);
router.delete("/",     authorizeRoles(1, 2), deleteHorario);
router.get("/semana", authorizeRoles(1, 2), getHorariosSemana);
router.get("/empleado-fecha", authorizeRoles(1, 2), getHorariosEmpleadoFecha);

export default router;
</file>

<file path="genesis-api-app/services/historial_disponibilidad.service.js">
import { Op } from "sequelize";
import HistorialDisponibilidad from "../models/HistorialDisponibilidad.js";
import TipoDisponibilidad from "../models/TipoDisponibilidad.js";

export default class HistorialDisponibilidadService {
  constructor() {}

  async getAll() {
    return await HistorialDisponibilidad.findAll();
  }

  async getById(id) {
    const historial_disponibilidad = await HistorialDisponibilidad.findByPk(id);
    if (!historial_disponibilidad) throw new Error("Historial Disponibilidad no encontrado");
    return historial_disponibilidad;
  }

  async create(data) {
    return await HistorialDisponibilidad.create({
      ...data,
      registro: new Date(), // DateTime.Now()
    });
  }

  async update(id, data) {
    const historial_disponibilidad = await this.getById(id);
    return await historial_disponibilidad.update(data);
  }

  async delete(id) {
    const historial_disponibilidad = await this.getById(id);
    return await historial_disponibilidad.destroy();
  }

  async getDisponibilidadEnFecha(id_empleado, fecha) {
    // fecha debe venir como YYYY-MM-DD
    const fechaRef = fecha;

    // 1️⃣ LICENCIA o VACACIONES activas en ESA fecha
    const rangoActivo = await HistorialDisponibilidad.findOne({
      where: {
        id_empleado,
        id_tipo_disponibilidad: { [Op.in]: [2, 3] },
        fecha_inicio: { [Op.lte]: fechaRef },
        fecha_termino: { [Op.gte]: fechaRef },
      },
      include: [{ model: TipoDisponibilidad }],
      order: [["registro", "DESC"]],
    });

    if (rangoActivo) {
      return {
        registro: rangoActivo.registro,
        tipo_disponibilidad: rangoActivo.TipoDisponibilidad.tipo_disponibilidad,
        fecha_inicio: rangoActivo.fecha_inicio,
        fecha_termino: rangoActivo.fecha_termino,
      };
    }

    // 2️⃣ Último estado base (DISPONIBLE / NO DISPONIBLE) hasta esa fecha
    const ultimoEstado = await HistorialDisponibilidad.findOne({
      where: {
        id_empleado,
        id_tipo_disponibilidad: { [Op.in]: [1, 4] },
        registro: { [Op.lte]: fechaRef },
      },
      include: [{ model: TipoDisponibilidad }],
      order: [["registro", "DESC"]],
    });

    if (ultimoEstado) {
      return {
        registro: ultimoEstado.registro,
        tipo_disponibilidad: ultimoEstado.TipoDisponibilidad.tipo_disponibilidad,
        fecha_inicio: ultimoEstado.fecha_inicio,
        fecha_termino: ultimoEstado.fecha_termino,
      };
    }

    return null;
  }

  async registrarDisponibilidad({ id_empleado, id_tipo_disponibilidad, fecha_inicio, fecha_termino }) {
    const hoy = new Date().toISOString().split("T")[0];

    // 🔎 Estado actual del empleado HOY
    const estadoActual = await this.getDisponibilidadEnFecha(id_empleado, hoy);

    // ================================
    // 1️⃣ ESTADOS BASE (1 y 4)
    // ================================
    if ([1, 4].includes(id_tipo_disponibilidad)) {
      // No deben venir fechas
      if (fecha_inicio || fecha_termino) {
        throw new Error("DISPONIBLE y NO DISPONIBLE no deben tener rango de fechas");
      }

      // Si está en LICENCIA o VACACIONES, no se puede cambiar
      if (estadoActual && ["LICENCIA", "VACACIONES"].includes(estadoActual.tipo_disponibilidad)) {
        throw new Error("No se puede cambiar el estado mientras el empleado está en LICENCIA o VACACIONES");
      }

      // Si ya está en ese mismo estado
      const tipoTexto = id_tipo_disponibilidad === 1 ? "DISPONIBLE" : "NO DISPONIBLE";
      if (estadoActual && estadoActual.tipo_disponibilidad === tipoTexto) {
        throw new Error(`El empleado ya está ${tipoTexto}`);
      }
    }

    // ================================
    // 2️⃣ ESTADOS CON RANGO (2 y 3)
    // ================================
    if ([2, 3].includes(id_tipo_disponibilidad)) {
      if (!fecha_inicio || !fecha_termino) {
        throw new Error("LICENCIA y VACACIONES requieren fecha_inicio y fecha_termino");
      }

      if (fecha_inicio > fecha_termino) {
        throw new Error("La fecha de inicio no puede ser mayor que la fecha de término");
      }

      // ❌ Buscar cruce con otros rangos
      const cruce = await HistorialDisponibilidad.findOne({
        where: {
          id_empleado,
          id_tipo_disponibilidad: { [Op.in]: [2, 3] },
          [Op.or]: [
            {
              fecha_inicio: { [Op.between]: [fecha_inicio, fecha_termino] },
            },
            {
              fecha_termino: { [Op.between]: [fecha_inicio, fecha_termino] },
            },
            {
              fecha_inicio: { [Op.lte]: fecha_inicio },
              fecha_termino: { [Op.gte]: fecha_termino },
            },
          ],
        },
      });

      if (cruce) {
        throw new Error("El rango de fechas se cruza con otra LICENCIA o VACACIONES existente");
      }
    }

    // ================================
    // 3️⃣ CREAR REGISTRO
    // ================================
    return await HistorialDisponibilidad.create({
      id_empleado,
      id_tipo_disponibilidad,
      registro: hoy,
      fecha_inicio: fecha_inicio || null,
      fecha_termino: fecha_termino || null,
    });
  }

  async eliminarRegistro({ id_empleado, id_tipo_disponibilidad, registro }) {
    const fila = await HistorialDisponibilidad.findOne({
      where: {
        id_empleado,
        id_tipo_disponibilidad,
        registro, // YYYY-MM-DD
      },
    });

    if (!fila) {
      throw new Error("No existe el registro de disponibilidad a eliminar");
    }

    await fila.destroy();

    return { message: "Registro eliminado correctamente" };
  }
}
</file>

<file path="genesis-api-app/services/horas_libro.service.js">
// services/horas_libro.service.js
import { Op } from "sequelize";
import HorasLibro from "../models/HorasLibro.js";
import Empleado from "../models/Empleado.js";
import Sucursal from "../models/Sucursal.js";
import Color from "../models/Color.js";
import DetalleCuentaSucursal from "../models/DetalleCuentaSucursal.js";
import DetalleJornada from "../models/DetalleJornada.js";
import TipoJornada from "../models/TipoJornada.js";

// ── Helper: calcula total_hora (maneja turno nocturno) ──
const calcularTotalHora = (hora_entrada, hora_salida) => {
  const [hE, mE] = hora_entrada.split(":").map(Number);
  const [hS, mS] = hora_salida.split(":").map(Number);
  let totalMin = (hS * 60 + mS) - (hE * 60 + mE);
  if (totalMin <= 0) totalMin += 1440;
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:00`;
};


export default class HorasLibroService {
  constructor() {}

  // ===============================
  // 📋 Get horas libro por cuenta y mes
  // ===============================
  async getHorasLibroPorCuentaMes(id_cuenta, mes_inicio, anio_inicio, mes_fin, anio_fin) {
    if (!id_cuenta || !mes_inicio || !anio_inicio || !mes_fin || !anio_fin) {
      throw new Error("id_cuenta, mes_inicio, anio_inicio, mes_fin y anio_fin son requeridos");
    }

    const detalles = await DetalleCuentaSucursal.findAll({
      where: { id_cuenta },
      attributes: ["id_sucursal"]
    });

    if (!detalles.length) throw new Error("La cuenta no tiene sucursales asignadas");

    const idsSucursales = detalles.map(d => d.id_sucursal);

    const fechaInicio = `${anio_inicio}-${String(mes_inicio).padStart(2, "0")}-01`;
    const fechaFin    = new Date(anio_fin, mes_fin, 0).toISOString().split("T")[0];

    const empleados = await Empleado.findAll({
      where: { id_sucursal: { [Op.in]: idsSucursales } },
      attributes: ["id_empleado", "nombre", "ap_paterno", "ap_materno", "apodo", "id_sucursal"],
      include: [
        {
          model: Sucursal,
          attributes: ["nombre"],
          include: [{ model: Color, attributes: ["codigo_css"] }]
        },
        {
          model: HorasLibro,
          attributes: ["fecha", "hora_entrada", "hora_salida", "total_hora"],
          where: { fecha: { [Op.between]: [fechaInicio, fechaFin] } },
          required: false
        },
        {
          // 👇 Jornada más reciente del empleado
          model: DetalleJornada,
          attributes: ["id_jornada", "registro"],
          include: [
            {
              model: TipoJornada,
              attributes: ["jornada", "cant_horas"],
            }
          ],
          separate: true,              // necesario para ORDER BY en hasMany
          order: [["registro", "DESC"]]
        }
      ],
      order: [
        ["id_sucursal", "ASC"],
        ["ap_paterno",  "ASC"],
        ["nombre",      "ASC"],
        [HorasLibro, "fecha", "ASC"]
      ]
    });

    const mapaSucursal = {};

    empleados.forEach(emp => {
      const plain = emp.get({ plain: true });
      const idS   = plain.id_sucursal;

      if (!mapaSucursal[idS]) {
        mapaSucursal[idS] = {
          id_sucursal:     idS,
          nombre_sucursal: plain.Sucursal?.nombre ?? null,
          codigo_css:      plain.Sucursal?.Color?.codigo_css ?? null,
          empleados:       []
        };
      }

      // 🔹 Tomar la jornada con el registro más reciente (primer elemento tras ORDER DESC)
      const jornadaReciente = (plain.DetalleJornadas ?? [])[0] ?? null;

      mapaSucursal[idS].empleados.push({
        id_empleado:  plain.id_empleado,
        nombre:       plain.nombre,
        ap_paterno:   plain.ap_paterno,
        ap_materno:   plain.ap_materno ?? null,
        apodo:        plain.apodo ?? null,
        jornada:      jornadaReciente?.TipoJornada?.jornada ?? null,    // 👈
        cant_horas:   jornadaReciente?.TipoJornada?.cant_horas ?? null, // 👈
        horas_libro:  plain.HorasLibros.map(h => ({
          fecha:        h.fecha,
          hora_entrada: h.hora_entrada,
          hora_salida:  h.hora_salida,
          total_hora:   h.total_hora
        }))
      });
    });

    return Object.values(mapaSucursal);
  }

  // ── Crear ──
  async createHorasLibro({ id_empleado, fecha, hora_entrada, hora_salida }) {
    if (!id_empleado || !fecha || !hora_entrada || !hora_salida) {
      throw new Error("id_empleado, fecha, hora_entrada y hora_salida son requeridos");
    }

    const existente = await HorasLibro.findOne({ where: { id_empleado, fecha } });
    if (existente) throw new Error("Ya existe un registro para este empleado en esta fecha");

    const total_hora = calcularTotalHora(hora_entrada, hora_salida);

    return await HorasLibro.create({ id_empleado, fecha, hora_entrada, hora_salida, total_hora });
  }

  // ── Actualizar ──
  async updateHorasLibro({ id_empleado, fecha }, { hora_entrada, hora_salida }) {
    if (!id_empleado || !fecha) {
      throw new Error("id_empleado y fecha son requeridos");
    }

    const registro = await HorasLibro.findOne({ where: { id_empleado, fecha } });
    if (!registro) throw new Error("Registro no encontrado");

    const nuevaEntrada = hora_entrada ?? registro.hora_entrada;
    const nuevaSalida  = hora_salida  ?? registro.hora_salida;
    const total_hora   = calcularTotalHora(nuevaEntrada, nuevaSalida);

    return await registro.update({ hora_entrada: nuevaEntrada, hora_salida: nuevaSalida, total_hora });
  }

  // ── Eliminar ──
  async deleteHorasLibro({ id_empleado, fecha }) {
    if (!id_empleado || !fecha) {
      throw new Error("id_empleado y fecha son requeridos");
    }

    const registro = await HorasLibro.findOne({ where: { id_empleado, fecha } });
    if (!registro) throw new Error("Registro no encontrado");

    await registro.destroy();
    return { message: "Registro eliminado correctamente" };
  }
}
</file>

<file path="genesis-apis/server.js">
import express from 'express';
import cors from 'cors';

import { checkApiKey } from './middleware/key.js';
import { encryptResponse } from './middleware/encryptResponse.js';
import { generarArchivoHolidays } from './config/holidays.js';

import regionRoutes from './routes/region.routes.js';
import comunaRoutes from './routes/comuna.routes.js';
import calendarioRoutes from './routes/calendario.routes.js';

const app = express();
const PORT = process.env.PORT || 3004;


// ================================
// Middlewares
// ================================
app.use(cors());
app.use(express.json());

// API protegida
app.use('/regiones', checkApiKey, regionRoutes);
app.use('/comunas', checkApiKey, comunaRoutes);
app.use('/calendario', checkApiKey, calendarioRoutes);


// ================================
// Arranque seguro del servidor
// ================================
async function startServer() {
  try {

    // Generar archivo SOLO si no existe
    await generarArchivoHolidays(new Date().getFullYear());

    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    });

  } catch (err) {
    console.error("❌ Error iniciando servidor:", err);
  }
}

startServer();
</file>

<file path="genesis-app-web/src/components/crear_horarios/TarjetaTurno.jsx">
// src/components/TarjetaTurno.jsx
import React, { useState, useEffect } from "react";
import { getEmpleadoFiltroTurno, getFunciones, getListaSucursales, getHorariosEmpleadoFecha } from "../../utils/apis/api-app/get";
import { putHorario } from "../../utils/apis/api-app/put";
import { postHorario } from "../../utils/apis/api-app/post";
import { deleteHorario } from "../../utils/apis/api-app/delete";
import Alerts from "../Alerts";

// ── Helper: convierte "HH:MM" o "HH:MM:SS" a minutos desde medianoche ──
const toMin = (hora) => {
  const [h, m] = hora.split(":").map(Number);
  return h * 60 + m;
};

// ── Detecta tipo de conflicto entre dos turnos ──
// Retorna: "overlap" | "consecutive" | null
const detectarConflicto = (entradaA, salidaA, entradaB, salidaB) => {
  let eA = toMin(entradaA), sA = toMin(salidaA);
  let eB = toMin(entradaB), sB = toMin(salidaB);

  // Manejar turno nocturno (salida < entrada → pasa medianoche)
  if (sA <= eA) sA += 1440;
  if (sB <= eB) sB += 1440;

  // Consecutivos exactos (se tocan en el límite)
  if (sA === eB || sB === eA) return "consecutive";

  // Solapamiento
  if (eA < sB && eB < sA) return "overlap";

  return null;
};

const calcularTotalHoras = (entrada, salida) => {
  if (!entrada || !salida) return "—";
  const [hE, mE] = entrada.split(":").map(Number);
  const [hS, mS] = salida.split(":").map(Number);
  let totalMin = (hS * 60 + mS) - (hE * 60 + mE);
  if (totalMin < 0) totalMin += 1440;   // turno nocturno (cruza medianoche)
  if (totalMin === 0) return "—";
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return `${h}h ${m > 0 ? m + "m" : ""}`.trim();
};

// Helper para limpiar segundos
const normalizarHora = (hora) => hora ? hora.slice(0, 5) : "";

// Agrega numero a las props
const TarjetaTurno = ({ idSucursal, onGuardar, onEliminar, turno = null, prefillHoras=null, numero, fecha, idTipoTurno }) => {
  const [empleados, setEmpleados] = useState([]);
  const [funciones, setFunciones] = useState([]);
  const [sucursales, setSucursales] = useState([]);
  const [editando, setEditando] = useState(!turno); // si no hay turno, arranca en modo creación
  const [alerta, setAlerta] = useState(null);

  const [formData, setFormData] = useState({
    id_empleado: turno?.id_empleado ?? "",
    id_funcion:  turno?.id_funcion  ?? "",
    hora_entrada: normalizarHora(turno?.hora_entrada) || normalizarHora(prefillHoras?.hora_entrada),
    hora_salida:  normalizarHora(turno?.hora_salida)  || normalizarHora(prefillHoras?.hora_salida),
  });

  const [snapshot, setSnapshot] = useState(formData); // para cancelar

  // menú contexto
  const [menuVisible, setMenuVisible] = useState(false);
  const [menuPos, setMenuPos]         = useState({ x: 0, y: 0 });
  const [sucursalFiltro, setSucursalFiltro] = useState(
    idSucursal ? Number(idSucursal) : null
  );

  // ── Carga inicial ──────────────────────────────
  useEffect(() => {
    const cargar = async () => {
      const [emps, funcs, sucs] = await Promise.all([
        getEmpleadoFiltroTurno(turno ? {} : { id_sucursal: idSucursal }), // 👈 sin filtro si hay turno
        getFunciones(),
        getListaSucursales()
      ]);
      setEmpleados(emps || []);
      setFunciones(funcs || []);
      setSucursales(sucs || []);
    };
    cargar();
  }, [idSucursal]);

  // ── Recarga empleados cuando cambia función o sucursalFiltro ──
  useEffect(() => {
    if (!editando) return;
    const recargar = async () => {
      const emps = await getEmpleadoFiltroTurno({
        id_sucursal: sucursalFiltro ? Number(sucursalFiltro) : undefined,
        id_funcion:  formData.id_funcion || undefined
      });
      setEmpleados(emps || []);
      setFormData(prev => ({
        ...prev,
        id_empleado: emps.some(e => e.id_empleado === Number(prev.id_empleado))
          ? prev.id_empleado
          : ""
      }));
    };
    recargar();
  }, [formData.id_funcion, sucursalFiltro]);

  // ── Cerrar menú al hacer click fuera ──
  useEffect(() => {
    const cerrar = () => setMenuVisible(false);
    window.addEventListener("click", cerrar);
    return () => window.removeEventListener("click", cerrar);
  }, []);

  // ── Handler contexto ──
  const handleContextMenu = (e) => {
    e.preventDefault();
    setMenuPos({ x: e.clientX, y: e.clientY });
    setMenuVisible(true);
  };

 const seleccionarSucursal = (id) => {
    setSucursalFiltro(id ? Number(id) : null);
    setMenuVisible(false);
  };
  // ── Helpers ─────────────────────────────────────
  const totalHoras = calcularTotalHoras(formData.hora_entrada, formData.hora_salida);

    const nombreEmpleado = () => {
        const emp = empleados.find(e => e.id_empleado === Number(formData.id_empleado));
        return emp?.nombre ?? "—";
    };

  const nombreFuncion = () => {
    const fun = funciones.find(f => f.id_funcion === Number(formData.id_funcion));
    return fun?.nombre ?? "—";
  };

  const handleChange = (campo, valor) => {
    setFormData(prev => ({ ...prev, [campo]: valor }));
  };

  const handleEditar = () => {
    setSnapshot(formData); // guarda estado actual por si cancela
    setEditando(true);
  };

  const handleCancelar = () => {
    setFormData(snapshot);
    setEditando(false);
  };

  const handleGuardar = async () => {
    setAlerta(null);

    // ── Validar campos vacíos ──
    if (!formData.id_empleado || !formData.id_funcion || !formData.hora_entrada || !formData.hora_salida) {
      setAlerta({ tipo: "danger", mensaje: "Debes completar todos los campos antes de guardar." });
      return;
    }

    // ── Validar conflictos (TODAS las sucursales, incluyendo la actual) ──
    try {
      const otrosHorarios = await getHorariosEmpleadoFecha(
        Number(formData.id_empleado),
        fecha
      );

      for (const otro of otrosHorarios) {
        // Si es edición del mismo registro, saltar
        if (turno && otro.id_sucursal === Number(idSucursal)) continue;

        const conflicto = detectarConflicto(
          formData.hora_entrada, formData.hora_salida,
          otro.hora_entrada,     otro.hora_salida
        );

        if (conflicto === "overlap") {
          setAlerta({
            tipo: "danger",
            mensaje: `El empleado ya tiene un turno en ${otro.nombre_sucursal} de ${otro.hora_entrada.slice(0,5)} a ${otro.hora_salida.slice(0,5)} que se superpone. No se puede guardar.`
          });
          return;
        }

        if (conflicto === "consecutive") {
          setAlerta({
            tipo: "warning",
            mensaje: `Atención: el empleado ya tiene un turno en ${otro.nombre_sucursal} de ${otro.hora_entrada.slice(0,5)} a ${otro.hora_salida.slice(0,5)} consecutivo a este.`
          });
        }
      }
    } catch (err) {
      console.error("Error validando conflictos:", err);
    }

    // ── Guardar ──
    if (turno) {
      try {
        await putHorario({
          id_empleado:  turno.id_empleado,
          id_sucursal:  Number(idSucursal),
          fecha,
          hora_entrada: formData.hora_entrada,
          hora_salida:  formData.hora_salida,
          id_funcion:   Number(formData.id_funcion),
          ...(Number(formData.id_empleado) !== turno.id_empleado && {
            id_empleado_nuevo: Number(formData.id_empleado)
          })
        });
      } catch (err) {
        setAlerta({ tipo: "danger", mensaje: "Error al actualizar el horario. Intenta nuevamente." }); // 👈
        return;
      }
    } else {
      try {
        const creado = await postHorario({
          id_empleado:   Number(formData.id_empleado),
          id_sucursal:   Number(idSucursal),
          fecha,
          n_personal:    numero,
          hora_entrada:  formData.hora_entrada,
          hora_salida:   formData.hora_salida,
          id_tipo_turno: idTipoTurno,
          id_funcion:    Number(formData.id_funcion)
        });
        onGuardar?.({ ...formData, totalHoras, id_empleado: creado.id_empleado });
        setEditando(false);
        return;
      } catch (err) {
        setAlerta({ tipo: "danger", mensaje: "Error al crear el horario. Es posible que el empleado ya tenga un turno asignado para este día en esta sucursal." }); // 👈
        return;
      }
    }

    onGuardar?.({ ...formData, totalHoras });
    setEditando(false);
  };

  // ── Render ──────────────────────────────────────
  return (
    <div className="card border mb-2 shadow-sm">
      {/* NÚMERO DE TARJETA */}
      <div className="card-header py-1 px-3 bg-light d-flex align-items-center">
        <span className="fw-semibold small text-muted">
          N° {numero}
        </span>
      </div>

      {/* ALERTA */}
      {alerta && (
        <Alerts
          tipo={alerta.tipo}
          mensaje={alerta.mensaje}
          onClose={() => setAlerta(null)}
        />
      )}

      <div className="card-body py-2 px-3">
        <div className="row g-2 align-items-center">

          {/* EMPLEADO */}
          <div className="col-md-3" style={{ position: "relative" }}>
            <label className="form-label small mb-0 fw-semibold">
              Empleado
              {/* indicador de sucursal filtrada */}
              {sucursalFiltro !== idSucursal && (
                <span
                  className="badge ms-1"
                  style={{
                    fontSize: "0.65rem",
                    backgroundColor: sucursalFiltro
                      ? sucursales.find(s => s.id_sucursal === sucursalFiltro)?.codigo_css ?? "#6c757d"
                      : "#6c757d"
                  }}
                >
                  {sucursalFiltro
                    ? sucursales.find(s => s.id_sucursal === sucursalFiltro)?.nombre
                    : "Todas"}
                </span>
              )}
            </label>

            {editando ? (
              <>
                <select
                  className="form-select form-select-sm"
                  value={formData.id_empleado}
                  onChange={e => handleChange("id_empleado", e.target.value)}
                  onContextMenu={handleContextMenu}
                  title="Click derecho para filtrar por sucursal"
                >
                  <option value="">Seleccione</option>
                  {empleados.map(e => (
                    <option key={e.id_empleado} value={e.id_empleado}>
                      {e.nombre}
                    </option>
                  ))}
                </select>

                {/* Menú contextual */}
                {menuVisible && (
                  <ul
                    className="list-group shadow"
                    style={{
                      position: "fixed",
                      top: menuPos.y,
                      left: menuPos.x,
                      zIndex: 9999,
                      minWidth: 160,
                      cursor: "pointer"
                    }}
                  >
                    <li
                      className={`list-group-item list-group-item-action small py-1 ${!sucursalFiltro ? "active" : ""}`}
                      onClick={() => seleccionarSucursal(null)}
                    >
                      Todas las sucursales
                    </li>
                    {sucursales.map(s => (
                      <li
                        key={s.id_sucursal}
                        className="list-group-item list-group-item-action small py-1 d-flex align-items-center gap-2"
                        style={{
                          borderLeft: `4px solid ${s.codigo_css || "#ccc"}`,
                          backgroundColor: sucursalFiltro === s.id_sucursal ? s.codigo_css + "33" : "" // 33 = 20% opacidad
                        }}
                        onClick={() => seleccionarSucursal(s.id_sucursal)}
                      >
                        <span
                          style={{
                            width: 10,
                            height: 10,
                            borderRadius: "50%",
                            backgroundColor: s.codigo_css || "#ccc",
                            flexShrink: 0
                          }}
                        />
                        {s.nombre}
                      </li>
                    ))}
                  </ul>
                )}
              </>
            ) : (
              <div className="form-control-plaintext form-control-sm">{nombreEmpleado()}</div>
            )}
          </div>

          {/* FUNCIÓN */}
          <div className="col-md-3">
            <label className="form-label small mb-0 fw-semibold">Función</label>
            {editando ? (
              <select
                className="form-select form-select-sm"
                value={formData.id_funcion}
                onChange={e => handleChange("id_funcion", e.target.value)}
              >
                <option value="">Seleccione</option>
                {funciones.map(f => (
                  <option key={f.id_funcion} value={f.id_funcion}>
                    {f.nombre}
                  </option>
                ))}
              </select>
            ) : (
              <div className="form-control-plaintext form-control-sm">{nombreFuncion()}</div>
            )}
          </div>

          {/* HORA ENTRADA */}
          <div className="col-md-2">
            <label className="form-label small mb-0 fw-semibold">Entrada</label>
            {editando ? (
              <input
                type="time"
                className="form-control form-control-sm"
                value={formData.hora_entrada}
                onChange={e => handleChange("hora_entrada", e.target.value)}
              />
            ) : (
              <div className="form-control-plaintext form-control-sm">{formData.hora_entrada || "—"}</div>
            )}
          </div>

          {/* HORA SALIDA */}
          <div className="col-md-2">
            <label className="form-label small mb-0 fw-semibold">Salida</label>
            {editando ? (
              <input
                type="time"
                className="form-control form-control-sm"
                value={formData.hora_salida}
                onChange={e => handleChange("hora_salida", e.target.value)}
              />
            ) : (
              <div className="form-control-plaintext form-control-sm">{formData.hora_salida || "—"}</div>
            )}
          </div>

          {/* TOTAL HORAS */}
          <div className="col-md-1">
            <label className="form-label small mb-0 fw-semibold">Total</label>
            <div className="form-control-plaintext form-control-sm fw-bold text-primary">
              {totalHoras}
            </div>
          </div>

          {/* BOTONES */}
          <div className="col-md-1 d-flex gap-1 justify-content-end align-items-end pb-1">
            {editando ? (
              <>
                <button
                  className="btn btn-success btn-sm"
                  title="Guardar"
                  onClick={handleGuardar}
                >
                  <i className="bi bi-check-lg"></i>
                </button>
                <button
                  className="btn btn-secondary btn-sm"
                  title="Cancelar"
                  onClick={handleCancelar}
                >
                  <i className="bi bi-x-lg"></i>
                </button>
              </>
            ) : (
              <>
                <button
                  className="btn btn-outline-warning btn-sm"
                  title="Editar"
                  onClick={handleEditar}
                >
                  <i className="bi bi-pencil"></i>
                </button>
                <button
                  className="btn btn-outline-danger btn-sm"
                  title="Eliminar"
                  onClick={async () => {
                    // Solo llama a la API si es un turno existente (no uno nuevo sin guardar)
                    if (turno) {
                      try {
                        await deleteHorario(
                          turno.id_empleado,
                          Number(idSucursal),
                          fecha
                        );
                      } catch (err) {
                        console.error("Error al eliminar horario:", err);
                        return;
                      }
                    }
                    onEliminar?.(); // 👈 avisa al padre para quitar la tarjeta del estado
                  }}
                >
                  <i className="bi bi-trash"></i>
                </button>
              </>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default TarjetaTurno;
</file>

<file path="genesis-app-web/src/components/ver_horarios/HorarioTabla.jsx">
// src/components/ver_horarios/HorarioTabla.jsx
import React, { useRef, useState, useEffect } from "react";
import html2canvas from "html2canvas";

const getContrastColor = (hex) => {
  if (!hex) return "#000";
  const h = hex.replace("#", "");
  const r = parseInt(h.substr(0, 2), 16);
  const g = parseInt(h.substr(2, 2), 16);
  const b = parseInt(h.substr(4, 2), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.5 ? "#000" : "#fff";
};

const formatHora = (hora) => hora?.slice(0, 5) ?? "";

// Formatea "DD/MM/YYYY" → "DD/MM"
const formatRango = (fecha) => fecha?.slice(0, 5) ?? "";

const buildPivot = (horariosSucursal, idSucursalActual, dataSucursales) => {
  const pivot = {};
  const funcionesMap = {};
  const sucursalesUsadasMap = {}

  const globalIdx = {};
  if (dataSucursales) {
    dataSucursales.forEach(suc => {
      suc.horarios.forEach(({ dia, empleados }) => {
        empleados.forEach(emp => {
          if (!globalIdx[emp.id_empleado]) globalIdx[emp.id_empleado] = {};
          if (!globalIdx[emp.id_empleado][dia]) globalIdx[emp.id_empleado][dia] = [];
          globalIdx[emp.id_empleado][dia].push({
            id_sucursal: suc.id_sucursal,
            nombre:      suc.nombre,
            codigo_css:  suc.codigo_css
          });
        });
      });
    });
  }

  horariosSucursal.forEach(({ dia, empleados }) => {
    empleados.forEach(emp => {
      if (!pivot[emp.id_empleado]) {
        pivot[emp.id_empleado] = {
          id_empleado: emp.id_empleado,
          displayName: emp.apodo || emp.nombre,
          horarios: {}
        };
      }

      const otrasSucursales = (globalIdx[emp.id_empleado]?.[dia] || [])
        .filter(s => s.id_sucursal !== idSucursalActual);

      otrasSucursales.forEach(s => {
        sucursalesUsadasMap[s.id_sucursal] = s; // 👈
      });

      pivot[emp.id_empleado].horarios[dia] = {
        texto:          `${formatHora(emp.hora_entrada)} - ${formatHora(emp.hora_salida)}`,
        colorFuncion:   emp.Funcion?.codigo_css ?? null,
        otrasSucursales
      };

      if (emp.Funcion) {
        funcionesMap[emp.Funcion.id_funcion] = {
          nombre:     emp.Funcion.nombre_funcion,
          codigo_css: emp.Funcion.codigo_css
        };
      }
    });
  });

  Object.values(pivot).forEach(emp => {
    Object.entries(globalIdx[emp.id_empleado] || {}).forEach(([dia, sucs]) => {
      if (emp.horarios[dia]) return;
      const externa = sucs.find(s => s.id_sucursal !== idSucursalActual);
      if (externa && !emp.horarios[dia]) {
        emp.horarios[dia] = {
          texto: null, colorFuncion: null, otrasSucursales: [],
          sucursalExterna: externa
        };
      }
    });
  });

  return {
    empleados: Object.values(pivot),
    funciones: Object.values(funcionesMap),
    sucursalesUsadas: Object.values(sucursalesUsadasMap) // 👈 faltaba esto
  };
};

function HorarioTabla({
  horariosSucursal = [],
  diasSemana = [],
  color = "",
  sucursalNombre = "",
  idSucursal,
  dataSucursales,
  fechaInicio,
  fechaFin,
  mostrarAcciones = true
}) {
  const { empleados, funciones, sucursalesUsadas } = buildPivot(horariosSucursal, idSucursal, dataSucursales);
  const tablaRef = useRef(null);
  const [verFunciones, setVerFunciones] = useState(() => {
    return JSON.parse(localStorage.getItem("horarioFunciones")) ?? true;
  });
  const [verSucursales, setVerSucursales] = useState(() => {
    return JSON.parse(localStorage.getItem("horarioSucursales")) ?? true;
  });
  const titulo = `${sucursalNombre}   ·   Sem. ${formatRango(fechaInicio)} – ${formatRango(fechaFin)}`;

  const handleDescargar = async () => {
    if (!tablaRef.current) return;
    const canvas = await html2canvas(tablaRef.current, { scale: 2 });
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = `horario_${sucursalNombre.replace(/\s+/g, "_")}.png`;
    link.click();
  };

  const handleCompartir = async () => {
    if (!tablaRef.current) return;
    const canvas = await html2canvas(tablaRef.current, { scale: 2 });
    const blob = await new Promise(res => canvas.toBlob(res, "image/png"));
    const file = new File([blob], `horario_${sucursalNombre}.png`, { type: "image/png" });
    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file], title: `Horario ${sucursalNombre}` });
    } else {
      alert("Compartir no está soportado en este navegador.");
    }
  };

  useEffect(() => {
    localStorage.setItem("horarioFunciones", verFunciones);
  }, [verFunciones]);

  useEffect(() => {
    localStorage.setItem("horarioSucursales", verSucursales);
  }, [verSucursales]);

  return (
    <div>
      {/* Botones */}
      {mostrarAcciones && (
        <div className="d-flex justify-content-end gap-2 mb-2">
          <button className="btn btn-outline-primary btn-sm" onClick={handleDescargar}>
            <i className="bi bi-download me-1"></i> Descargar
          </button>

          <button className="btn btn-outline-success btn-sm" onClick={handleCompartir}>
            <i className="bi bi-share me-1"></i> Compartir
          </button>
        </div>
      )}
      <div className="d-flex justify-content-end gap-4 mb-2 align-items-center">
        <div className="form-check form-switch">
          <input
            className="form-check-input"
            type="checkbox"
            checked={verFunciones}
            onChange={() => setVerFunciones(v => !v)}
            id="toggleFunciones"
          />
          <label className="form-check-label" htmlFor="toggleFunciones">
            Funciones
          </label>
        </div>
        <div className="form-check form-switch">
          <input
            className="form-check-input"
            type="checkbox"
            checked={verSucursales}
            onChange={() => setVerSucursales(v => !v)}
            id="toggleSucursales"
          />
          <label className="form-check-label" htmlFor="toggleSucursales">
            Sucursales
          </label>
        </div>
      </div>
      <div ref={tablaRef} style={{ backgroundColor: "#fff", padding: 8 }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{
            width: "100%",
            tableLayout: "fixed",       // 👈 columnas iguales
            borderCollapse: "collapse",
            fontSize: 13
          }}>
            <thead>
              <tr>
                <th
                  colSpan={diasSemana.length + 1}
                  style={{
                    backgroundColor: color || "#0d6efd",
                    color: getContrastColor(color || "#0d6efd"),
                    padding: "8px 6px",
                    textAlign: "center",
                    border: "1px solid #dee2e6",
                    fontSize: 14,
                    fontWeight: "bold"
                  }}
                >
                  {titulo}
                </th>
              </tr>
              <tr>
                {/* Columna empleado más ancha */}
                <th style={{
                  width: 130,
                  backgroundColor: "#212529",
                  color: "#fff",
                  padding: "6px 8px",
                  textAlign: "left",
                  border: "1px solid #dee2e6"
                }}>
                  Empleado
                </th>
                {diasSemana.map(d => (
                  <th key={d.fecha} style={{
                    backgroundColor: "#212529",
                    color: "#fff",
                    padding: "6px 4px",
                    textAlign: "center",
                    border: "1px solid #dee2e6"
                  }}>
                    {d.label.split(" ")[0]} {/* solo abreviacion */}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {empleados.length === 0 ? (
                <tr>
                  <td
                    colSpan={diasSemana.length + 1}
                    style={{ padding: 8, textAlign: "center", color: "#6c757d", border: "1px solid #dee2e6" }}
                  >
                    Sin datos de horario para esta semana
                  </td>
                </tr>
              ) : (
                empleados.map((emp, empIdx) => (
                  <tr key={emp.id_empleado} style={{ backgroundColor: empIdx % 2 === 0 ? "#fff" : "#f8f9fa" }}>
                    <td style={{
                      padding: "6px 8px",
                      textAlign: "left",
                      fontWeight: "bold",
                      border: "1px solid #dee2e6",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis"
                    }}>
                      {emp.displayName}
                    </td>
                    {diasSemana.map(d => {
                      const celda = emp.horarios[d.fecha];

                      if (!celda) return (
                        <td key={d.fecha} style={{
                          padding: "6px 4px",
                          textAlign: "center",
                          color: "#adb5bd",
                          fontSize: 11,
                          border: "1px solid #dee2e6"
                        }}>
                          LIBRE
                        </td>
                      );

                      if (celda.sucursalExterna && verSucursales) return (
                        <td key={d.fecha} style={{
                          padding: "6px 4px",
                          textAlign: "center",
                          backgroundColor: celda.sucursalExterna.codigo_css || "#ccc",
                          color: getContrastColor(celda.sucursalExterna.codigo_css || "#ccc"),
                          fontWeight: "bold",
                          fontSize: 11,
                          border: "1px solid #dee2e6"
                        }}>
                          {celda.sucursalExterna.nombre}
                        </td>
                      );

                      return (
                        <td key={d.fecha} style={{
                          padding: "6px 4px",
                          textAlign: "center",
                          border: "1px solid #dee2e6",
                          position: "relative"
                        }}>
                          {verFunciones && celda.colorFuncion && (
                            <span style={{
                              position: "absolute", top: 0, left: 0,
                              width: 0, height: 0, borderStyle: "solid",
                              borderWidth: "12px 12px 0 0",
                              borderColor: `${celda.colorFuncion} transparent transparent transparent`
                            }} />
                          )}
                          {verSucursales && celda.otrasSucursales?.length > 0 && (
                            <span style={{ position: "absolute", top: 3, right: 3, display: "flex", gap: 2 }}>
                              {celda.otrasSucursales.map(s => (
                                <span key={s.id_sucursal} title={s.nombre} style={{
                                  width: 8, height: 8, borderRadius: "50%",
                                  backgroundColor: s.codigo_css || "#ccc",
                                  display: "inline-block",
                                  border: "1px solid rgba(0,0,0,0.2)"
                                }} />
                              ))}
                            </span>
                          )}
                          <span style={{ fontSize: 12 }}>{celda.texto}</span>
                        </td>
                      );
                    })}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {((verFunciones && funciones.length > 0) || (verSucursales && sucursalesUsadas.length > 0)) && (
          <div style={{ display: "flex", gap: 24, marginTop: 8, flexWrap: "wrap" }}>

            {verFunciones && funciones.length > 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span style={{ fontWeight: "bold", fontSize: 12 }}>Funciones</span>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {funciones.map(f => (
                    <span key={f.nombre} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12 }}>
                      <span style={{
                        width: 12, height: 12,
                        backgroundColor: f.codigo_css,
                        display: "inline-block",
                        flexShrink: 0,
                        clipPath: "polygon(0 0, 100% 0, 0 100%)"
                      }} />
                      {f.nombre}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {verSucursales && sucursalesUsadas.length > 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span style={{ fontWeight: "bold", fontSize: 12 }}>Locales</span>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {sucursalesUsadas.map(s => (
                    <span key={s.id_sucursal} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12 }}>
                      <span style={{
                        width: 10, height: 10,
                        borderRadius: "50%",
                        backgroundColor: s.codigo_css || "#ccc",
                        display: "inline-block",
                        border: "1px solid rgba(0,0,0,0.2)",
                        flexShrink: 0
                      }} />
                      {s.nombre}
                    </span>
                  ))}
                </div>
              </div>
            )}

          </div>
        )}
      </div>
    </div>
  );
}

export default HorarioTabla;
</file>

<file path="genesis-app-web/src/utils/normalizers/fecha.js">
// src/utils/normalizer/fecha.js

/**
 * Convierte una fecha desde formato de visualización (dd/mm/yyyy)
 * al formato aceptado por <input type="date"> (yyyy-mm-dd)
 */
export const date_fromDisplayToInput = (fecha) => {
  if (!fecha || typeof fecha !== "string") return "";
  const [d, m, y] = fecha.split("/");
  if (!d || !m || !y) return "";
  return `${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`;
};

/**
 * Convierte una fecha desde el formato del input date (yyyy-mm-dd)
 * al formato estándar que devuelve la API (dd/mm/yyyy)
 */
export const date_fromInputToDisplay = (fecha) => {
  if (!fecha || typeof fecha !== "string") return "";
  const [y, m, d] = fecha.split("-");
  if (!d || !m || !y) return "";
  return `${d.padStart(2, "0")}/${m.padStart(2, "0")}/${y}`;
};

/**
 * Convierte "DD/MM/YYYY" → texto legible (ej: "lun. 3 de marzo")
 */
export const date_toReadable = (fechaStr) => {
  if (!fechaStr || typeof fechaStr !== "string") return "";
  const [dd, mm, yyyy] = fechaStr.split("/");
  if (!dd || !mm || !yyyy) return "";
  const fecha = new Date(parseInt(yyyy), parseInt(mm) - 1, parseInt(dd));
  return fecha.toLocaleDateString("es-ES", {
    weekday: "short",
    day: "numeric",
    month: "long"
  });
};

// Suma array de strings "HH:MM:SS" → "HH:MM"
export const sumarHoras = (horas) => {
  const totalMin = horas.reduce((acc, h) => {
    if (!h) return acc;
    const [hh, mm] = h.split(":").map(Number);
    return acc + hh * 60 + mm;
  }, 0);
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
};
</file>

<file path="genesis-api-app/routes/cuenta.routes.js">
// routes/cuenta.routes.js
import express from "express";
import {
  loginSolicitar,
  loginVerificar,
  getCuentasByLocal,
  crearCuentaPorAdmin,
  getMiCuenta,
  updateMiCuenta,
  updateSucursalCuenta,
  deleteCuenta,
} from "../controllers/cuenta.controller.js";
import { authenticateToken } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

// 🔓 Públicas: login passwordless en 2 pasos
router.post("/login/solicitar", loginSolicitar);
router.post("/login/verificar", loginVerificar);

// 🔒 Admin
router.get("/", authenticateToken, authorizeRoles(1), getCuentasByLocal);
router.post("/admin", authenticateToken, authorizeRoles(1), crearCuentaPorAdmin);
router.patch("/:id/sucursal", authenticateToken, authorizeRoles(1), updateSucursalCuenta);
router.delete("/:id", authenticateToken, authorizeRoles(1), deleteCuenta);

// 🔒 Mi cuenta
router.get("/me", authenticateToken, getMiCuenta);
router.put("/me", authenticateToken, updateMiCuenta);

export default router;
</file>

<file path="genesis-api-app/package.json">
{
  "name": "genesis-api-app",
  "version": "1.0.0",
  "main": "server.js",
  "type": "module",
  "scripts": {
    "preinstall": "npx only-allow pnpm",
    "dev": "nodemon server.js",
    "start": "node server.js",
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "description": "",
  "dependencies": {
    "argon2": "^0.44.0",
    "bcrypt": "^6.0.0",
    "cors": "^2.8.5",
    "dayjs": "^1.11.19",
    "dotenv": "^17.2.3",
    "express": "^5.1.0",
    "express-rate-limit": "^8.2.1",
    "helmet": "^8.1.0",
    "jsonwebtoken": "^9.0.3",
    "mariadb": "^3.4.5",
    "morgan": "^1.10.1",
    "nodemailer": "^8.0.5",
    "sequelize": "^6.37.7",
    "uuid": "^14.0.0"
  },
  "devDependencies": {
    "nodemon": "^3.1.10"
  }
}
</file>

<file path="genesis-app-web/src/assets/navbar.json">
[
    {
        "label": "Gestión Horarios",
        "dropdown": true,
        "items": [
            { "label": "Crear Horarios", "href": "/crear+horarios" },
            { "label": "Ver Horarios", "href": "/ver+horarios" },
            { "label": "Administrar Reglas Turno", "href": "/reglas-turno" }
        ],
        "active": true
    },
    {
        "label": "Gestión Asistencias",
        "dropdown": true,
        "items": [
            { "label": "Registrar Asistencias Huellero", "href": "/registrar+horas+huellero" },
            { "label": "Registrar Horas Libro", "href": "/horas+libro" }
        ]
    },
    {
        "label": "Empleados",
        "dropdown": true,
        "items": [
            { "label": "Ver Empleados", "href": "/empleados" },
            { "label": "Ingresar Empleado", "href": "/formulario_empleado" }
        ]
    },
    {
        "label": "Administración",
        "dropdown": true,
        "items": [
            { "label": "Gestionar Cuentas", "href": "/cuentas" },
            { "label": "Gestionar Sucursales", "href": "/sucursales" }
        ]
    }
]
</file>

<file path="genesis-app-web/src/components/empleados/DisponibilidadCard.jsx">
// src/components/empleados/DisponibilidadCard.jsx
import React, { useEffect, useMemo, useState } from "react";
import BadgeDisponibilidad from "../BadgeDisponibilidad";
import Alerts from "../Alerts.jsx";
import HistorialDisponibilidadTable from "./HistorialDisponibilidadTable";
import { postHistorialDisponibilidad } from "../../utils/apis/api-app/post.js";
import { deleteHistorialDisponibilidad } from "../../utils/apis/api-app/delete.js";
import { validarDisponibilidad } from "../../utils/validators/disponibilidad.js";
import { date_fromInputToDisplay } from "../../utils/normalizers/fecha.js";

// 👆 getDisponibilidadEmpleadoPorFecha eliminado — ya no se necesita

const DisponibilidadCard = ({ empleado, tiposDisponibilidad = [] }) => {
  const [editando, setEditando] = useState(false);
  const [alerta, setAlerta] = useState(null);
  const [historialOriginal, setHistorialOriginal] = useState([]);
  const [historialEditado, setHistorialEditado] = useState([]);

  // 🔹 Estado actual derivado directo del empleado, sin llamada a la API
  const [estadoActual, setEstadoActual] = useState(
    empleado.estado_disponibilidad ?? "SIN REGISTRO"
  );

  const [formData, setFormData] = useState({
    id_tipo_disponibilidad: "",
    fecha_inicio: "",
    fecha_termino: "",
  });

  const hoy = new Date().toISOString().split("T")[0];

  // 🔹 Normalizar historial
  const normalizarHistorial = (historial = []) =>
    historial.map((h, i) => {
      const tipoTexto = h.TipoDisponibilidad?.tipo_disponibilidad || "—";
      const tipoObj = tiposDisponibilidad.find(
        (d) => d.tipo_disponibilidad === tipoTexto
      );
      return {
        __id: i + 1,
        registro: h.registro,
        id_tipo_disponibilidad: tipoObj?.id_tipo_disponibilidad,
        disponibilidad: tipoTexto,
        fecha_inicio: h.fecha_inicio,
        fecha_termino: h.fecha_termino,
      };
    });

  const periodoActual = useMemo(() => {
    if (!historialEditado.length) return null;

    const ordenado = [...historialEditado].sort(
      (a, b) => new Date(b.registro) - new Date(a.registro)
    );

    // Buscar el registro más reciente que tenga fecha_inicio (licencia/vacaciones activa)
    const conPeriodo = ordenado.find(
      (h) => h.fecha_inicio && h.fecha_termino && h.fecha_termino >= hoy
    );

    return conPeriodo ?? null;
  }, [historialEditado, hoy]);

  // 🔹 Inicializar historial
  useEffect(() => {
    if (tiposDisponibilidad.length && empleado.HistorialDisponibilidads) {
      const normalizado = normalizarHistorial(empleado.HistorialDisponibilidads);
      setHistorialOriginal(normalizado);
      setHistorialEditado(normalizado);
    }
  }, [tiposDisponibilidad, empleado.HistorialDisponibilidads]);

  // 🔹 Sincronizar estadoActual si cambia el empleado
  useEffect(() => {
    setEstadoActual(empleado.estado_disponibilidad ?? "SIN REGISTRO");
  }, [empleado.id_empleado]);

  const disponibilidadSeleccionadaObj = tiposDisponibilidad.find(
    (d) => d.tipo_disponibilidad === estadoActual
  );

  const tipoSeleccionadoTexto = tiposDisponibilidad.find(
    (d) => d.id_tipo_disponibilidad === formData.id_tipo_disponibilidad
  )?.tipo_disponibilidad;

  const fechasDeshabilitadas =
    !tipoSeleccionadoTexto ||
    tipoSeleccionadoTexto === "DISPONIBLE" ||
    tipoSeleccionadoTexto === "NO DISPONIBLE";

  /* ===============================
     HANDLERS
  =============================== */
  const handleGuardar = async () => {
    const tipoSeleccionado = tiposDisponibilidad.find(
      (d) => d.id_tipo_disponibilidad === formData.id_tipo_disponibilidad
    )?.tipo_disponibilidad;

    const errores = validarDisponibilidad({
      disponibilidad: tipoSeleccionado,
      fecha_inicio: formData.fecha_inicio,
      fecha_termino: formData.fecha_termino,
    });

    if (Object.keys(errores).length > 0) {
      setAlerta({ tipo: "danger", mensaje: Object.values(errores).join("\n") });
      return;
    }

    try {
      const id_tipo_disponibilidad = formData.id_tipo_disponibilidad;
      if (!id_tipo_disponibilidad) throw new Error("Tipo de disponibilidad inválido");

      await postHistorialDisponibilidad(
        empleado.id_empleado,
        id_tipo_disponibilidad,
        formData.fecha_inicio || null,
        formData.fecha_termino || null
      );

      const tipoTexto =
        tiposDisponibilidad.find(
          (d) => d.id_tipo_disponibilidad === id_tipo_disponibilidad
        )?.tipo_disponibilidad || "—";

      // 🔹 Actualizar estado local sin llamar a la API
      setEstadoActual(tipoTexto);

      setHistorialEditado((prev) => [
        ...prev,
        {
          __id: prev.length + 1,
          registro: hoy,
          id_tipo_disponibilidad,
          disponibilidad: tipoTexto,
          fecha_inicio: formData.fecha_inicio,
          fecha_termino: formData.fecha_termino,
        },
      ]);

      setFormData({ id_tipo_disponibilidad: "", fecha_inicio: "", fecha_termino: "" });
      setAlerta({ tipo: "success", mensaje: "Disponibilidad registrada correctamente" });
      setEditando(false);
    } catch (error) {
      setAlerta({ tipo: "danger", mensaje: error.message });
    }
  };

  const handleCancelar = () => {
    setFormData({ id_tipo_disponibilidad: "", fecha_inicio: "", fecha_termino: "" });
    setHistorialEditado(historialOriginal);
    setEditando(false);
    setAlerta(null);
  };

  const marcarEliminarHistorial = async (registro) => {
    try {
      await deleteHistorialDisponibilidad(
        empleado.id_empleado,
        registro.id_tipo_disponibilidad,
        registro.registro
      );

      const filtrar = (prev) =>
        prev.filter(
          (h) =>
            !(
              h.id_tipo_disponibilidad === registro.id_tipo_disponibilidad &&
              h.registro === registro.registro
            )
        );

      setHistorialOriginal(filtrar);
      setHistorialEditado(filtrar);

      // 🔹 Recalcular estado desde el historial actualizado sin llamar a la API
      const historialActualizado = historialEditado.filter(
        (h) =>
          !(
            h.id_tipo_disponibilidad === registro.id_tipo_disponibilidad &&
            h.registro === registro.registro
          )
      );

      const ultimoRegistro = [...historialActualizado]
        .filter((h) => h.registro <= hoy)
        .sort((a, b) => (a.registro > b.registro ? -1 : 1))[0];

      setEstadoActual(ultimoRegistro?.disponibilidad ?? "SIN REGISTRO");

      setEditando(false);
      setAlerta({ tipo: "success", mensaje: "Registro eliminado y cambios guardados" });
    } catch (error) {
      setAlerta({ tipo: "danger", mensaje: error.message });
    }
  };

  /* ===============================
     RENDER
  =============================== */
  return (
    <div className="card shadow-sm mb-4">
      {alerta && (
        <Alerts tipo={alerta.tipo} mensaje={alerta.mensaje} onClose={() => setAlerta(null)} />
      )}

      <div className="card-header d-flex justify-content-between align-items-center">
        <span className="fw-bold">
          <i className="bi bi-calendar-check me-2"></i> Datos de Disponibilidad
        </span>

        {!editando ? (
          <button className="btn btn-outline-warning btn-sm" onClick={() => setEditando(true)}>
            <i className="bi bi-pencil me-1"></i> Editar
          </button>
        ) : (
          <div>
            <button className="btn btn-outline-secondary btn-sm me-2" onClick={handleCancelar}>
              <i className="bi bi-x-circle me-1"></i> Cancelar
            </button>
            <button className="btn btn-outline-success btn-sm" onClick={handleGuardar}>
              <i className="bi bi-save me-1"></i> Guardar
            </button>
          </div>
        )}
      </div>

      <div className="card-body">
        <strong>Disponibilidad:</strong>

        {editando ? (
        <>
          <select
            className="form-select form-select-sm mt-2"
            value={formData.id_tipo_disponibilidad || ""}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                id_tipo_disponibilidad: Number(e.target.value),
                fecha_inicio: "",   // 👈 resetear fechas al cambiar tipo
                fecha_termino: "",
              }))
            }
          >
            <option value="">Seleccione</option>
            {tiposDisponibilidad.map((d) => (
              <option key={d.id_tipo_disponibilidad} value={d.id_tipo_disponibilidad}>
                {d.tipo_disponibilidad}
              </option>
            ))}
          </select>

          <div className="row mt-2">
            <div className="col-6">
              <small>Inicio</small>
              <input
                type="date"
                className="form-control form-control-sm"
                value={formData.fecha_inicio}
                min={hoy}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    fecha_inicio: e.target.value,
                    fecha_termino: "", // resetear término si cambia inicio
                  }))
                }
                disabled={fechasDeshabilitadas}
              />
            </div>
            <div className="col-6">
              <small>Término</small>
              <input
                type="date"
                className="form-control form-control-sm"
                value={formData.fecha_termino}
                min={
                  formData.fecha_inicio
                    ? new Date(new Date(formData.fecha_inicio).getTime() + 86400000)
                        .toISOString()
                        .split("T")[0]
                    : hoy
                }
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, fecha_termino: e.target.value }))
                }
                disabled={fechasDeshabilitadas || !formData.fecha_inicio}
              />
            </div>
          </div>
        </>
        ) : (
          <>
            <div className="mt-2">
              {/* 🔹 Usa estadoActual directo, sin depender de disponibilidadActual */}
              <BadgeDisponibilidad disponibilidad={estadoActual} />
            </div>
            <div className="text-muted small mt-1">
              <div>
                Inicio:{" "}
                {periodoActual?.fecha_inicio
                  ? date_fromInputToDisplay(periodoActual.fecha_inicio)
                  : "—"}
              </div>
              <div>
                Término:{" "}
                {periodoActual?.fecha_termino
                  ? date_fromInputToDisplay(periodoActual.fecha_termino)
                  : "—"}
              </div>
            </div>
          </>
        )}

        <hr />

        <HistorialDisponibilidadTable
          editando={editando}
          data={historialEditado}
          idEmpleado={empleado.id_empleado}
          onDeleted={marcarEliminarHistorial}
        />
      </div>
    </div>
  );
};

export default DisponibilidadCard;
</file>

<file path="genesis-app-web/src/pages/CalendarioMes.jsx">
// src/pages/CalendarioMes.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getCalendario } from "../utils/apis/calendario";
import SemanasAccordion from "../components/crear_horarios/SemanasAccordion";
import SemanasLista from "../components/ver_horarios/SemanasLista";
import HorasLibroTabs from "../components/registrar_horas_libro/HorasLibroTabs";
import { getSucursalesByCuenta } from "../utils/apis/api-app/get";

import mesesJson from "../assets/meses.json";

const cacheCalendarios = {};

function CalendarioMes({ modo = "crear" }) {
  const [idSucursal, setIdSucursal] = useState(null);
  const { sucursal } = useParams();
  const navigate = useNavigate();

  const hoy = new Date();
  const hoyBase = new Date(hoy.getFullYear(), hoy.getMonth(), 1);

  const [anio, setAnio] = useState(hoyBase.getFullYear());
  const [mes, setMes] = useState(hoyBase.getMonth() + 1);

  const [semanas, setSemanas] = useState([]);

  // ============================
  // Cargar calendario
  // ============================
  useEffect(() => {

    const cargar = async () => {

      const key = `${anio}-${mes}`;

      // ✔ Ya cargado -> usar cache
      if (cacheCalendarios[key]) {
        setSemanas(cacheCalendarios[key]);
        return;
      }

      const data = await getCalendario(anio, mes);
      if (!data?.semanas) return;

      const semanasTransformadas = data.semanas.map(semana => ({
        num_semana: semana.num_semana,
        fecha_inicio: semana.fecha_inicio,
        fecha_termino: semana.fecha_termino,

        dias: semana.dias.map(d => ({
          texto: `${d.abreviacion} ${String(d.numero).padStart(2,"0")}`,
          fecha: d.fecha,
          esFeriado: d.es_feriado,
          nombreFeriado: d.nombre_feriado,
          pertenece_mes: d.pertenece_mes,

          // ⭐ IMPORTANTE
          cumpleanios: d.cumpleanios || []
        }))
      }));


      cacheCalendarios[key] = semanasTransformadas;
      setSemanas(semanasTransformadas);
    };

    cargar();

  }, [anio, mes]);

  useEffect(() => {
    const cargarIdSucursal = async () => {
      const lista = await getSucursalesByCuenta(); // ya tienes este import
      const encontrada = lista.find(
        s => s.nombre === decodeURIComponent(sucursal)
      );
      if (encontrada) setIdSucursal(encontrada.id_sucursal);
    };
    cargarIdSucursal();
  }, [sucursal]);


  // ============================
  // Cambiar Mes (RESTRINGIDO)
  // ============================
  const cambiarMes = (fechaNueva) => {

    const diffMeses =
      (fechaNueva.getFullYear() - hoyBase.getFullYear()) * 12 +
      (fechaNueva.getMonth() - hoyBase.getMonth());

    // 🔒 Limite FIJO basado en HOY
    if (diffMeses < -3 || diffMeses > 3) return;

    setMes(fechaNueva.getMonth() + 1);
    setAnio(fechaNueva.getFullYear());
  };

  // ============================
  // Navegación
  // ============================
  const irADetalleDia = (dia) => {
    const fechaURL = dia.fecha.replaceAll("/", "-");

    navigate(
      `/crear+horarios/${sucursal}/turnos/${fechaURL}`,
      { state: { dia, id_sucursal: idSucursal } }
    );
  };

  const irADetalleSemana = (inicio, fin) => {
    navigate(`/ver+horarios/${inicio}_${fin}`);
  };


  // ============================
  // Generar meses visibles
  // ============================
  const mesesVisibles = [];

  for (let offset = -3; offset <= 3; offset++) {

    const f = new Date(hoyBase);
    f.setMonth(hoyBase.getMonth() + offset);

    const info = mesesJson.find(m => m.numero === f.getMonth() + 1);

    mesesVisibles.push({
      fecha: f,
      nombre: info.nombre,
      mes: f.getMonth() + 1,
      anio: f.getFullYear()
    });
  }

  // ============================
  // Título Mes
  // ============================
  const mesTitulo = mesesJson.find(m => m.numero === mes);

  // Calcula inicio y fin del rango visible
  const mesInicio = mesesVisibles[0];
  const mesFin    = mesesVisibles[mesesVisibles.length - 1];

  return (
    <div className="container mt-4">

      <h2 className="text-center">
        {modo === "crear"
          ? decodeURIComponent(sucursal)
          : modo === "libro"
          ? `Horas Libro - ${decodeURIComponent(sucursal)}`
          : "Ver Horarios"}
      </h2>

      {/* ⭐ NOMBRE MES */}
      <h3 className="text-center mb-4">
        {mesTitulo?.nombre} {anio}
      </h3>



      {/* ================= PAGINACIÓN LIMITADA ================= */}
      <nav>
        <ul className="pagination justify-content-center flex-wrap">

          {mesesVisibles.map(({ fecha, nombre, mes:m, anio:a }) => (

            <li
              key={`${a}-${m}`}
              className={`page-item ${mes === m && anio === a ? "active" : ""}`}
            >
              <button
                className="page-link"
                onClick={() => cambiarMes(fecha)}
              >
                {nombre}
              </button>
            </li>

          ))}

        </ul>
      </nav>



      {/* ================= CONTENIDO ================= */}
      {modo === "crear" ? (
        <SemanasAccordion semanas={semanas} onClickDia={irADetalleDia} />
      ) : modo === "ver" ? (
        <SemanasLista semanas={semanas} onClickSemana={irADetalleSemana} />
      ) : modo === "libro" ? (
        <HorasLibroTabs
          semanas={semanas}
          mes={mes}
          anio={anio}
          idSucursal={idSucursal}
          mesInicio={mesInicio.mes}
          anioInicio={mesInicio.anio}
          mesFin={mesFin.mes}
          anioFin={mesFin.anio}
        />
      ) : null } 

    </div>
  );
}

export default CalendarioMes;
</file>

<file path="genesis-app-web/src/pages/SeleccionarSucursal.jsx">
// src/pages/SeleccionarSucursal.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getSucursalesByCuenta } from "../utils/apis/api-app/get";
import BotonCubo from "../components/BotonCubo";

function SeleccionarSucursal({ modo = "crear" }) {
  const [sucursales, setSucursales] = useState([]);
  const navigate = useNavigate();

  const irACalendario = (sucursal, replace = false) => {
    const nombreNormalizado = encodeURIComponent(sucursal.nombre);
    const opts = { replace };

    if (modo === "crear") {
      navigate(`/crear+horarios/${nombreNormalizado}`, opts);
    } else if (modo === "libro") {
      navigate(`/horas+libro/${nombreNormalizado}`, opts);
    } else if (modo === "huellero") {
      navigate(`/registrar+horas+huellero/${nombreNormalizado}`, opts);
    } else if (modo === "reglas") {
      navigate(`/reglas-turno/${nombreNormalizado}`, {
        state: { id_sucursal: sucursal.id_sucursal },
        replace,
      });
    }
  };

  useEffect(() => {
    const cargar = async () => {
      const data = await getSucursalesByCuenta();
      const ordenadas = [...data].sort(
        (a, b) => Number(a.id_sucursal) - Number(b.id_sucursal)
      );
      setSucursales(ordenadas);

      // Una sola sucursal (supervisor) → saltar directo, sin clic
      if (ordenadas.length === 1) {
        irACalendario(ordenadas[0], true);
      }
    };
    cargar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Mientras carga (0) o está por redirigir (1), no mostramos la lista
  if (sucursales.length <= 1) {
    return (
      <div className="container mt-4 text-center text-muted">
        Cargando...
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h3 className="text-center mb-4">Selecciona la Sucursal</h3>

      <div className="d-flex flex-wrap gap-3 justify-content-center">
        {sucursales.map((s) => (
          <BotonCubo
            key={s.id_sucursal}
            texto={`${s.nombre}`}
            onClick={() => irACalendario(s)}
          />
        ))}
      </div>
    </div>
  );
}

export default SeleccionarSucursal;
</file>

<file path="genesis-api-app/controllers/horario.controller.js">
import HorarioService from "../services/horario.service.js";
const service = new HorarioService();

// 📋 GET /horario?id_sucursal=&fecha=&id_tipo_turno=
export const getHorariosPorFiltro = async (req, res) => {
  try {
    const { id_sucursal, fecha } = req.query;
    const id_local = req.user.local; // 👈
    const data = await service.getHorariosPorFiltro({
      id_sucursal: Number(id_sucursal),
      fecha,
      id_local: Number(id_local)
    });
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// ➕ POST /horario
export const createHorario = async (req, res) => {
  try {
    const data = await service.createHorario(req.body);
    res.status(201).json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// ✏️ PUT /horario
export const updateHorario = async (req, res) => {
  try {
    const { id_empleado, id_sucursal, fecha, ...cambios } = req.body;
    const data = await service.updateHorario(
      { id_empleado, id_sucursal, fecha },
      cambios
    );
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// 🗑️ DELETE /horario
export const deleteHorario = async (req, res) => {
  try {
    const { id_empleado, id_sucursal, fecha } = req.body;
    const data = await service.deleteHorario({ id_empleado, id_sucursal, fecha });
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getHorariosSemana = async (req, res) => {
  try {
    const { fecha_inicio, fecha_fin } = req.query;
    const id_local = req.user.local; // 👈 viene del token

    const data = await service.getHorariosSemana(fecha_inicio, fecha_fin, id_local);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getHorariosEmpleadoFecha = async (req, res) => {
  try {
    const { id_empleado, fecha } = req.query;
    const data = await service.getHorariosEmpleadoFecha(
      Number(id_empleado),
      fecha
    );
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
</file>

<file path="genesis-app-web/src/pages/TurnosDia.jsx">
// src/pages/TurnosDia.jsx
import React, { useEffect, useState, useCallback } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { getHorariosPorFiltro, getReglasBySucursal } from "../utils/apis/api-app/get";
import TarjetaTurno from "../components/crear_horarios/TarjetaTurno";
import HorarioTabla from "../components/ver_horarios/HorarioTabla";
import { getHorariosSemana } from "../utils/apis/api-app/get";

const INTERVALO_MS = 30000;

function TurnosDia() {
  const [turnosPorTipo, setTurnosPorTipo] = useState({});
  const [tiposTurno, setTiposTurno] = useState([]);
  const [ultimaActualizacion, setUltimaActualizacion] = useState(null);
  const [horariosSemana, setHorariosSemana] = useState([]);
  const [reglasPorTipo, setReglasPorTipo] = useState([]);

  const { fecha, sucursal } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const dia = location.state?.dia;
  const idSucursal = location.state?.id_sucursal;

  const fechaParaApi = (fechaUrl) => {
    const [dd, mm, yyyy] = fechaUrl.split("-");
    return `${yyyy}-${mm}-${dd}`;
  };

  const cambiarDia = (direccion) => {
    const [dd, mm, yyyy] = fecha.split("-");
    const fechaActual = new Date(yyyy, mm - 1, dd);

    fechaActual.setDate(fechaActual.getDate() + direccion);

    const nuevoDD = String(fechaActual.getDate()).padStart(2, "0");
    const nuevoMM = String(fechaActual.getMonth() + 1).padStart(2, "0");
    const nuevoYYYY = fechaActual.getFullYear();

    const nuevaFechaURL = `${nuevoDD}-${nuevoMM}-${nuevoYYYY}`;

    navigate(
      `/crear+horarios/${sucursal}/turnos/${nuevaFechaURL}`,
      {
        state: {
          dia: {
            ...dia,
            fecha: `${nuevoDD}/${nuevoMM}/${nuevoYYYY}`
          },
          id_sucursal: idSucursal
        }
      }
    );
  };

  // ── Función de carga reutilizable ──
  const cargarHorarios = useCallback(async () => {
    if (!idSucursal || !fecha) return;

    try {
      const horarios = await getHorariosPorFiltro(idSucursal, fechaParaApi(fecha));

      setTiposTurno(horarios.map(g => ({
        id_tipo_turno: g.id_tipo_turno,
        tipo_turno:    g.tipo_turno
      })));

      setTurnosPorTipo(prev => {
        const agrupado = {};
        horarios.forEach(grupo => {
          const key = grupo.id_tipo_turno;
          const nuevosDatos = grupo.horarios;

          // 👈 Conserva los null (tarjetas sin guardar) del estado anterior
          const sinGuardar = (prev[key] || []).filter(t => t === null);
          agrupado[key] = [...nuevosDatos, ...sinGuardar];
        });
        return agrupado;
      });

      setUltimaActualizacion(new Date());
    } catch (err) {
      console.error("Error cargando horarios:", err);
    }
  }, [idSucursal, fecha]);

  const cargarHorarioSemana = useCallback(async () => {
    try {

      const [dd, mm, yyyy] = fecha.split("-");

      // ⚠️ IMPORTANTE:
      // crear fecha manualmente para evitar problemas UTC
      const fechaActual = new Date(
        parseInt(yyyy),
        parseInt(mm) - 1,
        parseInt(dd)
      );

      const diaSemana = fechaActual.getDay();

      // lunes = inicio semana
      const diferencia = diaSemana === 0
        ? -6
        : 1 - diaSemana;

      const lunes = new Date(fechaActual);

      lunes.setDate(fechaActual.getDate() + diferencia);

      const domingo = new Date(lunes);

      domingo.setDate(lunes.getDate() + 6);

      const format = (f) => {

        const y = f.getFullYear();

        const m = String(f.getMonth() + 1)
          .padStart(2, "0");

        const d = String(f.getDate())
          .padStart(2, "0");

        return `${y}-${m}-${d}`;
      };

      const data = await getHorariosSemana(
        format(lunes),
        format(domingo)
      );

      setHorariosSemana(data || []);

    } catch (err) {

      console.error(err);

    }

  }, [fecha]);

  // ── Carga inicial ──
  useEffect(() => {
    cargarHorarios(true);
    cargarHorarioSemana();
  }, [cargarHorarios]);

  useEffect(() => {
    if (!idSucursal) return;
    (async () => {
      const data = await getReglasBySucursal(idSucursal);
      setReglasPorTipo(data || []);
    })();
  }, [idSucursal]);

  // ── Polling cada 30 segundos ──
  useEffect(() => {
    const intervalo = setInterval(() => {
      cargarHorarios(false);
      cargarHorarioSemana();
    }, INTERVALO_MS);

    return () => clearInterval(intervalo);
  }, [cargarHorarios]);

  if (!dia) {
    return <h3 className="text-center mt-5">No hay datos del día</h3>;
  }

  const formatearFecha = (fechaStr) => {
    const [dd, mm, yyyy] = fechaStr.split("/");
    const fecha = new Date(parseInt(yyyy), parseInt(mm) - 1, parseInt(dd));
    return fecha.toLocaleDateString("es-ES", {
      weekday: "long", day: "numeric", month: "long", year: "numeric"
    });
  };

  const obtenerRangoSemana = (fechaStr) => {
    const [dd, mm, yyyy] = fechaStr.split("/");

    const fecha = new Date(
      parseInt(yyyy),
      parseInt(mm) - 1,
      parseInt(dd)
    );

    const diaSemana = fecha.getDay();

    const diferencia = diaSemana === 0
      ? -6
      : 1 - diaSemana;

    const lunes = new Date(fecha);

    lunes.setDate(fecha.getDate() + diferencia);

    const domingo = new Date(lunes);

    domingo.setDate(lunes.getDate() + 6);

    const format = (f) => {

      const d = String(f.getDate())
        .padStart(2, "0");

      const m = String(f.getMonth() + 1)
        .padStart(2, "0");

      const y = f.getFullYear();

      return `${d}/${m}/${y}`;
    };

    return {
      inicio: format(lunes),
      fin: format(domingo)
    };
  };

  const generarDiasSemana = (fechaInicioStr) => {
    const [dd, mm, yyyy] = fechaInicioStr.split("/");

    const inicio = new Date(
      parseInt(yyyy),
      parseInt(mm) - 1,
      parseInt(dd)
    );

    const dias = [
      "LUN",
      "MAR",
      "MIÉ",
      "JUE",
      "VIE",
      "SÁB",
      "DOM"
    ];

    return dias.map((nombre, i) => {

      const f = new Date(inicio);

      f.setDate(inicio.getDate() + i);

      const y = f.getFullYear();

      const mo = String(f.getMonth() + 1)
        .padStart(2, "0");

      const dy = String(f.getDate())
        .padStart(2, "0");

      return {
        fecha: `${y}-${mo}-${dy}`,
        label: `${nombre} ${dy}/${mo}`
      };
    });
  };

  const rangoSemana = obtenerRangoSemana(dia.fecha);
  const diasSemana = generarDiasSemana(rangoSemana.inicio);
  const obtenerDiaSemanaISO = (fechaUrl) => {
    const [dd, mm, yyyy] = fechaUrl.split("-");
    const f = new Date(parseInt(yyyy), parseInt(mm) - 1, parseInt(dd));
    const d = f.getDay();        // 0=Dom, 1=Lun, ..., 6=Sab
    return d === 0 ? 7 : d;      // 1=Lun, ..., 7=Dom
  };
  const diaSemanaActual = obtenerDiaSemanaISO(fecha);
  const obtenerHorasPorDefecto = (id_tipo_turno) => {
    const grupo = reglasPorTipo.find(g => g.id_tipo_turno === id_tipo_turno);
    const regla = grupo?.ReglaTurnos?.find(r => r.dia_semana === diaSemanaActual);
    if (!regla) return null;
    return {
      hora_entrada: regla.hora_entrada,
      hora_salida:  regla.hora_salida
    };
  };

  return (
    <div className="container mt-4">

      <div className="d-flex align-items-center justify-content-between mb-3">

        <button
          className="btn btn-outline-primary rounded-circle"
          onClick={() => cambiarDia(-1)}
          style={{
            width: 45,
            height: 45
          }}
        >
          <i className="bi bi-chevron-left"></i>
        </button>

        <div className="text-center">
          <h2 className="mb-1">
            {decodeURIComponent(sucursal)}
          </h2>

          <h4 className="text-muted">
            {formatearFecha(dia.fecha)}
          </h4>
        </div>

        <button
          className="btn btn-outline-primary rounded-circle"
          onClick={() => cambiarDia(1)}
          style={{
            width: 45,
            height: 45
          }}
        >
          <i className="bi bi-chevron-right"></i>
        </button>

      </div>

      {/* Última actualización */}
      <div className="text-end mb-3">
        <small className="text-muted">
          <i className="bi bi-arrow-clockwise me-1"></i>
          Actualizado: {ultimaActualizacion?.toLocaleTimeString("es-ES")}
        </small>
      </div>

      {/* ===== Badges Info Día ===== */}
      {(() => {
        const feriado = dia.esFeriado ? dia.nombreFeriado : null;
        const cumpleanios = dia.cumpleanios?.map(c => c.nombre) || [];
        return (
          <div className="text-center mb-3">
            {feriado && (
              <span className="badge bg-warning text-dark ms-2">Feriado: {feriado}</span>
            )}
            {cumpleanios.length > 0 && (
              <span className="badge bg-success ms-2">Cumpleaños: {cumpleanios.join(", ")}</span>
            )}
          </div>
        );
      })()}

      {/* ===== Cards de Turnos ===== */}
      <div className="accordion mt-4" id="accordionTurnos">
        {tiposTurno.length === 0 ? (

          <p className="text-center text-muted">
            No hay tipos de turno configurados.
          </p>

        ) : (

          tiposTurno.map((turno, index) => {

            const cantidad =
              (turnosPorTipo[turno.id_tipo_turno] || [])
                .filter(Boolean)
                .length;

            return (

              <div
                className="accordion-item border-0 shadow-sm mb-3 rounded-4 overflow-hidden"
                key={turno.id_tipo_turno}
              >

                <h2 className="accordion-header">

                  <button
                    className={`accordion-button fw-semibold ${
                      index !== 0 ? "collapsed" : ""
                    }`}
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target={`#turnoCollapse${turno.id_tipo_turno}`}
                    style={{
                      background:
                        index % 2 === 0
                          ? "linear-gradient(135deg,#0d6efd,#4b8dff)"
                          : "linear-gradient(135deg,#6c757d,#8b949e)",
                      color: "#fff",
                      boxShadow: "none"
                    }}
                  >

                    <div className="d-flex w-100 justify-content-between align-items-center pe-3">

                      <span>
                        {turno.tipo_turno}
                      </span>

                      <span
                        className="badge rounded-pill bg-light text-dark"
                      >
                        {cantidad} turno{cantidad !== 1 ? "s" : ""}
                      </span>

                    </div>

                  </button>

                </h2>

                <div
                  id={`turnoCollapse${turno.id_tipo_turno}`}
                  className={`accordion-collapse collapse ${
                    index === 0 ? "show" : ""
                  }`}
                  data-bs-parent="#accordionTurnos"
                >

                  <div className="accordion-body bg-light">

                    <div className="d-flex flex-column gap-3">

                      {(turnosPorTipo[turno.id_tipo_turno] || []).map((t, i) => (

                        <div
                          key={t ? `turno-${t.id_empleado}` : `new-${i}`}
                          className="bg-white rounded-4 p-3 shadow-sm border"
                        >

                          <TarjetaTurno
                            numero={i + 1}
                            idSucursal={idSucursal}
                            fecha={fechaParaApi(fecha)}
                            idTipoTurno={turno.id_tipo_turno}
                            turno={t}
                            prefillHoras={t ? null : obtenerHorasPorDefecto(turno.id_tipo_turno)}
                            onGuardar={(data) => {
                              setTurnosPorTipo(prev => ({
                                ...prev,
                                [turno.id_tipo_turno]:
                                  prev[turno.id_tipo_turno]
                                    .map((x, idx) =>
                                      idx === i ? data : x
                                    )
                              }));
                            }}
                            onEliminar={() => {
                              setTurnosPorTipo(prev => ({
                                ...prev,
                                [turno.id_tipo_turno]:
                                  prev[turno.id_tipo_turno]
                                    .filter((_, idx) => idx !== i)
                              }));
                            }}
                          />

                        </div>

                      ))}

                    </div>

                    <button
                      className="btn btn-primary btn-sm mt-4 rounded-pill px-3"
                      onClick={() => {
                        setTurnosPorTipo(prev => ({
                          ...prev,
                          [turno.id_tipo_turno]: [
                            ...(prev[turno.id_tipo_turno] || []),
                            null
                          ]
                        }));
                      }}
                    >
                      <i className="bi bi-plus-circle me-1"></i>
                      Agregar turno
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
      <div className="accordion mt-5 mb-5" id="accordionPreview">
        <div className="accordion-item border-0 shadow rounded-4 overflow-hidden">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed fw-semibold"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#previewHorario"
              style={{
                background: "linear-gradient(135deg,#212529,#495057)",
                color: "#fff"
              }}
            >
              <i className="bi bi-calendar-week me-2"></i>
              Vista previa semanal en vivo
            </button>
          </h2>
          <div
            id="previewHorario"
            className="accordion-collapse collapse"
          >
            <div className="accordion-body bg-light">
              {horariosSemana
                .filter(s => s.id_sucursal === idSucursal)
                .map((suc) => (

                  <HorarioTabla
                    key={suc.id_sucursal}
                    horariosSucursal={suc.horarios}
                    diasSemana={diasSemana}
                    color={suc.codigo_css}
                    sucursalNombre={suc.nombre}
                    idSucursal={suc.id_sucursal}
                    dataSucursales={horariosSemana}
                    fechaInicio={rangoSemana.inicio}
                    fechaFin={rangoSemana.fin}
                    mostrarAcciones={false}
                  />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TurnosDia;
</file>

<file path="genesis-app-web/src/utils/apis/api-app/delete.js">
// src/utils/apis/api-app/delete.js
import { URL, getAuthHeaders, handleResponse } from './helper.js';

export const deleteHistorialDisponibilidad = async (
  id_empleado,
  id_tipo_disponibilidad,
  registro
) => {
  try {
    const response = await fetch(`${URL}/historial-disponibilidad`, {
      method: "DELETE",
      headers: getAuthHeaders(),
      body: JSON.stringify({
        id_empleado,
        id_tipo_disponibilidad,
        registro,
      }),
    });

    return await handleResponse(response, "Error al eliminar disponibilidad");

  } catch (error) {
    console.error("❌ Error en deleteHistorialDisponibilidad:", error);
    throw error;
  }
};

export const deleteHorario = async (id_empleado, id_sucursal, fecha) => {
  try {
    const response = await fetch(`${URL}/horario`, {
      method: "DELETE",
      headers: getAuthHeaders(),
      body: JSON.stringify({ id_empleado, id_sucursal, fecha })
    });

    return await handleResponse(response, "Error al eliminar horario");

  } catch (error) {
    console.error("❌ Error en deleteHorario:", error);
    throw error;
  }
};

export const deleteHorasLibro = async (id_empleado, fecha) => {
  try {
    const response = await fetch(`${URL}/horas-libro`, {
      method: "DELETE",
      headers: getAuthHeaders(),
      body: JSON.stringify({ id_empleado, fecha })
    });
    return await handleResponse(response, "Error al eliminar horas libro");
  } catch (error) {
    console.error("❌ Error en deleteHorasLibro:", error);
    throw error;
  }
};

export const deleteNombreHuellero = async (id) => {
  try {
    const response = await fetch(`${URL}/nombre-huellero/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
    return await handleResponse(response, "Error al eliminar nombre huellero");
  } catch (error) {
    console.error("❌ Error en deleteNombreHuellero:", error);
    throw error;
  }
};

export const deleteSucursal = async (id) => {
  try {
    const response = await fetch(`${URL}/sucursal/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
    return await handleResponse(response, "Error al eliminar sucursal");
  } catch (error) {
    console.error("❌ Error en deleteSucursal:", error);
    throw error;
  }
};

export const deleteCuenta = async (id) => {
  try {
    const response = await fetch(`${URL}/cuenta/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
    return await handleResponse(response, "Error al eliminar cuenta");
  } catch (error) {
    console.error("❌ Error en deleteCuenta:", error);
    throw error;
  }
};

export const deleteReglaTurno = async (id_regla) => {
  try {
    const response = await fetch(`${URL}/regla-turno/${id_regla}`, {
      method: "DELETE",
      headers: getAuthHeaders()
    });
    if (response.status === 204) return null;
    return await handleResponse(response, "Error al eliminar regla de turno");
  } catch (error) {
    console.error("❌ Error en deleteReglaTurno:", error);
    throw error;
  }
};
</file>

<file path="genesis-api-app/controllers/sucursal.controller.js">
import SucursalService from "../services/sucursal.service.js";
const service = new SucursalService();

export const getSucursalesByCuenta = async (req, res) => {
  try {
    const id_cuenta = req.user.id;

    const data = await service.getSucursalesByCuenta(id_cuenta);

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getListaSucursales = async (req, res) => {
  try {
    const id_local = req.user.local;

    const data = await service.getListaSucursales(id_local);

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getSucursalesByLocal = async (req, res) => {
  try {
    const id_local = req.user.local; // 👈 viene del JWT
    const data = await service.getSucursalesByLocal(id_local);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateSucursal = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, id_color, direccion } = req.body;

    const data = await service.updateSucursal(id, { nombre, id_color, direccion });
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const createSucursal = async (req, res) => {
  try {
    const id_local  = req.user.local;
    const id_cuenta = req.user.id;     // 👈 admin que crea la sucursal
    const { nombre, id_color, direccion } = req.body;

    const data = await service.createSucursal({
      nombre,
      id_color,
      direccion,
      id_local,
      id_cuenta,
    });
    res.status(201).json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
export const deleteSucursal = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await service.deleteSucursal(id);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
</file>

<file path="genesis-api-app/routes/sucursal.routes.js">
import express from "express";
import {
  getSucursalesByCuenta,
  getListaSucursales,
  getSucursalesByLocal,
  updateSucursal,
  createSucursal,
  deleteSucursal
} from "../controllers/sucursal.controller.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

router.get("/", authorizeRoles(1, 2), getSucursalesByCuenta);
router.get("/lista/", authorizeRoles(1, 2), getListaSucursales);
router.get("/por-local", authorizeRoles(1, 2), getSucursalesByLocal);
router.put("/:id", authorizeRoles(1), updateSucursal);
router.post("/", authorizeRoles(1), createSucursal);
router.delete("/:id", authorizeRoles(1), deleteSucursal);

export default router;
</file>

<file path="genesis-api-app/services/horario.service.js">
import { Op } from "sequelize";
import Horario from "../models/Horario.js";
import Color from "../models/Color.js";
import Funcion from "../models/Funcion.js";
import Empleado from "../models/Empleado.js";
import Sucursal from "../models/Sucursal.js";
import TipoTurno from "../models/TipoTurno.js";

const calcularTotalHora = (hora_entrada, hora_salida) => {
  const [hE, mE] = hora_entrada.split(":").map(Number);
  const [hS, mS] = hora_salida.split(":").map(Number);

  let totalMin = (hS * 60 + mS) - (hE * 60 + mE);

  // 👈 Turno nocturno: salida al día siguiente
  if (totalMin <= 0) totalMin += 1440; // +24 horas

  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:00`;
};

export default class HorarioService {
  constructor() {}

  async getHorariosPorFiltro({ id_sucursal, fecha, id_local }) {
    if (!id_sucursal || !fecha || !id_local) {
      throw new Error("id_sucursal, fecha e id_local son requeridos");
    }

    // ── 1. Todos los tipos de turno del local ──
    const tipos = await TipoTurno.findAll({
      where: { id_local },
      attributes: ["id_tipo_turno", "tipo_turno"],
      order: [["id_tipo_turno", "ASC"]]
    });

    // ── 2. Horarios del día ──
    const horarios = await Horario.findAll({
      attributes: [
        "id_empleado", "id_funcion", "n_personal",
        "hora_entrada", "hora_salida", "total_hora", "id_tipo_turno"
      ],
      where: { id_sucursal, fecha },
      order: [["id_tipo_turno", "ASC"], ["n_personal", "ASC"]]
    });

    // ── 3. Inicializar mapa con TODOS los tipos ──
    const agrupado = {};
    tipos.forEach(t => {
      const plain = t.get({ plain: true });
      agrupado[plain.id_tipo_turno] = {
        id_tipo_turno: plain.id_tipo_turno,
        tipo_turno:    plain.tipo_turno,
        horarios:      []
      };
    });

    // ── 4. Rellenar con horarios ──
    horarios.forEach(h => {
      const plain = h.get({ plain: true });
      const key = plain.id_tipo_turno;

      if (!agrupado[key]) return;

      agrupado[key].horarios.push({
        id_empleado:  plain.id_empleado,
        id_funcion:   plain.id_funcion,
        n_personal:   plain.n_personal,
        hora_entrada: plain.hora_entrada,
        hora_salida:  plain.hora_salida,
        total_hora:   plain.total_hora
      });
    });

    return Object.values(agrupado);
  }

  async createHorario({ id_empleado, id_sucursal, fecha, n_personal, hora_entrada, hora_salida, id_tipo_turno, id_funcion }) {
    if (!id_empleado || !id_sucursal || !fecha || !n_personal || !hora_entrada || !hora_salida || !id_tipo_turno || !id_funcion) {
      throw new Error("Todos los campos son requeridos");
    }

    const total_hora = calcularTotalHora(hora_entrada, hora_salida);

    return await Horario.create({
      id_empleado,
      id_sucursal,
      fecha,
      n_personal,
      hora_entrada,
      hora_salida,
      total_hora,
      id_tipo_turno,
      id_funcion
    });
  }

  async updateHorario({ id_empleado, id_sucursal, fecha }, { hora_entrada, hora_salida, id_funcion, id_empleado: nuevo_id_empleado }) {

    const horario = await Horario.findOne({
      where: { id_empleado, id_sucursal, fecha }
    });

    if (!horario) throw new Error("Horario no encontrado");

    const nuevaEntrada = hora_entrada ?? horario.hora_entrada;
    const nuevaSalida  = hora_salida  ?? horario.hora_salida;
    const total_hora   = calcularTotalHora(nuevaEntrada, nuevaSalida);

    return await horario.update({
      ...(nuevo_id_empleado && { id_empleado: nuevo_id_empleado }),
      ...(id_funcion         && { id_funcion }),
      hora_entrada: nuevaEntrada,
      hora_salida:  nuevaSalida,
      total_hora
    });
  }

  async deleteHorario({ id_empleado, id_sucursal, fecha }) {
    const horario = await Horario.findOne({
      where: { id_empleado, id_sucursal, fecha }
    });

    if (!horario) throw new Error("Horario no encontrado");

    await horario.destroy();
    return { message: "Horario eliminado correctamente" };
  }

  async getHorariosSemana(fecha_inicio, fecha_fin, id_local) {
    if (!fecha_inicio || !fecha_fin || !id_local) {
      throw new Error("fecha_inicio, fecha_fin e id_local son requeridas");
    }

    // ── 1. Obtener TODAS las sucursales del local ──
    const sucursales = await Sucursal.findAll({
      where: { id_local },
      attributes: ["id_sucursal", "nombre"],
      include: [{ model: Color, attributes: ["codigo_css"] }],
      order: [["nombre", "ASC"]]
    });

    // ── 2. Obtener horarios del rango ──
    const horarios = await Horario.findAll({
      where: {
        fecha: { [Op.between]: [fecha_inicio, fecha_fin] }
      },
      include: [
        {
          model: Empleado,
          attributes: ["id_empleado", "nombre", "ap_paterno", "apodo", "id_sucursal"],
          include: [
            {
              model: Sucursal,
              as: "Sucursal",           // 👈 sucursal del empleado
              attributes: ["id_sucursal", "nombre"]
            }
          ]
        },
        {
          model: Sucursal,              // sucursal del horario (donde trabaja ese día)
          attributes: ["id_sucursal"],
          where: { id_local },
        },
        {
          model: Funcion,
          attributes: ["id_funcion", "nombre"],
          include: [{ model: Color, attributes: ["codigo_css"] }]
        }
      ],
      order: [
        ["id_sucursal", "ASC"],
        ["fecha", "ASC"],
        ["n_personal", "ASC"]
      ]
    });

    // ── 3. Inicializar mapa con TODAS las sucursales ──
    const mapaS = {};
    sucursales.forEach(suc => {
      const plain = suc.get({ plain: true });
      mapaS[plain.id_sucursal] = {
        id_sucursal: plain.id_sucursal,
        nombre:      plain.nombre,
        codigo_css:  plain.Color?.codigo_css ?? null,
        horarios:    {}
      };
    });

    // ── 4. Rellenar con horarios ──
    horarios.forEach(h => {
      const plain = h.get({ plain: true });
      const idS   = plain.id_sucursal;
      const fecha = plain.fecha;

      if (!mapaS[idS]) return; // por seguridad

      if (!mapaS[idS].horarios[fecha]) {
        mapaS[idS].horarios[fecha] = [];
      }

      mapaS[idS].horarios[fecha].push({
        id_empleado:       plain.Empleado.id_empleado,
        nombre:            `${plain.Empleado.nombre} ${plain.Empleado.ap_paterno.charAt(0)}.`,
        apodo:             plain.Empleado.apodo ?? null,
        id_sucursal_base:  plain.Empleado.Sucursal?.id_sucursal ?? null,  // 👈 sucursal del empleado
        nombre_sucursal_base: plain.Empleado.Sucursal?.nombre ?? null,    // 👈
        hora_entrada:      plain.hora_entrada,
        hora_salida:       plain.hora_salida,
        total_hora:        plain.total_hora,
        Funcion: {
          id_funcion:     plain.Funcion.id_funcion,
          nombre_funcion: plain.Funcion.nombre,
          codigo_css:     plain.Funcion.Color?.codigo_css ?? null
        }
      });
    });

    // ── 5. Convertir a array ──
    return Object.values(mapaS).map(suc => ({
      id_sucursal: suc.id_sucursal,
      nombre:      suc.nombre,
      codigo_css:  suc.codigo_css,
      horarios: Object.entries(suc.horarios).map(([dia, empleados]) => ({
        dia,
        empleados
      }))
    }));
  }

  async getHorariosEmpleadoFecha(id_empleado, fecha) {
    if (!id_empleado || !fecha) {
      throw new Error("id_empleado y fecha son requeridos");
    }

    const where = { id_empleado, fecha };

    const horarios = await Horario.findAll({
      attributes: ["hora_entrada", "hora_salida", "id_sucursal"],
      where,
      include: [
        {
          model: Sucursal,
          attributes: ["nombre"]
        }
      ]
    });

    return horarios.map(h => {
      const plain = h.get({ plain: true });
      return {
        id_sucursal:     plain.id_sucursal,
        nombre_sucursal: plain.Sucursal?.nombre ?? null,
        hora_entrada:    plain.hora_entrada,
        hora_salida:     plain.hora_salida
      };
    });
  }
}
</file>

<file path="genesis-app-web/src/components/empleados/AccordionEmpleado.jsx">
// src/components/empleados/AcordionEmpleado.jsx
import React, { useState } from "react";
import DatosEmpleado from "./DatosEmpleado";

const AccordionEmpleado = ({ detalle, sucursal, sucursalId, idx, sucursales, funciones, tiposDisponibilidad, jornadas }) => {
  const [openKey, setOpenKey] = useState(0);
  const empleado = detalle;

  return (
    <div className="accordion-item">
      <h2 className="accordion-header" id={`heading-${sucursalId}-${idx}`}>
        <button
          className="accordion-button collapsed"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target={`#collapse-${sucursalId}-${idx}`}
          aria-expanded="false"
          onClick={() => setOpenKey((k) => k + 1)}
        >
          <strong>
            ID: {empleado.id_empleado}° | {empleado.nombre} {empleado.ap_paterno}
            {empleado.ap_materno ? ` ${empleado.ap_materno.charAt(0)}.` : ""}
          </strong>
        </button>
      </h2>

      <div
        id={`collapse-${sucursalId}-${idx}`}
        className="accordion-collapse collapse"
        data-bs-parent={`#accordion-${sucursalId}`}
      >
        <div className="accordion-body">
          <DatosEmpleado
            key={`${empleado.id_empleado}-${openKey}`}
            empleado={empleado}
            sucursal={sucursal}
            sucursales={sucursales}
            funciones={funciones}
            tiposDisponibilidad={tiposDisponibilidad}
            jornadas={jornadas}   // 👈
          />
        </div>
      </div>
    </div>
  );
};

export default AccordionEmpleado;
</file>

<file path="genesis-app-web/src/components/empleados/DatosCard.jsx">
// src/components/empleados/DatosCard.jsx
import React, { useState, useEffect } from "react";
import Alerts from "../Alerts.jsx"; // Ajusta la ruta según tu proyecto
import { date_fromDisplayToInput, date_fromInputToDisplay } from "../../utils/normalizers/fecha.js";
import { unformatTelefonoChile } from "../../utils/normalizers/fono.js";
import { unformatRut } from "../../utils/normalizers/rut.js";
import { validarDatosEmpleado } from "../../utils/validators/empleado.js";
import { putDatosCard } from "../../utils/apis/api-app/put.js";

const DatosCard = ({ empleado, modoFormulario = false, onChange }) => {
  const [editando, setEditando] = useState(modoFormulario);
  const [alerta, setAlerta] = useState(null);

  const [formData, setFormData] = useState({
    nombre: empleado.nombre || "",
    ap_paterno: empleado.ap_paterno || "",
    ap_materno: empleado.ap_materno || "",
    apodo: empleado.apodo || "",
    nacimiento: empleado.nacimiento || "", 
    fono: empleado.fono || "",
    mail: empleado.mail || "",
    rut: empleado.rut || "",
  });

  useEffect(() => {
    setFormData({
      nombre: empleado.nombre || "",
      ap_paterno: empleado.ap_paterno || "",
      ap_materno: empleado.ap_materno || "",
      apodo: empleado.apodo || "",
      nacimiento: empleado.nacimiento || "",
      fono: empleado.fono || "",
      mail: empleado.mail || "",
      rut: empleado.rut || "",
    });
  }, [empleado]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    let val = value;

    if (name === "nacimiento") {
      val = date_fromInputToDisplay(value);
    }

    setFormData((prev) => ({ ...prev, [name]: val }));

    // 🔥 AVISA AL PADRE
    if (modoFormulario && onChange) {
      onChange(name, val);
    }
  };

  const handleCancelar = () => {
    setFormData({
      nombre: empleado.nombre || "",
      ap_paterno: empleado.ap_paterno || "",
      ap_materno: empleado.ap_materno || "",
      apodo: empleado.apodo || "",
      nacimiento: empleado.nacimiento || "",
      fono: empleado.fono || "",
      mail: empleado.mail || "",
      rut: empleado.rut || "",
    });
    setEditando(false);
    setAlerta(null);
  };

  const handleGuardar = async () => {
    if (modoFormulario) return;
  
    // 🟢 Variable para validación
    let dataParaValidar = { ...formData };

    // 🟢 PRIMERO: Normalizar (mantiene strings vacíos)
    if (dataParaValidar.fono) {
      dataParaValidar.fono = unformatTelefonoChile(dataParaValidar.fono);
    }
    if (dataParaValidar.nacimiento) {
      dataParaValidar.nacimiento = date_fromDisplayToInput(dataParaValidar.nacimiento);
    }

    // 🟢 SEGUNDO: Validar (strings vacíos aún presentes)
    const errores = validarDatosEmpleado(dataParaValidar);
    if (Object.keys(errores).length > 0) {
      setAlerta({ tipo: "danger", mensaje: Object.values(errores).join("\n") });
      return;
    }

    try {
      // 🟢 TERCERO: Convertir a null para API
      let dataParaEnviar = { ...dataParaValidar };
      Object.keys(dataParaEnviar).forEach((key) => {
        if (dataParaEnviar[key] === "") {
          dataParaEnviar[key] = null;
        }
      });
      await putDatosCard(empleado.id_empleado, dataParaEnviar);

      setAlerta({
        tipo: "success",
        mensaje: "Datos guardados correctamente",
      });

      setEditando(false);
    } catch (err) {
      setAlerta({
        tipo: "danger",
        mensaje: "Error al guardar los datos: " + err.message,
      });
    }
  };

  return (
    <div className="card shadow-sm mb-4">
      {alerta && (
        <Alerts
          tipo={alerta.tipo}
          mensaje={alerta.mensaje}
          onClose={() => setAlerta(null)}
        />
      )}
      <div className="card-header d-flex justify-content-between align-items-center">
        <span className="fw-bold">
          <i className="bi bi-person-vcard me-2"></i> Datos del Empleado
        </span>

        {!modoFormulario && (
          !editando ? (
            <button
              className="btn btn-outline-warning btn-sm"
              onClick={() => setEditando(true)}
            >
              <i className="bi bi-pencil me-1"></i> Editar
            </button>
          ) : (
            <div>
              <button
                className="btn btn-outline-secondary btn-sm me-2"
                onClick={handleCancelar}
              >
                <i className="bi bi-x-circle me-1"></i> Cancelar
              </button>
              <button
                className="btn btn-outline-success btn-sm"
                onClick={handleGuardar}
              >
                <i className="bi bi-save me-1"></i> Guardar
              </button>
            </div>
          )
        )}
      </div>

      <div className="card-body">
        <div className="row mt-2">
          <div className="col-md-6 mb-2">
            <strong>Nombre:</strong>
            {editando ? (
              <>
                <span className="text-danger">*</span>
                <input className="form-control form-control-sm mt-1" name="nombre" value={formData.nombre} onChange={handleChange} />
              </>
            ) : (
              <span> {formData.nombre || "—"} </span>
            )}
          </div>

          <div className="col-md-6 mb-2">
            <strong>Apellido Paterno:</strong>
            {editando ? (
              <>
                <span className="text-danger">*</span>
                <input className="form-control form-control-sm mt-1" name="ap_paterno" value={formData.ap_paterno} onChange={handleChange} />
              </>
            ) : (
              <span> {formData.ap_paterno || "—"} </span>
            )}
          </div>
        </div>

        <div className="row mt-2">
          <div className="col-md-6 mb-2">
            <strong>Apellido Materno:</strong>
            {editando ? (
              <input className="form-control form-control-sm mt-1" name="ap_materno" value={formData.ap_materno} onChange={handleChange} />
            ) : (
              <span> {formData.ap_materno || "—"} </span>
            )}
          </div>

          <div className="col-md-6 mb-2">
            <strong>Apodo:</strong>
            {editando ? (
              <input className="form-control form-control-sm mt-1" name="apodo" value={formData.apodo} onChange={handleChange} />
            ) : (
              <span> {formData.apodo || "—"} </span>
            )}
          </div>

          
        </div>

        <div className="row mt-2">
          <div className="col-md-6 mb-2">
            <strong>RUT:</strong>
            {editando ? (
              <input className="form-control form-control-sm mt-1" name="rut" value={unformatRut(formData.rut)} onChange={handleChange} />
            ) : (
              <span>{formData.rut || "—"}</span>
            )}
          </div>

          <div className="col-md-6 mb-2">
            <strong>Nacimiento:</strong>
            {editando ? (
              <input type="date" className="form-control form-control-sm mt-1" name="nacimiento" value={date_fromDisplayToInput(formData.nacimiento)} onChange={handleChange} />
            ) : (
              <span> {formData.nacimiento || "—"} </span>
            )}
          </div>
        </div>

        {/* Teléfono y Mail */}
        <div className="row mt-2">
          {/* Teléfono */}
          <div className="col-md-6 mb-2">
            <strong>Teléfono:</strong>
            {editando ? (
              <input
                className="form-control form-control-sm mt-1"
                name="fono"
                value={unformatTelefonoChile(formData.fono)}
                onChange={handleChange}
              />
            ) : (
              <span>
                {formData.fono ? (
                  <a
                    href={`tel:${formData.fono}`}
                    className="icon-link icon-link-hover text-decoration-none"
                  >
                    {formData.fono}
                    <i className="bi bi-telephone-fill ms-1 align-text-top mt-n1"></i>
                  </a>
                ) : (
                  "—"
                )}
              </span>
            )}
          </div>

          {/* Mail */}
          <div className="col-md-6 mb-2">
            <strong>Mail:</strong>
            {editando ? (
              <input
                className="form-control form-control-sm mt-1"
                name="mail"
                value={formData.mail}
                onChange={handleChange}
              />
            ) : (
              <span>
                {formData.mail ? (
                  <a
                    href={`mailto:${formData.mail}`}
                    className="icon-link icon-link-hover text-decoration-none"
                  >
                    {formData.mail}
                    <i className="bi bi-envelope-fill ms-1 align-text-top mt-n1"></i>
                  </a>
                ) : (
                  "—"
                )}
              </span>
            )}
          </div>
        </div>

        

      </div>
    </div>
  );
};

export default DatosCard;
</file>

<file path="genesis-app-web/src/components/Navbar.jsx">
import React from "react";
import { useNavigate } from "react-router-dom";
import navbarData from "../assets/navbar.json";
import { getTokenPayload } from "../utils/auth/getTokenPayload";

const Navbar = ({ menu = navbarData }) => {

  const navigate = useNavigate();

  // 🔐 Rol y local: SIEMPRE desde el JWT (firmado, no manipulable)
  const payload = getTokenPayload();
  const rol = payload?.rol;

  // 👇 Obtener usuario guardado en login (solo datos cosméticos)
  let usuario = null;

  try {
    const storedUser = localStorage.getItem("usuario");
    usuario = storedUser && storedUser !== "undefined"
      ? JSON.parse(storedUser)
      : null;
  } catch (error) {
    usuario = null;
  }

  // 🔥 Filtrar menú según rol del JWT
  let filteredMenu = menu;

  if (rol !== 1) {
    filteredMenu = menu.filter(item => item.label !== "Administración");
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg fixed-top bg-light shadow-sm">
      <div className="container-fluid">

        {/* BRAND */}
        <a className="navbar-brand fw-bold" href="/">
          {usuario && usuario.local_nombre
            ? `Genesis: ${usuario.local_nombre}`
            : "Genesis"}
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavDropdown"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navbarNavDropdown">

          {/* MENU IZQUIERDA */}
          <ul className="navbar-nav me-auto">
            {filteredMenu.map((item, idx) =>
              item.dropdown ? (
                <li className="nav-item dropdown" key={idx}>
                  <a
                    className="nav-link dropdown-toggle"
                    href="#"
                    role="button"
                    data-bs-toggle="dropdown"
                  >
                    {item.label}
                  </a>
                  <ul className="dropdown-menu">
                    {item.items.map((subItem, subIdx) => (
                      <li key={subIdx}>
                        <a className="dropdown-item" href={subItem.href}>
                          {subItem.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li className="nav-item" key={idx}>
                  <a
                    className={`nav-link${item.active ? " active" : ""}`}
                    href={item.href}
                  >
                    {item.label}
                  </a>
                </li>
              )
            )}
          </ul>

          {/* 👤 CUENTA DERECHA */}
          {usuario && (
            <ul className="navbar-nav ms-auto d-flex flex-row align-items-center gap-2">

              {/* 👤 Perfil */}
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle d-flex align-items-center"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  title={`${usuario.nombre} ${usuario.apellido}`}
                >
                  <i className="bi bi-person-circle fs-4"></i>
                </a>

                <ul className="dropdown-menu dropdown-menu-end">
                  <li className="dropdown-item-text">
                    <div className="fw-bold">{usuario.nombre} {usuario.apellido}</div>
                    <small className="text-muted text-capitalize">{usuario.rol_nombre}</small>
                  </li>
                  <li><hr className="dropdown-divider" /></li>

                  {/* 👇 NUEVO: Cobros (solo admin) */}
                  {rol === 1 && (
                    <li>
                      <a className="dropdown-item" href="/cobros">
                        <i className="bi bi-receipt me-2"></i>Cobros
                      </a>
                    </li>
                  )}

                  <li>
                    <a className="dropdown-item" href="/mi-cuenta">
                      <i className="bi bi-gear me-2"></i>Mi cuenta
                    </a>
                  </li>
                  <li>
                    <button className="dropdown-item text-danger" onClick={handleLogout}>
                      <i className="bi bi-box-arrow-right me-2"></i>Cerrar sesión
                    </button>
                  </li>
                </ul>
              </li>

            </ul>
          )}

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
</file>

<file path="genesis-api-app/services/cuenta.service.js">
// services/cuenta.service.js
import Cuenta from "../models/Cuenta.js";
import TipoCuenta from "../models/TipoCuenta.js";
import DetalleCuentaSucursal from "../models/DetalleCuentaSucursal.js";
import DetalleCuenta from "../models/DetalleCuenta.js";
import AuditoriaCuenta from "../models/AuditoriaCuenta.js";
import Sucursal from "../models/Sucursal.js";
import Color from "../models/Color.js";
import Local from "../models/Local.js";

import { sequelize } from "../config/database.js";
import { normalizarCodigo } from "../middleware/security.js";
import CodigoCuentaService from "./codigo_cuenta.service.js";

const codigoService = new CodigoCuentaService();
const ID_TIPO_SUPERVISOR = 2;

// Catálogo EstadoCuenta. Modelo "flags por estado":
// una fila por (id_cuenta, id_estado). activada = existe ACTIVO,
// bloqueada = existe BLOQUEADO, eliminada = existe ELIMINADO.
const ESTADO = {
  ACTIVO: 1,
  INACTIVO: 2,
  BLOQUEADO: 3,
  ELIMINADO: 4,
};

// --- Helpers de estado (requieren include { model: DetalleCuenta }) ---
function estadosDe(cuenta) {
  return cuenta?.DetalleCuentas ?? [];
}
function tieneEstado(cuenta, idEstado) {
  return estadosDe(cuenta).some((d) => d.id_estado === idEstado);
}
function fechaEstado(cuenta, idEstado) {
  const fila = estadosDe(cuenta).find((d) => d.id_estado === idEstado);
  return fila ? fila.registro : null;
}

export default class CuentaService {

  // ============================================================
  //  Auditoría — acciones DE USUARIO -> AuditoriaCuenta
  //  Convención: id_cuenta = cuenta AFECTADA.
  //  El actor (quién lo hizo) va en datos_nuevos.por.
  //  (Las acciones del sistema van en AuditoriaLocal, en sus eventos.)
  // ============================================================
  async registrarAuditoria(
    {
      accion,
      id_cuenta,
      registro_id = null,
      tabla = "Cuenta",
      datos_anteriores = null,
      datos_nuevos = null,
    },
    { transaction = null } = {}
  ) {
    await AuditoriaCuenta.create(
      {
        tabla,
        accion,
        registro_id: String(registro_id ?? id_cuenta),
        id_cuenta,
        datos_anteriores,
        datos_nuevos,
      },
      { transaction }
    );
  }

  // ============================================================
  //  LOGIN passwordless - FASE 1: solicitar código
  // ============================================================
  async solicitarCodigo(mail) {
    if (!mail) throw new Error("El correo es requerido");

    const cuenta = await Cuenta.findOne({
      where: { mail },
      include: [
        { model: Local, attributes: ["nombre_local", "suspendido"] },
        { model: DetalleCuenta, attributes: ["id_estado", "registro"] },
      ],
    });

    // Anti-enumeración: si no existe o está eliminada -> mensaje genérico
    if (!cuenta || tieneEstado(cuenta, ESTADO.ELIMINADO)) {
      return { message: "Si el correo existe, recibirás un código de acceso." };
    }

    if (tieneEstado(cuenta, ESTADO.BLOQUEADO)) {
      await this.registrarAuditoria({
        accion: "LOGIN_FAIL",
        id_cuenta: cuenta.id_cuenta,
        datos_nuevos: { motivo: "cuenta_bloqueada" },
      });
      throw new Error("La cuenta se encuentra bloqueada.");
    }

    if (cuenta.Local?.suspendido) {
      await this.registrarAuditoria({
        accion: "LOGIN_FAIL",
        id_cuenta: cuenta.id_cuenta,
        datos_nuevos: { motivo: "local_suspendido" },
      });
      throw new Error("Tu local se encuentra suspendido por pagos pendientes. Contacta al área comercial.");
    }

    // Genera código y lo envía. Si falla el envío, no dejes el código en BD.
    const t = await sequelize.transaction();
    let visual, expira_en;
    try {
      const r = await codigoService.generarCodigo(cuenta.id_cuenta, { transaction: t });
      visual = r.visual;
      expira_en = r.expira_en;
      await t.commit();
    } catch (err) {
      await t.rollback();
      throw err;
    }

    try {
      await codigoService.enviarCodigoLogin({
        mail: cuenta.mail,
        nombre: cuenta.nombre,
        codigoVisual: visual,
      });
    } catch (mailErr) {
      console.error("Error enviando código:", mailErr.message);
      throw new Error("No se pudo enviar el correo. Intenta más tarde.");
    }

    await this.registrarAuditoria({
      accion: "LOGIN_REQUEST",
      id_cuenta: cuenta.id_cuenta,
      datos_nuevos: { expira_en },
    });

    return { message: "Si el correo existe, recibirás un código de acceso." };
  }

  // ============================================================
  //  LOGIN passwordless - FASE 2: verificar código
  // ============================================================
  async verificarCodigo(mail, codigoInput) {
    if (!mail || !codigoInput) {
      throw new Error("Correo y código son requeridos");
    }
    const codigo = normalizarCodigo(codigoInput);
    if (codigo.length !== 6) {
      throw new Error("El código debe tener 6 caracteres.");
    }

    const cuenta = await Cuenta.findOne({
      where: { mail },
      include: [
        { model: TipoCuenta, as: "rol", attributes: ["tipo_cuenta"] },
        { model: Local, attributes: ["nombre_local", "suspendido"] },
        { model: DetalleCuenta, attributes: ["id_estado", "registro"] },
      ],
    });

    if (!cuenta || tieneEstado(cuenta, ESTADO.ELIMINADO)) {
      throw new Error("Código o correo inválidos.");
    }
    if (tieneEstado(cuenta, ESTADO.BLOQUEADO)) {
      await this.registrarAuditoria({
        accion: "LOGIN_FAIL",
        id_cuenta: cuenta.id_cuenta,
        datos_nuevos: { motivo: "cuenta_bloqueada" },
      });
      throw new Error("La cuenta se encuentra bloqueada.");
    }
    if (cuenta.Local?.suspendido) {
      await this.registrarAuditoria({
        accion: "LOGIN_FAIL",
        id_cuenta: cuenta.id_cuenta,
        datos_nuevos: { motivo: "local_suspendido" },
      });
      throw new Error("Tu local se encuentra suspendido por pagos pendientes. Contacta al área comercial.");
    }

    const resultado = await codigoService.validarCodigo(cuenta.id_cuenta, codigo);

    if (!resultado.ok) {
      await this.registrarAuditoria({
        accion: "LOGIN_FAIL",
        id_cuenta: cuenta.id_cuenta,
        datos_nuevos: { motivo: resultado.motivo },
      });
      throw new Error(resultado.motivo);
    }

    // código válido. Activación en primer login: INACTIVO -> ACTIVO
    let activadaAhora = false;
    if (!tieneEstado(cuenta, ESTADO.ACTIVO)) {
      const t = await sequelize.transaction();
      try {
        await DetalleCuenta.destroy({
          where: { id_cuenta: cuenta.id_cuenta, id_estado: ESTADO.INACTIVO },
          transaction: t,
        });
        await DetalleCuenta.create(
          { id_cuenta: cuenta.id_cuenta, id_estado: ESTADO.ACTIVO, registro: new Date() },
          { transaction: t }
        );
        await t.commit();
        activadaAhora = true;
      } catch (err) {
        await t.rollback();
        throw err;
      }
    }

    // La activación queda cubierta por el LOGIN_OK (no se audita aparte)
    await this.registrarAuditoria({
      accion: "LOGIN_OK",
      id_cuenta: cuenta.id_cuenta,
      datos_nuevos: activadaAhora ? { activada: true } : null,
    });

    return cuenta;
  }

  // ============================================================
  //  Listado de cuentas del local
  //  activada / bloqueada / fecha_bloqueo se DERIVAN de DetalleCuenta.
  //  Las cuentas con soft-delete (ELIMINADO) se excluyen.
  // ============================================================
  async getCuentasByLocal(id_local, id_cuenta_propia) {
    if (!id_local) throw new Error("id_local es requerido");

    const [cuentas, sucursalesLocal, tiposCuenta] = await Promise.all([
      Cuenta.findAll({
        where: { id_local },
        attributes: ["id_cuenta", "nombre", "apellido", "mail"],
        include: [
          { model: TipoCuenta, as: "rol", attributes: ["tipo_cuenta"] },
          // separate:true -> cada hasMany en su propia query, sin producto cartesiano
          { model: DetalleCuenta, attributes: ["id_cuenta", "id_estado", "registro"], separate: true },
          {
            model: DetalleCuentaSucursal,
            attributes: ["id_cuenta", "id_sucursal", "registro"],
            separate: true,
            include: [
              {
                model: Sucursal,
                attributes: ["nombre"],
                include: [{ model: Color, attributes: ["codigo_css"] }],
              },
            ],
          },
        ],
        order: [["apellido", "ASC"], ["nombre", "ASC"]],
      }),
      Sucursal.findAll({
        where: { id_local },
        attributes: ["id_sucursal", "nombre"],
        include: [{ model: Color, attributes: ["codigo_css"] }],
        order: [["nombre", "ASC"]],
      }),
      TipoCuenta.findAll({
        attributes: ["id_tipo_cuenta", "tipo_cuenta", "precio"],
        order: [["id_tipo_cuenta", "ASC"]],
      }),
    ]);

    // Excluir soft-deleted
    const visibles = cuentas.filter((c) => !tieneEstado(c, ESTADO.ELIMINADO));

    const mapear = (c) => {
      const activada = tieneEstado(c, ESTADO.ACTIVO);
      const bloqueada = tieneEstado(c, ESTADO.BLOQUEADO);
      const fecha_bloqueo = fechaEstado(c, ESTADO.BLOQUEADO);
      const plain = c.get({ plain: true });
      return {
        id_cuenta: plain.id_cuenta,
        nombre: plain.nombre,
        apellido: plain.apellido,
        mail: plain.mail,
        tipo_cuenta: plain.rol?.tipo_cuenta ?? null,
        activada,
        bloqueada,
        fecha_bloqueo: fecha_bloqueo ?? null,
        sucursales: (plain.DetalleCuentaSucursals ?? []).map((d) => ({
          id_sucursal: d.id_sucursal,
          nombre: d.Sucursal?.nombre ?? null,
          codigo_css: d.Sucursal?.Color?.codigo_css ?? null,
          registro: d.registro,
        })),
      };
    };

    const mi_cuenta = visibles.find((c) => c.id_cuenta === id_cuenta_propia);
    const otras = visibles.filter((c) => c.id_cuenta !== id_cuenta_propia);

    return {
      mi_cuenta: mi_cuenta ? mapear(mi_cuenta) : null,
      cuentas: otras.map(mapear),
      sucursales_local: sucursalesLocal.map((s) => {
        const p = s.get({ plain: true });
        return {
          id_sucursal: p.id_sucursal,
          nombre: p.nombre,
          codigo_css: p.Color?.codigo_css ?? null,
        };
      }),
      tipos_cuenta: tiposCuenta.map((t) => ({
        id_tipo_cuenta: t.id_tipo_cuenta,
        tipo_cuenta: t.tipo_cuenta,
        precio: parseFloat(t.precio),
      })),
    };
  }

  // ============================================================
  //  Crear cuenta por admin (estado inicial INACTIVO)
  // ============================================================
  async crearCuentaPorAdmin({
    nombre, apellido, mail, id_tipo_cuenta, sucursales = [], id_local, id_actor,
  }) {
    if (!nombre || !apellido || !mail || !id_tipo_cuenta || !id_local) {
      throw new Error("Nombre, apellido, mail, tipo de cuenta y local son obligatorios");
    }

    const existe = await Cuenta.findOne({ where: { mail } });
    if (existe) throw new Error("Ya existe una cuenta con ese correo");

    const tipoCuenta = await TipoCuenta.findByPk(id_tipo_cuenta);
    if (!tipoCuenta) throw new Error("Tipo de cuenta no válido");

    if (sucursales.length > 0) {
      const sucursalesDB = await Sucursal.findAll({
        where: { id_sucursal: sucursales, id_local },
      });
      if (sucursalesDB.length !== sucursales.length) {
        throw new Error("Una o más sucursales no pertenecen al local");
      }
    }

    const t = await sequelize.transaction();
    try {
      const ahora = new Date();
      const nuevaCuenta = await Cuenta.create(
        { nombre, apellido, mail, id_local, id_tipo_cuenta },
        { transaction: t }
      );

      // Estado inicial: INACTIVO (se activa en el primer login exitoso)
      await DetalleCuenta.create(
        { id_cuenta: nuevaCuenta.id_cuenta, id_estado: ESTADO.INACTIVO, registro: ahora },
        { transaction: t }
      );

      if (sucursales.length > 0) {
        const detalles = sucursales.map((id_sucursal) => ({
          id_cuenta: nuevaCuenta.id_cuenta,
          id_sucursal,
          registro: ahora,
        }));
        await DetalleCuentaSucursal.bulkCreate(detalles, { transaction: t });
      }

      await this.registrarAuditoria(
        {
          accion: "INSERT",
          id_cuenta: nuevaCuenta.id_cuenta,
          datos_nuevos: {
            por: id_actor,
            nombre, apellido, mail, id_tipo_cuenta,
            estado: "INACTIVO",
            sucursales,
          },
        },
        { transaction: t }
      );

      await t.commit();

      try {
        await codigoService.enviarBienvenida({ mail, nombre });
      } catch (mailErr) {
        console.error("Cuenta creada pero falló envío de bienvenida:", mailErr.message);
        // no rompemos: la cuenta existe, el correo de bienvenida es informativo
      }

      return { message: "Cuenta creada correctamente" };

    } catch (error) {
      await t.rollback();
      throw error;
    }
  }

  // ============================================================
  //  Actualizar sucursal de un supervisor
  // ============================================================
  async updateSucursalCuenta(id_cuenta, { id_sucursal }, id_local, id_actor) {
    if (!id_sucursal) throw new Error("Debe especificar una sucursal");
    if (!id_local) throw new Error("id_local es requerido");

    const cuenta = await Cuenta.findByPk(id_cuenta, {
      include: [{ model: DetalleCuenta, attributes: ["id_estado"] }],
    });
    if (!cuenta) throw new Error("Cuenta no encontrada");
    if (tieneEstado(cuenta, ESTADO.ELIMINADO)) throw new Error("La cuenta está eliminada");
    if (cuenta.id_local !== id_local) throw new Error("No tienes permiso para editar esta cuenta");
    if (cuenta.id_tipo_cuenta !== ID_TIPO_SUPERVISOR) {
      throw new Error("Solo se pueden editar cuentas de supervisor");
    }

    const sucursal = await Sucursal.findOne({ where: { id_sucursal, id_local } });
    if (!sucursal) throw new Error("La sucursal no pertenece a tu local");

    // sucursal anterior (para datos_anteriores de la auditoría)
    const anterior = await DetalleCuentaSucursal.findOne({ where: { id_cuenta } });
    const id_sucursal_anterior = anterior ? anterior.id_sucursal : null;

    const t = await sequelize.transaction();
    try {
      await DetalleCuentaSucursal.destroy({ where: { id_cuenta }, transaction: t });
      await DetalleCuentaSucursal.create(
        { id_cuenta, id_sucursal, registro: new Date() },
        { transaction: t }
      );
      await this.registrarAuditoria(
        {
          accion: "UPDATE",
          id_cuenta,
          tabla: "DetalleCuentaSucursal",
          datos_anteriores: { id_sucursal: id_sucursal_anterior },
          datos_nuevos: { id_sucursal, por: id_actor },
        },
        { transaction: t }
      );
      await t.commit();
      return { message: "Sucursal actualizada correctamente" };
    } catch (error) {
      await t.rollback();
      throw error;
    }
  }

  // ============================================================
  //  Eliminar cuenta supervisor - SOFT DELETE (marca ELIMINADO)
  //  Conserva historial y auditoría (no rompe FK de AuditoriaCuenta).
  // ============================================================
  async deleteCuenta(id_cuenta, id_local, id_actor) {
    if (!id_local) throw new Error("id_local es requerido");

    const cuenta = await Cuenta.findByPk(id_cuenta, {
      include: [{ model: DetalleCuenta, attributes: ["id_estado"] }],
    });
    if (!cuenta) throw new Error("Cuenta no encontrada");
    if (cuenta.id_local !== id_local) throw new Error("No tienes permiso para eliminar esta cuenta");
    if (cuenta.id_tipo_cuenta !== ID_TIPO_SUPERVISOR) {
      throw new Error("Solo se pueden eliminar cuentas de supervisor");
    }
    if (tieneEstado(cuenta, ESTADO.ELIMINADO)) {
      throw new Error("La cuenta ya está eliminada");
    }

    const t = await sequelize.transaction();
    try {
      await DetalleCuenta.create(
        { id_cuenta, id_estado: ESTADO.ELIMINADO, registro: new Date() },
        { transaction: t }
      );
      await this.registrarAuditoria(
        {
          accion: "DELETE",
          id_cuenta,
          datos_nuevos: { por: id_actor, soft_delete: true },
        },
        { transaction: t }
      );
      await t.commit();
      return { message: "Cuenta eliminada correctamente" };
    } catch (error) {
      await t.rollback();
      throw error;
    }
  }

  // ============================================================
  //  Mi cuenta
  // ============================================================
  async getMiCuenta(id_cuenta) {
    const cuenta = await Cuenta.findByPk(id_cuenta, {
      attributes: ["id_cuenta", "nombre", "apellido", "mail"],
      include: [{ model: TipoCuenta, as: "rol", attributes: ["tipo_cuenta"] }],
    });

    if (!cuenta) throw new Error("Cuenta no encontrada");

    const plain = cuenta.get({ plain: true });
    return {
      id_cuenta: plain.id_cuenta,
      nombre: plain.nombre,
      apellido: plain.apellido,
      mail: plain.mail,
      tipo_cuenta: plain.rol?.tipo_cuenta ?? null,
    };
  }

  async updateMiCuenta(id_cuenta, { nombre, apellido }) {
    const cuenta = await Cuenta.findByPk(id_cuenta);
    if (!cuenta) throw new Error("Cuenta no encontrada");

    const camposActualizar = {};
    const anteriores = {};
    if (nombre && nombre !== cuenta.nombre) {
      camposActualizar.nombre = nombre;
      anteriores.nombre = cuenta.nombre;
    }
    if (apellido && apellido !== cuenta.apellido) {
      camposActualizar.apellido = apellido;
      anteriores.apellido = cuenta.apellido;
    }

    if (Object.keys(camposActualizar).length === 0) {
      throw new Error("No hay datos para actualizar");
    }

    const t = await sequelize.transaction();
    try {
      await cuenta.update(camposActualizar, { transaction: t });
      await this.registrarAuditoria(
        {
          accion: "UPDATE",
          id_cuenta,
          datos_anteriores: anteriores,
          datos_nuevos: { ...camposActualizar, por: id_cuenta },
        },
        { transaction: t }
      );
      await t.commit();
      return { message: "Datos actualizados correctamente" };
    } catch (error) {
      await t.rollback();
      throw error;
    }
  }
}
</file>

<file path="genesis-app-web/src/pages/Empleados.jsx">
// src/pages/Empleados.jsx
import React, { useEffect, useState } from "react";
import { getDetalleEmpleados, getCombosEmpleados } from "../utils/apis/api-app/get";
import AccordionEmpleado from "../components/empleados/AccordionEmpleado";

function Empleados() {
  const [sucursales, setSucursales] = useState([]);       // detalle con empleados
  const [sucursalesCbo, setSucursalesCbo] = useState([]); // lista plana para LocalCard
  const [funciones, setFunciones] = useState([]);
  const [tiposDisponibilidad, setTiposDisponibilidad] = useState([]);
  const [activeTab, setActiveTab] = useState(null);
  const [loading, setLoading] = useState(true);
  const [jornadas, setJornadas] = useState([]);

  const sucursalActiva = sucursales.find((s) => s.id_sucursal === activeTab);

  useEffect(() => {
    const cargar = async () => {
      try {
        const [data, combos] = await Promise.all([
          getDetalleEmpleados(),
          getCombosEmpleados(),
        ]);

        setSucursales(data);

        // 🔹 Lista plana de sucursales para LocalCard (select de sucursal)
        setSucursalesCbo(combos.sucursales ?? []);
        setJornadas(combos.jornadas ?? []);

        // 🔹 LocalCard espera f.Color.codigo_css — adaptamos la forma
        setFunciones(
          (combos.funciones ?? []).map((f) => ({
            ...f,
            Color: { codigo_css: f.codigo_css },
          }))
        );

        // 🔹 DisponibilidadCard espera d.tipo_disponibilidad — adaptamos el campo
        setTiposDisponibilidad(
          (combos.disponibilidades ?? []).map((d) => ({
            ...d,
            tipo_disponibilidad: d.nombre,
          }))
        );

        if (data.length > 0) setActiveTab(data[0].id_sucursal);
      } catch (error) {
        console.error("Error al cargar datos:", error);
      } finally {
        setLoading(false);
      }
    };

    cargar();
  }, []);

  if (loading) {
    return (
      <div className="container mt-4 text-center text-muted">
        <div className="spinner-border spinner-border-sm me-2" />
        Cargando empleados...
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h3 className="mb-3">Empleados por Sucursal</h3>

      <ul className="nav nav-tabs mb-3">
        {sucursales.map((suc) => (
          <li className="nav-item" key={suc.id_sucursal}>
            <button
              className={`nav-link ${activeTab === suc.id_sucursal ? "active" : ""}`}
              onClick={() => setActiveTab(suc.id_sucursal)}
              style={{ borderBottom: `3px solid ${suc.Color?.codigo_css || "#ccc"}` }}
            >
              {suc.nombre} ({suc.empleados_count ?? 0})
            </button>
          </li>
        ))}
      </ul>

      <div className="accordion" id={`accordion-${activeTab}`} key={activeTab}>
        {sucursalActiva?.empleados?.length > 0 ? (
          sucursalActiva.empleados.map((emp, idx) => (
            <AccordionEmpleado
              key={`${activeTab}-${emp.id_empleado}`}
              detalle={emp}
              sucursal={sucursalActiva}
              sucursalId={activeTab}
              idx={idx}
              sucursales={sucursalesCbo}       // 👈 lista plana del combo para LocalCard
              funciones={funciones}
              tiposDisponibilidad={tiposDisponibilidad}
              jornadas={jornadas}
            />
          ))
        ) : (
          <p className="text-muted">No hay empleados en esta sucursal.</p>
        )}
      </div>
    </div>
  );
}

export default Empleados;
</file>

<file path="genesis-app-web/package.json">
{
  "name": "genesis-app-web",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "preinstall": "npx only-allow pnpm",
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "crypto-js": "^4.2.0",
    "html2canvas": "^1.4.1",
    "jsonwebtoken": "^9.0.3",
    "leaflet": "^1.9.4",
    "leaflet-geosearch": "^4.4.0",
    "react": "^19.1.1",
    "react-dom": "^19.1.1",
    "react-leaflet": "^5.0.0",
    "react-router-dom": "^7.9.5",
    "recharts": "^3.8.1",
    "xlsx": "https://cdn.sheetjs.com/xlsx-0.20.3/xlsx-0.20.3.tgz"
  },
  "devDependencies": {
    "@eslint/js": "^9.36.0",
    "@types/react": "^19.1.16",
    "@types/react-dom": "^19.1.9",
    "@vitejs/plugin-react": "^5.0.4",
    "eslint": "^9.36.0",
    "eslint-plugin-react-hooks": "^5.2.0",
    "eslint-plugin-react-refresh": "^0.4.22",
    "globals": "^16.4.0",
    "vite": "^7.1.7"
  },
  "packageManager": "pnpm@11.2.2+sha512.36e6621fad506178936455e70247b8808ef4ec25797a9f437a93281a020484e2607f6a469a22e982987c3dbb8866e3071514ab10a4a1749e06edcd1ec118436f"
}
</file>

<file path="genesis-api-app/controllers/cuenta.controller.js">
// controllers/cuenta.controller.js
import CuentaService from "../services/cuenta.service.js";
import jwt from "jsonwebtoken";

const service = new CuentaService();

// ---------- LOGIN passwordless ----------
export const loginSolicitar = async (req, res) => {
  try {
    const { mail } = req.body;
    if (!mail) return res.status(400).json({ error: "El correo es requerido" });

    const data = await service.solicitarCodigo(mail);
    return res.status(200).json(data);

  } catch (error) {
    console.error("ERROR loginSolicitar:", error.message);
    return res.status(400).json({ error: error.message });
  }
};

export const loginVerificar = async (req, res) => {
  try {
    const { mail, codigo } = req.body;
    if (!mail || !codigo) {
      return res.status(400).json({ error: "Correo y código son requeridos" });
    }

    const cuenta = await service.verificarCodigo(mail, codigo);
    const cuentaJSON = cuenta.toJSON();

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET no definido");
    }

    const token = jwt.sign(
      {
        id: cuentaJSON.id_cuenta,
        rol: cuentaJSON.id_tipo_cuenta,
        local: cuentaJSON.id_local,
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES || "2h" }
    );

    return res.status(200).json({
      token,
      usuario: {
        id: cuentaJSON.id_cuenta,
        nombre: cuentaJSON.nombre,
        apellido: cuentaJSON.apellido,
        rol_id: cuentaJSON.id_tipo_cuenta,
        rol_nombre: cuentaJSON.rol?.tipo_cuenta,
        local: cuentaJSON.id_local,
        local_nombre: cuentaJSON.Local?.nombre_local,
      },
    });

  } catch (error) {
    console.error("ERROR loginVerificar:", error.message);
    return res.status(401).json({ error: error.message });
  }
};

// ---------- Listado / Admin ----------
export const getCuentasByLocal = async (req, res) => {
  try {
    const id_local = req.user.local;
    const id_cuenta_propia = req.user.id;
    const data = await service.getCuentasByLocal(id_local, id_cuenta_propia);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const crearCuentaPorAdmin = async (req, res) => {
  try {
    const id_local = req.user.local;
    const id_actor = req.user.id;
    const { nombre, apellido, mail, id_tipo_cuenta, sucursales } = req.body;

    const data = await service.crearCuentaPorAdmin({
      nombre,
      apellido,
      mail,
      id_tipo_cuenta,
      sucursales: sucursales ?? [],
      id_local,
      id_actor,
    });

    res.status(201).json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// ---------- Mi cuenta ----------
export const getMiCuenta = async (req, res) => {
  try {
    const data = await service.getMiCuenta(req.user.id);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateMiCuenta = async (req, res) => {
  try {
    const { nombre, apellido } = req.body;
    const data = await service.updateMiCuenta(req.user.id, { nombre, apellido });
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateSucursalCuenta = async (req, res) => {
  try {
    const { id } = req.params;
    const id_local = req.user.local;
    const id_actor = req.user.id;
    const { id_sucursal } = req.body;

    const data = await service.updateSucursalCuenta(id, { id_sucursal }, id_local, id_actor);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteCuenta = async (req, res) => {
  try {
    const { id } = req.params;
    const id_local = req.user.local;
    const id_actor = req.user.id;
    const data = await service.deleteCuenta(id, id_local, id_actor);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
</file>

<file path="genesis-app-web/src/components/empleados/DatosEmpleado.jsx">
// src/components/empleados/DatosEmpleado.jsx
import React from "react";
import DatosCard from "./DatosCard";
import DireccionCard from "./DireccionCard";
import LocalCard from "./LocalCard";
import DisponibilidadCard from "./DisponibilidadCard";
import HuelleroCard from "./HuelleroCard";

const DatosEmpleado = ({ empleado, sucursal, sucursales, mostrarExtras = true, funciones, tiposDisponibilidad, jornadas, onChange, onSucursalChange }) => {
  if (!empleado) return <p className="text-muted">No se encontraron datos del empleado.</p>;

  return (
    <div className="container">
      <DatosCard empleado={empleado} modoFormulario={!mostrarExtras} onChange={onChange} />

      <DireccionCard empleado={empleado} sucursal={sucursal} modoFormulario={!mostrarExtras} onChange={onChange} />

      <LocalCard
        empleado={empleado}
        sucursales={sucursales}
        funciones={funciones}
        jornadas={jornadas}   // 👈
        modoFormulario={!mostrarExtras}
        onChange={onChange}
        onSucursalChange={onSucursalChange}
      />

      {mostrarExtras && (
        <DisponibilidadCard
          empleado={empleado}
          tiposDisponibilidad={tiposDisponibilidad}  // 👈 ya no fetchea
        />
      )}
      {mostrarExtras && <HuelleroCard empleado={empleado} sucursales={sucursales} />}
    </div>
  );
};


export default DatosEmpleado;
</file>

<file path="genesis-api-app/controllers/empleado.controller.js">
// controllers/empleado.controller.js
import EmpleadoService from "../services/empleado.service.js";
const service = new EmpleadoService();

export const getAllEmpleados = async (req, res) => {
  try {
    const data = await service.getAll();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getEmpleadoById = async (req, res) => {
  try {
    const data = await service.getById(req.params.id);
    res.json(data);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
};

export const createEmpleado = async (req, res) => {
  try {
    const data = await service.create(req.body);
    res.status(201).json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateEmpleado = async (req, res) => {
  try {
    const data = await service.update(req.params.id, req.body);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteEmpleado = async (req, res) => {
  try {
    await service.delete(req.params.id);
    res.status(204).send();
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getDetalleEmpleadosSucursal = async (req, res) => {
  try {
    const id_cuenta = req.user.id;
    const data = await service.getDetalleEmpleadosSucursal(id_cuenta);
    res.json(data);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateDatosCard = async (req, res) => {
  try {
    const id_empleado = parseInt(req.params.id, 10); // Ajusta según tu ruta
    const data = req.body;

    const empleadoActualizado = await service.updateDatosCard(id_empleado, data); // coincide con el nombre en el servicio
    res.json(empleadoActualizado);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateDireccionCard = async (req, res) => {
    try {
        const id_empleado = parseInt(req.params.id, 10);
        const { direccion, link_maps } = req.body;

        const data = await service.updateDireccion(id_empleado, { direccion, link_maps });

        res.json(data);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

export const updateCotizacion = async (req, res) => {
  try {
    const { cotizacion } = req.body;
    const { id } = req.params;

    const data = await service.updateCotizacion(
      Number(id),
      cotizacion
    );

    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateSucursal = async (req, res) => {
  try {
    const id_empleado = Number(req.params.id);
    const { id_sucursal } = req.body;

    const empleadoActualizado = await service.updateSucursal(
      id_empleado,
      id_sucursal
    );

    res.json(empleadoActualizado);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const createEmpleadoCompleto = async (req, res) => {
  try {
    const data = req.body;

    // 🔎 Validaciones mínimas obligatorias
    const obligatorios = ["nombre", "ap_paterno", "id_sucursal"];
    for (const campo of obligatorios) {
      if (!data[campo]) {
        return res.status(400).json({
          ok: false,
          msg: `El campo ${campo} es obligatorio`,
        });
      }
    }

    const nuevoEmpleado = await service.createEmpleadoCompleto(data);

    return res.status(201).json({
      ok: true,
      msg: "Empleado creado correctamente",
      empleado: nuevoEmpleado,
    });

  } catch (error) {
    console.error("❌ Error al crear empleado:", error);

    return res.status(500).json({
      ok: false,
      msg: error.message || "Error interno del servidor",
    });
  }
};

export const getCumpleaniosMes = async (req,res)=>{
  try {

    const mes = Number(req.params.mes);

    const data = await service.getCumpleaniosMes(mes);

    res.json(data);

  } catch(err){
    res.status(400).json({ error: err.message });
  }
};

export const getEmpleadoFiltroTurno = async (req, res) => {
  try {
    const id_sucursal = req.query.id_sucursal ? Number(req.query.id_sucursal) : null;
    const id_funcion  = req.query.id_funcion  ? Number(req.query.id_funcion)  : null;

    const data = await service.getEmpleadoFiltroTurno({ id_sucursal, id_funcion });

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateLocalCard = async (req, res) => {
  try {
    const { id } = req.params;
    const { id_sucursal, cotizacion, arreglo_funciones, id_jornada } = req.body;

    const data = await service.updateLocalCard(id, {
      id_sucursal,
      cotizacion,
      arreglo_funciones,
      id_jornada,
    });

    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
</file>

<file path="genesis-app-web/src/pages/FormularioEmpleado.jsx">
// src/pages/FormularioEmpleado.jsx
import React, { useEffect, useState } from "react";
import { getCombosEmpleados } from "../utils/apis/api-app/get";
import DatosEmpleado from "../components/empleados/DatosEmpleado";
import { validarDatosEmpleado } from "../utils/validators/empleado";
import { validarDireccion } from "../utils/validators/direccion";
import Alerts from "../components/Alerts";
import { unformatTelefonoChile } from "../utils/normalizers/fono";
import { date_fromDisplayToInput } from "../utils/normalizers/fecha";
import { postEmpleadoCompleto } from "../utils/apis/api-app/post";

function FormularioEmpleado() {
  const [sucursales, setSucursales] = useState([]);
  const [funciones, setFunciones] = useState([]);
  const [jornadas, setJornadas] = useState([]);
  const [sucursal, setSucursal] = useState(null);
  const [alerta, setAlerta] = useState(null);

  const [empleado, setEmpleado] = useState({
    nombre: "",
    ap_paterno: "",
    ap_materno: "",
    apodo: "",
    fono: "",
    id_sucursal: "",
    cotizacion: false,
    funciones_ids: [],
    id_jornada: null,
    nacimiento: "",
    rut: "",
    mail: "",
    Direccion: { calle: "", num: "", dpto: "", id_comuna: "" },
  });

  // 🔹 Cargar combos una sola vez
  useEffect(() => {
    const cargar = async () => {
      const combos = await getCombosEmpleados();

      setSucursales(combos.sucursales ?? []);

      setFunciones(
        (combos.funciones ?? []).map((f) => ({
          ...f,
          Color: { codigo_css: f.codigo_css },
        }))
      );

      setJornadas(combos.jornadas ?? []);
    };
    cargar();
  }, []);

  const handleChange = (campo, valor) => {
    if (alerta) setAlerta(null);
    if (campo === "direccion") {
      setEmpleado((prev) => ({ ...prev, Direccion: valor }));
    } else {
      setEmpleado((prev) => ({ ...prev, [campo]: valor }));
    }
  };

  const handleSucursalChange = (id) => {
    const suc = sucursales.find((s) => s.id_sucursal === id);
    setSucursal(suc);
    setEmpleado((prev) => ({ ...prev, id_sucursal: id }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlerta(null);
    window.scrollTo({ top: 0, behavior: "smooth" });

    // ── Preparar y normalizar ─────────────────────────────────────────
    let dataParaValidar = {
      nombre:      empleado.nombre,
      ap_paterno:  empleado.ap_paterno,
      ap_materno:  empleado.ap_materno,
      nacimiento:  empleado.nacimiento,
      fono:        empleado.fono,
      mail:        empleado.mail,
      rut:         empleado.rut,
      id_sucursal: empleado.id_sucursal,
    };

    if (dataParaValidar.fono?.trim()) {
      dataParaValidar.fono = unformatTelefonoChile(dataParaValidar.fono);
    }
    if (dataParaValidar.nacimiento?.trim()) {
      dataParaValidar.nacimiento = date_fromDisplayToInput(dataParaValidar.nacimiento);
    }

    // ── Validaciones ──────────────────────────────────────────────────
    const erroresDatos     = validarDatosEmpleado(dataParaValidar);
    const erroresDireccion = validarDireccion(empleado.Direccion);

    const erroresExtra = {};
    if (!empleado.id_sucursal) {
      erroresExtra.id_sucursal = "Debe seleccionar una sucursal.";
    }
    if (!empleado.funciones_ids || empleado.funciones_ids.length === 0) {
      erroresExtra.funciones = "Debe asignar al menos una función.";
    }
    if (!empleado.id_jornada) {
      erroresExtra.id_jornada = "Debe seleccionar una jornada.";
    }

    const todosLosErrores = { ...erroresDatos, ...erroresDireccion, ...erroresExtra };

    if (Object.keys(todosLosErrores).length > 0) {
      setAlerta({ tipo: "danger", mensaje: Object.values(todosLosErrores).join("\n") });
      return;
    }

    // ── Convertir vacíos a null ───────────────────────────────────────
    let dataParaEnviar = { ...dataParaValidar };
    Object.keys(dataParaEnviar).forEach((key) => {
      if (typeof dataParaEnviar[key] === "string" && dataParaEnviar[key].trim() === "") {
        dataParaEnviar[key] = null;
      }
    });

    let direccionParaEnviar = { ...empleado.Direccion };
    Object.keys(direccionParaEnviar).forEach((key) => {
      if (typeof direccionParaEnviar[key] === "string" && direccionParaEnviar[key].trim() === "") {
        direccionParaEnviar[key] = null;
      }
    });

    // ── Enviar ────────────────────────────────────────────────────────
    try {
      await postEmpleadoCompleto({
        rut:         dataParaEnviar.rut,
        nombre:      dataParaEnviar.nombre,
        ap_paterno:  dataParaEnviar.ap_paterno,
        ap_materno:  dataParaEnviar.ap_materno,
        apodo:       empleado.apodo || null,
        nacimiento:  dataParaEnviar.nacimiento,
        fono:        dataParaEnviar.fono,
        mail:        dataParaEnviar.mail,
        id_sucursal: dataParaEnviar.id_sucursal,
        cotizacion:  empleado.cotizacion,
        direccion:   direccionParaEnviar,
        funciones:   empleado.funciones_ids,
        id_jornada:  empleado.id_jornada,
      });

      setAlerta({ tipo: "success", mensaje: "Empleado creado correctamente." });

      setEmpleado({
        nombre: "", ap_paterno: "", ap_materno: "", apodo: "",
        fono: "", id_sucursal: "", cotizacion: false,
        funciones_ids: [], id_jornada: null,
        nacimiento: "", rut: "", mail: "",
        Direccion: { calle: "", num: "", dpto: "", id_comuna: "" },
      });
      setSucursal(null);
    } catch (error) {
      setAlerta({ tipo: "danger", mensaje: error.message });
    }
  };

  return (
    <div className="container mt-4">
      <h3>Formulario Empleado</h3>

      {alerta && (
        <Alerts tipo={alerta.tipo} mensaje={alerta.mensaje} onClose={() => setAlerta(null)} />
      )}

      <form onSubmit={handleSubmit}>
        <DatosEmpleado
          empleado={empleado}
          sucursal={sucursal}
          sucursales={sucursales}
          funciones={funciones}
          jornadas={jornadas}
          mostrarExtras={false}
          onChange={handleChange}
          onSucursalChange={handleSucursalChange}
        />

        <button type="submit" className="btn btn-primary mt-3">
          Guardar empleado
        </button>
      </form>
    </div>
  );
}

export default FormularioEmpleado;
</file>

<file path="genesis-api-app/routes/empleado.routes.js">
import express from "express";
import {
  getDetalleEmpleadosSucursal,
  updateDatosCard,
  updateDireccionCard,
  updateCotizacion,
  updateSucursal,
  createEmpleadoCompleto,
  getCumpleaniosMes,
  getEmpleadoFiltroTurno,
  updateLocalCard
} from "../controllers/empleado.controller.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

//router.get("/", getAllEmpleados);
//router.get("/:id", getEmpleadoById);
//router.post("/", createEmpleado);
//router.put("/:id", updateEmpleado);
//router.delete("/:id", deleteEmpleado);
router.get("/detalle", authorizeRoles(1, 2), getDetalleEmpleadosSucursal);
router.put("/datos_card/:id", authorizeRoles(1, 2), updateDatosCard);
router.put("/direccion_card/:id", authorizeRoles(1, 2), updateDireccionCard);
router.put("/cotizacion/:id", authorizeRoles(1, 2), updateCotizacion);
router.put("/sucursal/:id", authorizeRoles(1, 2), updateSucursal);
router.post("/", authorizeRoles(1, 2), createEmpleadoCompleto);
router.get('/cumpleanios/:mes', authorizeRoles(1, 2), getCumpleaniosMes);
router.get("/filtro-turno", authorizeRoles(1, 2), getEmpleadoFiltroTurno);
router.put("/local_card/:id", authorizeRoles(1, 2), updateLocalCard);

export default router;
</file>

<file path="genesis-api-app/services/sucursal.service.js">
import { Op, fn, col } from "sequelize";
import dayjs from "dayjs";
import { sequelize } from "../config/database.js";

import Sucursal from "../models/Sucursal.js";
import Color from "../models/Color.js";
import Direccion from "../models/Direccion.js";
import Empleado from "../models/Empleado.js";
import Cuenta from "../models/Cuenta.js";
import Local from "../models/Local.js";
import Horario from "../models/Horario.js";
import ReglaTurno from "../models/ReglaTurno.js";
import NombreHuellero from "../models/NombreHuellero.js";
import DetalleCuentaSucursal from "../models/DetalleCuentaSucursal.js";
import DireccionService from "./direccion.service.js";
const direccionService = new DireccionService();

export default class SucursalService {
  constructor() {}

  async getSucursalesByCuenta(id_cuenta) {
    return await Sucursal.findAll({

      attributes: {
        include: [
          [fn("COUNT", col("Empleados.id_empleado")), "empleados_count"]
        ]
      },

      include: [
        {
          model: Color,
          attributes: ["nombre", "codigo_css"],
        },
        {
          model: Direccion,
          attributes: ["calle", "num", "dpto", "id_comuna"],
        },
        {
          model: Empleado,
          attributes: [],
        },
        {
          model: Cuenta,
          attributes: [],
          where: { id_cuenta }, // 🔥 FILTRO REAL
          through: { attributes: [] } // no traer tabla intermedia
        }
      ],

      group: [
        "Sucursal.id_sucursal",
        "Color.id_color",
        "Direccion.id_direccion"
      ]
    });
  }

  async getListaSucursales(id_local) {
    if (!id_local) {
      throw new Error("id_local es requerido");
    }

    const sucursales = await Sucursal.findAll({
      attributes: ["id_sucursal", "nombre"],
      where: { id_local },
      include: [
        {
          model: Color,
          attributes: ["codigo_css"]
        }
      ],
      order: [["nombre", "ASC"]]
    });

    if (!sucursales || sucursales.length === 0) {
      throw new Error("No hay sucursales para este local");
    }

    return sucursales.map(s => {
      const plain = s.get({ plain: true });
      return {
        id_sucursal: plain.id_sucursal,
        nombre: plain.nombre,
        codigo_css: plain.Color?.codigo_css ?? null
      };
    });
  }

  async getSucursalesByLocal(id_local) {
    if (!id_local) throw new Error("id_local es requerido");

    // 🔹 Las tres consultas en paralelo
    const [local, sucursales, colores] = await Promise.all([
      Local.findByPk(id_local, {
        attributes: ["id_local", "nombre_local"],
      }),
      Sucursal.findAll({
        where: { id_local },
        attributes: ["id_sucursal", "nombre"],
        include: [
          { model: Color,     attributes: ["nombre", "codigo_css"] },
          { model: Direccion, attributes: ["calle", "num", "dpto", "id_comuna"] },
        ],
        order: [["nombre", "ASC"]],
      }),
      Color.findAll({
        attributes: ["id_color", "nombre", "codigo_css"],
        order: [["nombre", "ASC"]],
      }),
    ]);

    if (!local) throw new Error("Local no encontrado");

    return {
      id_local:     local.id_local,
      nombre_local: local.nombre_local,
      colores:      colores.map((c) => ({       // 👈 va antes de sucursales
        id_color:   c.id_color,
        nombre:     c.nombre,
        codigo_css: c.codigo_css,
      })),
      sucursales: sucursales.map((s) => {
        const plain = s.get({ plain: true });
        return {
          id_sucursal: plain.id_sucursal,
          nombre:      plain.nombre,
          Color: {
            nombre:     plain.Color?.nombre ?? null,
            codigo_css: plain.Color?.codigo_css ?? null,
          },
          Direccion: {
            calle:     plain.Direccion?.calle ?? null,
            num:       plain.Direccion?.num ?? null,
            dpto:      plain.Direccion?.dpto ?? null,
            id_comuna: plain.Direccion?.id_comuna ?? null,
          },
        };
      }),
    };
  }

  async updateSucursal(id_sucursal, { nombre, id_color, direccion }) {
    // ── 1. Validar que la sucursal existe ──
    const sucursal = await Sucursal.findByPk(id_sucursal, {
      include: [{ model: Direccion }]
    });
    if (!sucursal) throw new Error("Sucursal no encontrada");

    // ── 2. Validar nombre único (excluir la propia sucursal) ──
    if (nombre) {
      const nombreOcupado = await Sucursal.findOne({
        where: {
          nombre,
          id_sucursal: { [Op.ne]: id_sucursal },
        },
      });
      if (nombreOcupado) throw new Error("Ya existe una sucursal con ese nombre");
    }

    // ── 3. Validar color ──
    if (id_color) {
      const color = await Color.findByPk(id_color);
      if (!color) throw new Error("Color no encontrado");

      // Color único entre sucursales (excluir la propia)
      const colorOcupado = await Sucursal.findOne({
        where: {
          id_color,
          id_sucursal: { [Op.ne]: id_sucursal },
        },
      });
      if (colorOcupado) throw new Error(`El color ya está asignado a la sucursal "${colorOcupado.nombre}"`);
    }

    // ── 4. Actualizar dirección en su propia fila ──
    if (direccion) {
      const { calle, num, dpto, id_comuna } = direccion;

      if (!calle || !num || !id_comuna) {
        throw new Error("Calle, número y comuna son obligatorios en la dirección");
      }

      await direccionService.update(sucursal.id_direccion, {
        calle,
        num,
        dpto: dpto ?? null,
        id_comuna,
      });
    }

    // ── 5. Actualizar sucursal ──
    const camposActualizar = {};
    if (nombre)   camposActualizar.nombre   = nombre;
    if (id_color) camposActualizar.id_color = id_color;

    if (Object.keys(camposActualizar).length > 0) {
      await sucursal.update(camposActualizar);
    }

    return { message: "Sucursal actualizada correctamente" };
  }

  async createSucursal({ nombre, id_color, direccion, id_local, id_cuenta }) {
    // ── Validaciones ──────────────────────────────────────────────────
    if (!nombre || !id_color || !id_local || !id_cuenta) {
      throw new Error("Nombre, color, local y cuenta son obligatorios");
    }

    const { calle, num, dpto, id_comuna } = direccion ?? {};
    if (!calle || !num || !id_comuna) {
      throw new Error("Calle, número y comuna son obligatorios en la dirección");
    }

    // ── Nombre único ──────────────────────────────────────────────────
    const nombreOcupado = await Sucursal.findOne({ where: { nombre } });
    if (nombreOcupado) throw new Error("Ya existe una sucursal con ese nombre");

    // ── Color válido y único ──────────────────────────────────────────
    const color = await Color.findByPk(id_color);
    if (!color) throw new Error("Color no encontrado");

    const colorOcupado = await Sucursal.findOne({ where: { id_color } });
    if (colorOcupado) {
      throw new Error(`El color ya está asignado a la sucursal "${colorOcupado.nombre}"`);
    }

    // ── Local válido ──────────────────────────────────────────────────
    const local = await Local.findByPk(id_local);
    if (!local) throw new Error("Local no encontrado");

    // ── Transacción: Direccion → Sucursal → DetalleCuentaSucursal ─────
    const t = await sequelize.transaction();
    try {
      const nuevaDireccion = await Direccion.create(
        { calle, num, dpto: dpto ?? null, id_comuna },
        { transaction: t }
      );

      const nuevaSucursal = await Sucursal.create(
        {
          nombre,
          id_color,
          id_local,
          id_direccion: nuevaDireccion.id_direccion,
        },
        { transaction: t }
      );

      // 🔹 Asignar la sucursal a la cuenta del admin que la creó
      await DetalleCuentaSucursal.create(
        {
          id_cuenta,
          id_sucursal: nuevaSucursal.id_sucursal,
          registro:    new Date(),
        },
        { transaction: t }
      );

      await t.commit();

      return {
        id_sucursal: nuevaSucursal.id_sucursal,
        nombre:      nuevaSucursal.nombre,
        Color: {
          nombre:     color.nombre,
          codigo_css: color.codigo_css,
        },
        Direccion: {
          calle,
          num,
          dpto:      dpto ?? null,
          id_comuna,
        },
      };
    } catch (error) {
      await t.rollback();
      throw error;
    }
  }

  async deleteSucursal(id_sucursal) {
    // ── 1. Validar que la sucursal existe ─────────────────────────────
    const sucursal = await Sucursal.findByPk(id_sucursal);
    if (!sucursal) throw new Error("Sucursal no encontrada");

    // ── 2. Bloqueo duro: empleados asignados ──────────────────────────
    const empleadosCount = await Empleado.count({ where: { id_sucursal } });
    if (empleadosCount > 0) {
      const palabra = empleadosCount === 1 ? "empleado asignado" : "empleados asignados";
      throw new Error(
        `No se puede eliminar la sucursal: tiene ${empleadosCount} ${palabra}`
      );
    }

    // ── 3. Bloqueo por horarios recientes (últimos 3 meses) ───────────
    // Corte = primer día del mes, 3 meses atrás respecto a hoy.
    const cutoff = dayjs().subtract(3, "month").startOf("month").format("YYYY-MM-DD");

    const horarioReciente = await Horario.findOne({
      where: {
        id_sucursal,
        fecha: { [Op.gte]: cutoff },
      },
    });

    if (horarioReciente) {
      throw new Error(
        `No se puede eliminar la sucursal: tiene horarios desde el ${dayjs(cutoff).format("DD/MM/YYYY")} en adelante`
      );
    }

    // ── 4. Eliminación en cascada (transacción) ───────────────────────
    const id_direccion = sucursal.id_direccion;
    const t = await sequelize.transaction();
    try {
      // 4.1 Tabla de unión Cuenta ↔ Sucursal
      await DetalleCuentaSucursal.destroy({ where: { id_sucursal }, transaction: t });

      // 4.2 Nombres del huellero registrados en esta sucursal
      await NombreHuellero.destroy({ where: { id_sucursal }, transaction: t });

      // 4.3 Reglas de turno definidas para esta sucursal
      await ReglaTurno.destroy({ where: { id_sucursal }, transaction: t });

      // 4.4 Horarios antiguos (todos los que existan, ya validamos que ninguno es reciente)
      await Horario.destroy({ where: { id_sucursal }, transaction: t });

      // 4.5 La sucursal
      await sucursal.destroy({ transaction: t });

      // 4.6 La dirección propia de la sucursal (relación 1:1 según createSucursal)
      await Direccion.destroy({ where: { id_direccion }, transaction: t });

      await t.commit();
      return { message: "Sucursal eliminada correctamente" };
    } catch (error) {
      await t.rollback();
      throw error;
    }
  }
}
</file>

<file path="genesis-app-web/src/components/empleados/DireccionCard.jsx">
import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import Alerts from "../Alerts.jsx";
import { putDireccionCard } from "../../utils/apis/api-app/put.js";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    iconUrl:       "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    shadowUrl:     "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const redIcon = new L.Icon({
    iconUrl:     "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
    shadowUrl:   "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
    iconSize:    [25, 41],
    iconAnchor:  [12, 41],
    popupAnchor: [1, -34],
});

/* ===============================
   Ajustar zoom/bounds desde adentro del mapa
   =============================== */
const AjustarMapa = ({ coordsEmpleado, coordsSucursal }) => {
    const map = useMap();

    useEffect(() => {
        const puntos = [coordsEmpleado, coordsSucursal].filter(Boolean);
        if (!puntos.length) return;

        if (puntos.length === 1) {
            map.setView([puntos[0].lat, puntos[0].lng], 16);
        } else {
            const bounds = L.latLngBounds(puntos.map((p) => [p.lat, p.lng]));
            map.fitBounds(bounds, { padding: [50, 50] });
        }
    }, [coordsEmpleado, coordsSucursal]);

    return null;
};

/* ===============================
   Helpers
   =============================== */
const parseCoords = (link) => {
    if (!link) return null;
    try {
        const url = new URL(link);
        const q   = url.searchParams.get("q");
        if (!q) return null;
        const [lat, lng] = q.split(",").map(Number);
        if (isNaN(lat) || isNaN(lng)) return null;
        return { lat, lng };
    } catch {
        return null;
    }
};

const buildLabel = (p) => {
    const linea1 = [p?.street, p?.housenumber].filter(Boolean).join(" ");
    const linea2 = [p?.city, p?.state].filter(Boolean).join(", ");
    return [linea1, linea2].filter(Boolean).join(", ") || p?.name || "Dirección";
};

/* ===============================
   COMPONENTE
   =============================== */
const DireccionCard = ({ empleado, sucursal, modoFormulario = false, onChange, onSaved }) => {
    const direccionProp = empleado?.Direccion?.direccion ?? "";
    const linkProp      = empleado?.Direccion?.link_maps ?? "";

    const [editando, setEditando] = useState(modoFormulario);
    const [alerta, setAlerta]     = useState(null);

    // 👇 NUEVO: "valor efectivo guardado" — se actualiza al guardar exitoso
    //            y al cambiar de empleado. Es lo que se muestra en modo vista.
    const [savedDireccion, setSavedDireccion] = useState(direccionProp);
    const [savedLink, setSavedLink]           = useState(linkProp);

    // Form en edición
    const [direccionForm, setDireccionForm] = useState(direccionProp);
    const [linkForm, setLinkForm]           = useState(linkProp);

    // Buscador
    const [busqueda, setBusqueda]     = useState("");
    const [resultados, setResultados] = useState([]);

    // Coords sucursal
    const [coordsSucursal, setCoordsSucursal] = useState(null);

    // Coords empleado: derivadas del link
    const coordsEmpleado = parseCoords(editando ? linkForm : savedLink);

    // ── Resetear al cambiar de empleado ──────────────────────────────
    useEffect(() => {
        setSavedDireccion(direccionProp);
        setSavedLink(linkProp);
        setDireccionForm(direccionProp);
        setLinkForm(linkProp);
        if (!modoFormulario) setEditando(false);
        setBusqueda("");
        setResultados([]);
        setAlerta(null);
    }, [empleado?.id_empleado, modoFormulario]);

    // ── Geocodificar dirección de la sucursal ─────────────────────────
    useEffect(() => {
        let cancelado = false;

        const geocodif = async () => {
            if (!sucursal?.Direccion?.calle) {
                setCoordsSucursal(null);
                return;
            }
            const texto = [
                sucursal.Direccion.calle,
                sucursal.Direccion.num,
                "Chile",
            ].filter(Boolean).join(", ");

            try {
                const res  = await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(texto)}&limit=1`);
                if (!res.ok) return;
                const data = await res.json();
                if (cancelado) return;
                const feat = data.features?.[0];
                if (feat) {
                    setCoordsSucursal({
                        lat: feat.geometry.coordinates[1],
                        lng: feat.geometry.coordinates[0],
                    });
                }
            } catch {
                // silencioso
            }
        };

        geocodif();
        return () => { cancelado = true; };
    }, [sucursal?.id_sucursal]);

    // ── Buscador Photon ──────────────────────────────────────────────
    const buscarDirecciones = async (texto) => {
        setBusqueda(texto);

        if (texto.trim().length < 3) {
            setResultados([]);
            return;
        }

        try {
            const res = await fetch(
                `https://photon.komoot.io/api/?q=${encodeURIComponent(texto + ", Chile")}&limit=5`
            );
            if (!res.ok) return;
            const data = await res.json();
            setResultados(
                (data.features || []).map((feature) => ({
                    label: buildLabel(feature.properties),
                    lat:   feature.geometry.coordinates[1],
                    lng:   feature.geometry.coordinates[0],
                }))
            );
        } catch (err) {
            console.error(err);
        }
    };

    const seleccionarDireccion = (r) => {
        const link = `https://maps.google.com/?q=${r.lat},${r.lng}`;
        setDireccionForm(r.label);
        setLinkForm(link);
        setBusqueda("");
        setResultados([]);

        if (modoFormulario && onChange) {
            onChange("direccion", r.label);
            onChange("link_maps", link);
        }
    };

    const handleLimpiar = () => {
        setDireccionForm("");
        setLinkForm("");
        setBusqueda("");
        setResultados([]);

        if (modoFormulario && onChange) {
            onChange("direccion", "");
            onChange("link_maps", "");
        }
    };

    const handleCancelar = () => {
        // 👇 NUEVO: restaurar al último valor guardado, no al prop (puede estar stale)
        setDireccionForm(savedDireccion);
        setLinkForm(savedLink);
        setBusqueda("");
        setResultados([]);
        setEditando(false);
        setAlerta(null);
    };

    const handleGuardar = async () => {
        if (modoFormulario) return;
        try {
            const nuevaDireccion = direccionForm || null;
            const nuevoLink      = linkForm      || null;

            const respuesta = await putDireccionCard(empleado.id_empleado, {
                direccion: nuevaDireccion,
                link_maps: nuevoLink,
            });

            setSavedDireccion(nuevaDireccion ?? "");
            setSavedLink(nuevoLink ?? "");

            setAlerta({ tipo: "success", mensaje: "Dirección guardada correctamente" });
            setEditando(false);

            onSaved?.({
                id_empleado:  empleado.id_empleado,
                id_direccion: respuesta?.id_direccion ?? null,
                direccion:    nuevaDireccion,
                link_maps:    nuevoLink,
            });
        } catch {
            setAlerta({ tipo: "danger", mensaje: "Error al guardar la dirección" });
        }
    };

    const centroInicial = coordsSucursal
        ? [coordsSucursal.lat, coordsSucursal.lng]
        : [-33.45, -70.67];

    const mostrarMapa = coordsEmpleado || coordsSucursal;

    return (
        <div className="card mb-4 shadow-sm">
            {!modoFormulario && alerta && (
                <Alerts {...alerta} onClose={() => setAlerta(null)} />
            )}

            <div className="card-header d-flex justify-content-between align-items-center">
                <strong>
                    <i className="bi bi-geo-alt me-2"></i> Datos de Dirección
                </strong>

                {!modoFormulario && (
                    !editando ? (
                        <button
                            className="btn btn-outline-warning btn-sm"
                            onClick={() => setEditando(true)}
                        >
                            <i className="bi bi-pencil me-1"></i> Editar
                        </button>
                    ) : (
                        <div>
                            <button className="btn btn-outline-secondary btn-sm me-2" onClick={handleCancelar}>
                                <i className="bi bi-x-circle me-1"></i> Cancelar
                            </button>
                            <button className="btn btn-outline-success btn-sm" onClick={handleGuardar}>
                                <i className="bi bi-save me-1"></i> Guardar
                            </button>
                        </div>
                    )
                )}
            </div>

            <div className="card-body text-start">
                {editando ? (
                    <>
                        <div className="mb-3 position-relative">
                            <label className="form-label small text-muted mb-1">
                                Buscar dirección
                            </label>
                            <input
                                type="text"
                                className="form-control form-control-sm"
                                placeholder="Calle, número, comuna..."
                                value={busqueda}
                                onChange={(e) => buscarDirecciones(e.target.value)}
                            />
                            {resultados.length > 0 && (
                                <div
                                    className="list-group position-absolute w-100 shadow-sm"
                                    style={{ zIndex: 9999, maxHeight: "220px", overflowY: "auto" }}
                                >
                                    {resultados.map((r, index) => (
                                        <button
                                            key={index}
                                            type="button"
                                            className="list-group-item list-group-item-action"
                                            onClick={() => seleccionarDireccion(r)}
                                        >
                                            {r.label}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="mb-2">
                            <strong>Dirección seleccionada:</strong>
                            <p className="mb-1">
                                {direccionForm || <span className="text-muted">— ninguna —</span>}
                            </p>
                        </div>

                        {linkForm && (
                            <div className="mb-2">
                                <strong>Link:</strong>{" "}
                                <a href={linkForm} target="_blank" rel="noreferrer" className="small">
                                    {linkForm}
                                </a>
                            </div>
                        )}

                        {direccionForm && (
                            <button
                                type="button"
                                className="btn btn-outline-danger btn-sm"
                                onClick={handleLimpiar}
                            >
                                <i className="bi bi-trash me-1"></i> Quitar dirección
                            </button>
                        )}
                    </>
                ) : (
                    <>
                        <p className="mb-1">
                            <strong>Dirección:</strong>{" "}
                            {savedDireccion || <span className="text-muted">No registrada</span>}
                        </p>
                        {savedLink && (
                            <p className="mb-0">
                                <a
                                    href={savedLink}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="small"
                                >
                                    <i className="bi bi-box-arrow-up-right me-1"></i>
                                    Ver en Google Maps
                                </a>
                            </p>
                        )}
                    </>
                )}

                {mostrarMapa && (
                    <div className="mt-3" style={{ height: "300px" }}>
                        <MapContainer
                            center={centroInicial}
                            zoom={15}
                            style={{ height: "100%", width: "100%" }}
                        >
                            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                            <AjustarMapa
                                coordsEmpleado={coordsEmpleado}
                                coordsSucursal={coordsSucursal}
                            />
                            {coordsEmpleado && (
                                <Marker position={[coordsEmpleado.lat, coordsEmpleado.lng]}>
                                    <Popup>📍 Dirección del Empleado</Popup>
                                </Marker>
                            )}
                            {coordsSucursal && (
                                <Marker position={[coordsSucursal.lat, coordsSucursal.lng]} icon={redIcon}>
                                    <Popup>🏢 Dirección de la Sucursal</Popup>
                                </Marker>
                            )}
                        </MapContainer>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DireccionCard;
</file>

<file path="genesis-app-web/src/utils/apis/api-app/put.js">
// src/utils/apis/api-app/put.js
import { URL, getAuthHeaders, handleResponse } from './helper.js';

/* ===============================
   PUT DATOS CARD
================================ */
export const putDatosCard = async (id_empleado, data) => {
  try {
    const response = await fetch(`${URL}/empleado/datos_card/${id_empleado}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });

    return await handleResponse(response, "Error al actualizar empleado");

  } catch (error) {
    console.error("❌ Error en putDatosCard:", error);
    throw error;
  }
};

/* ===============================
   PUT DIRECCIÓN
================================ */
export const putDireccionCard = async (id_empleado, dataDireccion) => {
  try {
    const response = await fetch(`${URL}/empleado/direccion_card/${id_empleado}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(dataDireccion),
    });

    return await handleResponse(response, "Error al actualizar dirección del empleado");

  } catch (error) {
    console.error("❌ Error en putDireccionCard:", error);
    throw error;
  }
};

/* ===============================
   PUT COTIZACIÓN
================================ */
export const putCotizacion = async (id_empleado, data) => {
  try {
    const response = await fetch(`${URL}/empleado/cotizacion/${id_empleado}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });

    return await handleResponse(response, "Error al actualizar cotización de empleado");

  } catch (error) {
    console.error("❌ Error en putCotizacion:", error);
    throw error;
  }
};

/* ===============================
   PUT ACTUALIZAR SUCURSAL
================================ */
export const putActualizarSucursalEmpleado = async (id_empleado, data) => {
  try {
    const response = await fetch(`${URL}/empleado/sucursal/${id_empleado}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });

    return await handleResponse(response, "Error al actualizar sucursal de empleado");

  } catch (error) {
    console.error("❌ Error en putActualizarSucursalEmpleado:", error);
    throw error;
  }
};

export const putHorario = async (data) => {
  try {
    const response = await fetch(`${URL}/horario`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });

    return await handleResponse(response, "Error al actualizar horario");

  } catch (error) {
    console.error("❌ Error en putHorario:", error);
    throw error;
  }
};

export const putHorasLibro = async (data) => {
  try {
    const response = await fetch(`${URL}/horas-libro`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    return await handleResponse(response, "Error al actualizar horas libro");
  } catch (error) {
    console.error("❌ Error en putHorasLibro:", error);
    throw error;
  }
};

export const putLocalCard = async (id_empleado, data) => {
  try {
    const response = await fetch(`${URL}/empleado/local_card/${id_empleado}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return await handleResponse(response, "Error al guardar datos de local");
  } catch (error) {
    console.error("❌ Error en putLocalCard:", error);
    throw error;
  }
};

export const putSucursal = async (id_sucursal, data) => {
  try {
    const response = await fetch(`${URL}/sucursal/${id_sucursal}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return await handleResponse(response, "Error al actualizar sucursal");
  } catch (error) {
    console.error("❌ Error en putSucursal:", error);
    throw error;
  }
};

export const putMiCuenta = async (data) => {
  try {
    const response = await fetch(`${URL}/cuenta/me`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return await handleResponse(response, "Error al actualizar cuenta");
  } catch (error) {
    console.error("❌ Error en putMiCuenta:", error);
    throw error;
  }
};

export const updateNombreHuellero = async (id, data) => {
  try {
    const response = await fetch(`${URL}/nombre-huellero/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return await handleResponse(response, "Error al actualizar nombre huellero");
  } catch (error) {
    console.error("❌ Error en updateNombreHuellero:", error);
    throw error;
  }
}

export const patchSucursalCuenta = async (id, body) => {
  try {
    const response = await fetch(`${URL}/cuenta/${id}/sucursal`, {
      method: "PATCH",
      headers: getAuthHeaders(),
      body: JSON.stringify(body),
    });
    return await handleResponse(response, "Error al actualizar sucursal");
  } catch (error) {
    console.error("❌ Error en patchSucursalCuenta:", error);
    throw error;
  }
};

export const patchReglaTurno = async (id_regla, data) => {
  try {
    const response = await fetch(`${URL}/regla-turno/${id_regla}`, {
      method: "PATCH",
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    return await handleResponse(response, "Error al actualizar regla de turno");
  } catch (error) {
    console.error("❌ Error en patchReglaTurno:", error);
    throw error;
  }
};
</file>

<file path="genesis-api-app/services/empleado.service.js">
// services/empleado.service.js
import { sequelize } from "../config/database.js";
import { Op } from "sequelize";

import Empleado from "../models/Empleado.js";
import Direccion from "../models/Direccion.js";
import Sucursal from "../models/Sucursal.js";
import DetalleFuncion from "../models/DetalleFuncion.js";
import HistorialDisponibilidad from "../models/HistorialDisponibilidad.js";
import NombreHuellero from "../models/NombreHuellero.js";
import Funcion from "../models/Funcion.js";
import Color from "../models/Color.js";
import TipoDisponibilidad from "../models/TipoDisponibilidad.js";
import DetalleCuentaSucursal from "../models/DetalleCuentaSucursal.js";
import DetalleJornada from "../models/DetalleJornada.js";
import TipoJornada from "../models/TipoJornada.js";

function calcularEstadoDisponibilidad(historial = [], fechaHoy) {
    if (!historial.length) return "SIN REGISTRO";

    const registroPeriodo = historial.find((h) => {
        if (!h.fecha_inicio || !h.fecha_termino) return false;
        return fechaHoy >= h.fecha_inicio && fechaHoy <= h.fecha_termino;
    });

    if (registroPeriodo) {
        return registroPeriodo.TipoDisponibilidad?.tipo_disponibilidad ?? "SIN REGISTRO";
    }

    const registrosPasados = historial
        .filter((h) => h.registro <= fechaHoy)
        .sort((a, b) => (a.registro > b.registro ? -1 : 1));

    if (!registrosPasados.length) return "SIN REGISTRO";

    return registrosPasados[0].TipoDisponibilidad?.tipo_disponibilidad ?? "SIN REGISTRO";
}

export default class EmpleadoService {
    constructor() {}

    async getAll() {
        return await Empleado.findAll();
    }

    async getById(id) {
        const empleado = await Empleado.findByPk(id);
        if (!empleado) throw new Error("Empleado no encontrado");
        return empleado;
    }

    async create(data) {
        return await Empleado.create(data);
    }

    async update(id, data) {
        const empleado = await this.getById(id);
        return await empleado.update(data);
    }

    async delete(id) {
        const empleado = await this.getById(id);
        return await empleado.destroy();
    }

    async getDetalleEmpleadosSucursal(id_cuenta) {
        const hoy = new Date().toISOString().split("T")[0];

        const detalles = await DetalleCuentaSucursal.findAll({
            where: { id_cuenta },
            include: [
                {
                    model: Sucursal,
                    include: [
                        { model: Color, attributes: ["nombre", "codigo_css"] },
                        { model: Direccion, attributes: ["calle", "num", "dpto", "id_comuna"] },
                    ],
                },
            ],
        });

        if (!detalles || detalles.length === 0) {
            throw new Error("No hay sucursales asociadas a esta cuenta");
        }

        const resultado = await Promise.all(
            detalles.map(async (detalle) => {
                const sucursal = detalle.Sucursal.get({ plain: true });

                const empleados = await Empleado.findAll({
                    where: { id_sucursal: sucursal.id_sucursal },
                    include: [
                        {
                            // 👇 Direccion de empleado: ahora trae los campos nuevos
                            model: Direccion,
                            attributes: ["id_direccion", "direccion", "link_maps"],
                        },
                        {
                            model: DetalleFuncion,
                            include: [
                                {
                                    model: Funcion,
                                    attributes: ["id_funcion", "nombre", "id_color"],
                                    include: [{ model: Color, attributes: ["codigo_css"] }],
                                },
                            ],
                        },
                        {
                            model: HistorialDisponibilidad,
                            attributes: ["registro", "fecha_inicio", "fecha_termino"],
                            include: [
                                {
                                    model: TipoDisponibilidad,
                                    attributes: ["id_tipo_disponibilidad", "tipo_disponibilidad"],
                                },
                            ],
                        },
                        {
                            model: NombreHuellero,
                            attributes: ["id_nombre_huellero", "nombre_empleado", "num"],
                            include: [{ model: Sucursal, attributes: ["nombre"] }],
                        },
                        {
                            model: DetalleJornada,
                            attributes: ["id_jornada", "registro"],
                            include: [
                                {
                                    model: TipoJornada,
                                    attributes: ["id_jornada", "jornada", "cant_horas"],
                                },
                            ],
                            order: [["registro", "DESC"]],
                            separate: true,
                        },
                    ],
                });

                return {
                    ...sucursal,
                    empleados_count: empleados.length,
                    empleados: empleados.map((emp) => {
                        const plain = emp.get({ plain: true });

                        const jornadaReciente = (plain.DetalleJornadas ?? [])
                            .sort((a, b) => (a.registro > b.registro ? -1 : 1))[0] ?? null;

                        return {
                            ...plain,
                            estado_disponibilidad: calcularEstadoDisponibilidad(
                                plain.HistorialDisponibilidads,
                                hoy
                            ),
                            id_jornada: jornadaReciente?.TipoJornada?.id_jornada ?? null,
                            jornada_actual: jornadaReciente
                                ? {
                                      id_jornada: jornadaReciente.TipoJornada.id_jornada,
                                      jornada:    jornadaReciente.TipoJornada.jornada,
                                      cant_horas: jornadaReciente.TipoJornada.cant_horas,
                                      registro:   jornadaReciente.registro,
                                  }
                                : null,
                        };
                    }),
                };
            })
        );

        return resultado;
    }

    async updateDatosCard(id_empleado, data) {
        const empleado = await this.getById(id_empleado);

        if (!data.nombre || !data.ap_paterno) {
            throw new Error("Nombre y Apellido Paterno son obligatorios");
        }

        const camposActualizables = ["nombre", "ap_paterno", "ap_materno", "apodo", "nacimiento", "fono", "mail", "rut"];
        const dataFiltrada = {};
        camposActualizables.forEach((campo) => {
            if (campo in data) dataFiltrada[campo] = data[campo];
        });

        return await empleado.update(dataFiltrada);
    }

    /**
     * Actualiza la dirección del empleado.
     * - Si vienen ambos vacíos → desvincula (id_direccion = null), sin borrar el registro Direccion.
     * - Si el empleado ya tiene Direccion → actualiza ese registro in-place.
     * - Si no tiene → crea una nueva Direccion y le pone la FK.
     */
    async updateDireccion(id_empleado, { direccion, link_maps } = {}) {
        const empleado = await this.getById(id_empleado);

        const direccionTxt = (direccion ?? "").trim() || null;
        const linkTxt      = (link_maps ?? "").trim() || null;

        // Limpiar → desvincular
        if (!direccionTxt && !linkTxt) {
            await empleado.update({ id_direccion: null });
            return { id_direccion: null, direccion: null, link_maps: null };
        }

        const t = await sequelize.transaction();
        try {
            let id_direccion = empleado.id_direccion;

            if (id_direccion) {
                // Update in-place
                const dir = await Direccion.findByPk(id_direccion, { transaction: t });
                if (dir) {
                    await dir.update(
                        { direccion: direccionTxt, link_maps: linkTxt },
                        { transaction: t }
                    );
                } else {
                    // FK huérfana → caer al create
                    id_direccion = null;
                }
            }

            if (!id_direccion) {
                const nueva = await Direccion.create(
                    { direccion: direccionTxt, link_maps: linkTxt },
                    { transaction: t }
                );
                await empleado.update({ id_direccion: nueva.id_direccion }, { transaction: t });
                id_direccion = nueva.id_direccion;
            }

            await t.commit();
            return { id_direccion, direccion: direccionTxt, link_maps: linkTxt };
        } catch (err) {
            await t.rollback();
            throw err;
        }
    }

    async updateCotizacion(id_empleado, cotizacion) {
        const empleado = await this.getById(id_empleado);

        if (typeof cotizacion !== "boolean") {
            throw new Error("El campo cotizacion debe ser booleano");
        }

        return await empleado.update({ cotizacion });
    }

    async updateSucursal(id_empleado, id_sucursal) {
        if (!id_sucursal) throw new Error("El id_sucursal es obligatorio");

        const empleado = await this.getById(id_empleado);

        const sucursal = await Sucursal.findByPk(id_sucursal);
        if (!sucursal) throw new Error("Sucursal no encontrada");

        await empleado.update({ id_sucursal });
        return empleado;
    }

    async createEmpleadoCompleto(data) {
        const t = await sequelize.transaction();

        try {
            const { funciones, id_jornada, direccion, link_maps, ...datosEmpleado } = data;

            // ── Validaciones previas ──────────────────────────────────────
            const sucursal = await Sucursal.findByPk(datosEmpleado.id_sucursal, { transaction: t });
            if (!sucursal) throw new Error("Sucursal no existe");

            if (!Array.isArray(funciones) || funciones.length === 0) {
                throw new Error("El empleado debe tener al menos una función asignada");
            }

            if (!id_jornada) {
                throw new Error("La jornada es obligatoria");
            }

            // ── Dirección (opcional): crear Direccion si viene info ───────
            let id_direccion = null;
            const direccionTxt = (direccion ?? "").trim() || null;
            const linkTxt      = (link_maps ?? "").trim() || null;
            if (direccionTxt || linkTxt) {
                const nuevaDir = await Direccion.create(
                    { direccion: direccionTxt, link_maps: linkTxt },
                    { transaction: t }
                );
                id_direccion = nuevaDir.id_direccion;
            }

            // ── Crear empleado ────────────────────────────────────────────
            const empleado = await Empleado.create(
                { ...datosEmpleado, id_direccion },
                { transaction: t }
            );

            // ── Funciones ─────────────────────────────────────────────────
            const funcionesUnicas = [...new Set(funciones)];
            const funcionesDB = await Funcion.findAll({
                where: { id_funcion: funcionesUnicas },
                attributes: ["id_funcion"],
                transaction: t,
            });

            const idsValidos   = funcionesDB.map((f) => f.id_funcion);
            const idsInvalidos = funcionesUnicas.filter((id) => !idsValidos.includes(id));
            if (idsInvalidos.length > 0) {
                throw new Error(`Funciones no existen: ${idsInvalidos.join(", ")}`);
            }

            await DetalleFuncion.bulkCreate(
                idsValidos.map((id_funcion) => ({
                    id_empleado: empleado.id_empleado,
                    id_funcion,
                    registro: new Date(),
                })),
                { transaction: t }
            );

            // ── Jornada ───────────────────────────────────────────────────
            await DetalleJornada.create(
                {
                    id_empleado: empleado.id_empleado,
                    id_jornada,
                    registro: new Date(),
                },
                { transaction: t }
            );

            // ── Disponibilidad inicial: siempre DISPONIBLE ────────────────
            await HistorialDisponibilidad.create(
                {
                    id_empleado:            empleado.id_empleado,
                    id_tipo_disponibilidad: 1,
                    registro:               new Date().toISOString().split("T")[0],
                    fecha_inicio:           null,
                    fecha_termino:          null,
                },
                { transaction: t }
            );

            await t.commit();
            return await this.getById(empleado.id_empleado);

        } catch (error) {
            await t.rollback();
            throw error;
        }
    }

    async getCumpleaniosMes(mes) {
        if (!mes || mes < 1 || mes > 12) throw new Error("Mes inválido");

        const empleados = await Empleado.findAll({
            attributes: ["id_empleado", "nombre", "ap_paterno", "ap_materno", "nacimiento"],
            where: { nacimiento: { [Op.ne]: null } },
        });

        const resultado = empleados
            .filter((emp) => {
                const raw = emp.getDataValue("nacimiento");
                if (!raw) return false;
                return (new Date(raw).getUTCMonth() + 1) === mes;
            })
            .map((emp) => {
                const raw = emp.getDataValue("nacimiento");
                const fecha = new Date(raw);
                const dd = String(fecha.getUTCDate()).padStart(2, "0");
                const mm = String(fecha.getUTCMonth() + 1).padStart(2, "0");

                let nombre = `${emp.nombre} ${emp.ap_paterno}`;
                if (emp.ap_materno) nombre += ` ${emp.ap_materno.charAt(0)}.`;

                return {
                    id_empleado: emp.id_empleado,
                    nombre,
                    fecha_nacimiento: `${dd}/${mm}`,
                };
            })
            .sort((a, b) => {
                const [da] = a.fecha_nacimiento.split("/");
                const [db] = b.fecha_nacimiento.split("/");
                return parseInt(da) - parseInt(db);
            });

        return resultado;
    }

    async getEmpleadoFiltroTurno({ id_sucursal, id_funcion } = {}) {
        const whereEmpleado = {};
        if (id_sucursal) whereEmpleado.id_sucursal = id_sucursal;

        const include = [];

        include.push({
            model: HistorialDisponibilidad,
            required: true,
            where: { id_tipo_disponibilidad: 1 },
            attributes: [],
        });

        if (id_funcion) {
            include.push({
                model: DetalleFuncion,
                required: true,
                where: { id_funcion },
                attributes: [],
            });
        }

        const empleados = await Empleado.findAll({
            attributes: ["id_empleado", "nombre", "ap_paterno"],
            where: whereEmpleado,
            include,
            order: [["nombre", "ASC"]],
        });

        return empleados.map((e) => ({
            id_empleado: e.id_empleado,
            nombre: `${e.nombre} ${e.ap_paterno}`,
        }));
    }

    async updateLocalCard(id_empleado, { id_sucursal, cotizacion, arreglo_funciones, id_jornada }) {
        const empleado = await this.getById(id_empleado);

        await empleado.update({ id_sucursal, cotizacion });

        if (!arreglo_funciones || arreglo_funciones.length === 0) {
            throw new Error("El empleado debe tener al menos una función asignada");
        }

        const registro = new Date();

        const funcionesActuales = await DetalleFuncion.findAll({ where: { id_empleado } });

        const idsActuales = funcionesActuales.map((f) => f.id_funcion);
        const idsNuevas   = arreglo_funciones.map(Number);

        const idsEliminar = idsActuales.filter((id) => !idsNuevas.includes(id));
        if (idsEliminar.length > 0) {
            await DetalleFuncion.destroy({ where: { id_empleado, id_funcion: idsEliminar } });
        }

        const idsAgregar = idsNuevas.filter((id) => !idsActuales.includes(id));
        for (const id_funcion of idsAgregar) {
            await DetalleFuncion.create({ id_empleado, id_funcion, registro });
        }

        if (id_jornada !== undefined && id_jornada !== null) {
            const jornadaActual = await DetalleJornada.findOne({
                where: { id_empleado },
                order: [["registro", "DESC"]],
            });

            const jornadaCambio =
                !jornadaActual || jornadaActual.id_jornada !== Number(id_jornada);

            if (jornadaCambio) {
                if (jornadaActual) {
                    const hoy      = new Date();
                    const regAntes = new Date(jornadaActual.registro);

                    const diffMeses =
                        (hoy.getFullYear() - regAntes.getFullYear()) * 12 +
                        (hoy.getMonth() - regAntes.getMonth());

                    if (diffMeses < 1) {
                        throw new Error(
                            "No se puede cambiar la jornada hasta que haya pasado al menos un mes desde el último cambio"
                        );
                    }
                }

                await DetalleJornada.create({ id_empleado, id_jornada, registro });
            }
        }

        return { message: "Datos de local actualizados correctamente" };
    }
}
</file>

<file path="genesis-app-web/src/utils/apis/api-app/post.js">
// src/utils/apis/api-app/post.js
import { URL, KEY , getAuthHeaders, handleResponse } from './helper.js';

/* ===============================
   POST SYNC FUNCIONES EMPLEADO
================================ */
export const postFuncionesEmpleado = async (id_empleado, funciones) => {
  try {
    const response = await fetch(`${URL}/detalle-funcion/sync`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify({
        id_empleado,
        funciones
      })
    });

    return await handleResponse(response, "Error al sincronizar funciones");

  } catch (error) {
    console.error("❌ Error en postFuncionesEmpleado:", error);
    throw error;
  }
};

export const postHistorialDisponibilidad = async (
  id_empleado,
  id_tipo_disponibilidad,
  fecha_inicio,
  fecha_termino
) => {
  try {
    const body = {
      id_empleado,
      id_tipo_disponibilidad
    };

    if (fecha_inicio) body.fecha_inicio = fecha_inicio;
    if (fecha_termino) body.fecha_termino = fecha_termino;

    const response = await fetch(`${URL}/historial-disponibilidad/`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(body)
    });

    return await handleResponse(response, "Error al registrar disponibilidad");

  } catch (error) {
    console.error("❌ Error en postHistorialDisponibilidad:", error.message);
    throw error;
  }
};

export const postEmpleadoCompleto = async (empleadoData) => {
  try {
    const response = await fetch(`${URL}/empleado/`, {
      method: "POST",
      headers: getAuthHeaders(), // 👈 usar getAuthHeaders en lugar de hardcodear
      body: JSON.stringify(empleadoData),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || error.msg || "Error al crear empleado");
    }

    return await response.json();
  } catch (error) {
    console.error("Error en postEmpleadoCompleto:", error.message);
    throw error;
  }
};

export const postHorario = async (data) => {
  try {
    const response = await fetch(`${URL}/horario`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });

    return await handleResponse(response, "Error al crear horario");

  } catch (error) {
    console.error("❌ Error en postHorario:", error);
    throw error;
  }
};

export const postHorasLibro = async (data) => {
  try {
    const response = await fetch(`${URL}/horas-libro`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    return await handleResponse(response, "Error al crear horas libro");
  } catch (error) {
    console.error("❌ Error en postHorasLibro:", error);
    throw error;
  }
};

export const postSucursal = async (data) => {
  try {
    const response = await fetch(`${URL}/sucursal`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return await handleResponse(response, "Error al crear sucursal");
  } catch (error) {
    console.error("❌ Error en postSucursal:", error);
    throw error;
  }
};

export const postCuentaAdmin = async (data) => {
  try {
    const response = await fetch(`${URL}/cuenta/admin`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return await handleResponse(response, "Error al crear cuenta");
  } catch (error) {
    console.error("❌ Error en postCuentaAdmin:", error);
    throw error;
  }
};

export const createNombreHuellero = async (data) => {
  try {
    const response = await fetch(`${URL}/nombre-huellero/`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return await handleResponse(response, "Error al crear nombre huellero");
  } catch (error) {
    console.error("❌ Error en createNombreHuellero:", error);
    throw error;
  }
};

export const postImportarRegistrosHuellero = async (json, id_sucursal, confirmar_reemplazo = false) => {
  try {
    const body = { json, id_sucursal, confirmar_reemplazo };

    const response = await fetch(`${URL}/registro-huellero/importar`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(body),
    });

    // 409 = requiere confirmación: NO es error, devolvemos la info al caller
    if (response.status === 409) {
      return await response.json();
    }

    return await handleResponse(response, "Error al importar registros del huellero");
  } catch (error) {
    console.error("❌ Error en postImportarRegistrosHuellero:", error.message);
    throw error;
  }
};

export const postLoginSolicitar = async (mail) => {
  const response = await fetch(`${URL}/cuenta/login/solicitar`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": KEY,
    },
    body: JSON.stringify({ mail }),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || "No se pudo enviar el código");
  }

  return await response.json();
};

export const postLoginVerificar = async (mail, codigo) => {
  const response = await fetch(`${URL}/cuenta/login/verificar`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": KEY,
    },
    body: JSON.stringify({ mail, codigo }),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || "Código inválido");
  }

  const data = await response.json();

  localStorage.setItem("token", data.token);
  localStorage.setItem("usuario", JSON.stringify(data.usuario));

  return data;
};

export const postReglasTurno = async (id_sucursal, id_tipo_turno, reglas) => {
  try {
    const response = await fetch(`${URL}/regla-turno`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify({ id_sucursal, id_tipo_turno, reglas })
    });
    return await handleResponse(response, "Error al crear reglas de turno");
  } catch (error) {
    console.error("❌ Error en postReglasTurno:", error);
    throw error;
  }
};
</file>

<file path="genesis-app-web/src/components/empleados/LocalCard.jsx">
// src/components/empleados/LocalCard.jsx
import React, { useState, useEffect } from "react";
import BadgeFuncion from "../BadgeFuncion";
import AddSelectCircle from "../AddSelectCircle";
import ToggleSwitch from "../ToggleSwitch";
import Alerts from "../Alerts.jsx";
import { putLocalCard } from "../../utils/apis/api-app/put.js";

// 👆 putCotizacion, putActualizarSucursalEmpleado, postFuncionesEmpleado eliminados
//    todo se manda en una sola llamada con putLocalCard

const LocalCard = ({ empleado, sucursales = [], funciones = [], jornadas = [], modoFormulario = false, onChange, onSucursalChange }) => {
  const [editando, setEditando] = useState(modoFormulario);
  const [alerta, setAlerta] = useState(null);

  const [formData, setFormData] = useState({
    cotizacion:    empleado.cotizacion || false,
    funciones_ids: empleado.DetalleFuncions?.map((f) => f.Funcion.id_funcion) || [],
    id_sucursal:   modoFormulario ? null : empleado.id_sucursal ?? null,
    id_jornada:    empleado.id_jornada ?? null,
  });

  useEffect(() => {
    setFormData({
      cotizacion:    empleado.cotizacion || false,
      funciones_ids: empleado.DetalleFuncions
        ? empleado.DetalleFuncions.map((f) => f.Funcion.id_funcion)
        : empleado.funciones_ids || [],
      id_sucursal:   empleado.id_sucursal ?? null,
      id_jornada:    empleado.id_jornada ?? null,
    });
  }, [empleado, modoFormulario]);

  useEffect(() => {
    if (!modoFormulario) setEditando(false);
  }, [empleado?.id_empleado, modoFormulario]);

  /* =========================
     HELPERS
  ========================= */
  const funcionesEmpleado = funciones.filter((f) =>
    formData.funciones_ids.includes(f.id_funcion)
  );

  const funcionesDisponibles = funciones.filter(
    (f) => !formData.funciones_ids.includes(f.id_funcion)
  );

  const jornadaActual = jornadas.find((j) => j.id_jornada === formData.id_jornada);

  // 🔹 Ya no hay syncFunciones — las funciones se guardan solo al presionar Guardar

  const agregarFuncion = (id) => {
    const nuevasFunciones = [...formData.funciones_ids, Number(id)];
    setFormData((prev) => ({ ...prev, funciones_ids: nuevasFunciones }));
    if (modoFormulario && onChange) onChange("funciones_ids", nuevasFunciones);
  };

  const eliminarFuncion = (id) => {
    const nuevasFunciones = formData.funciones_ids.filter((f) => f !== id);
    setFormData((prev) => ({ ...prev, funciones_ids: nuevasFunciones }));
    if (modoFormulario && onChange) onChange("funciones_ids", nuevasFunciones);
  };

  const handleGuardar = async () => {
    if (modoFormulario) return;

    console.log("📦 Enviando:", {         // 👈
      id_sucursal: Number(formData.id_sucursal),
      cotizacion: formData.cotizacion,
      arreglo_funciones: formData.funciones_ids,
      id_jornada: formData.id_jornada,
    });

    if (!formData.id_sucursal) {
      setAlerta({ tipo: "danger", mensaje: "Debe seleccionar una sucursal" });
      return;
    }
    // Validación mínimo una función
    if (formData.funciones_ids.length === 0) {
      setAlerta({ tipo: "danger", mensaje: "El empleado debe tener al menos una función asignada" });
      return;
    }

    try {
      await putLocalCard(empleado.id_empleado, {
        id_sucursal:      Number(formData.id_sucursal),
        cotizacion:       formData.cotizacion,
        arreglo_funciones: formData.funciones_ids,
        id_jornada:       formData.id_jornada,
      });

      setAlerta({ tipo: "success", mensaje: "Datos de local guardados correctamente" });
      setEditando(false);
    } catch (error) {
      setAlerta({ tipo: "danger", mensaje: error.message });
    }
  };

  const handleCancelar = () => {
    setFormData({
      cotizacion:    empleado.cotizacion || false,
      funciones_ids: empleado.DetalleFuncions?.map((f) => f.Funcion.id_funcion) || [],
      id_sucursal:   modoFormulario ? null : empleado.id_sucursal ?? null,
      id_jornada:    empleado.id_jornada ?? null,
    });
    setEditando(false);
    setAlerta(null);
  };

  /* =========================
     RENDER
  ========================= */
  return (
    <div className="card shadow-sm mb-4">
      {alerta && (
        <Alerts tipo={alerta.tipo} mensaje={alerta.mensaje} onClose={() => setAlerta(null)} />
      )}

      <div className="card-header d-flex justify-content-between align-items-center">
        <span className="fw-bold">
          <i className="bi bi-building me-2"></i> Datos de Local
        </span>

        {!modoFormulario && (
          !editando ? (
            <button className="btn btn-outline-warning btn-sm" onClick={() => setEditando(true)}>
              <i className="bi bi-pencil me-1"></i> Editar
            </button>
          ) : (
            <div>
              <button className="btn btn-outline-secondary btn-sm me-2" onClick={handleCancelar}>
                <i className="bi bi-x-circle me-1"></i> Cancelar
              </button>
              <button className="btn btn-outline-success btn-sm" onClick={handleGuardar}>
                <i className="bi bi-save me-1"></i> Guardar
              </button>
            </div>
          )
        )}
      </div>

      <div className="card-body">
        {/* ====== FILA 1: SUCURSAL + COTIZACIÓN ====== */}
        <div className="row mb-3">
          <div className="col-md-6">
            <strong>Sucursal:</strong>
            {editando ? (
              <>
                <span className="text-danger">*</span>
                <select
                  className="form-select form-select-sm mt-1"
                  value={formData.id_sucursal ?? ""}
                  onChange={(e) => {
                    const id = e.target.value === "" ? null : Number(e.target.value);
                    setFormData((prev) => ({ ...prev, id_sucursal: id }));
                    if (modoFormulario && onSucursalChange && id !== null) onSucursalChange(id);
                  }}
                >
                  {modoFormulario && <option value="">Seleccione sucursal</option>}
                  {sucursales.map((s) => (
                    <option key={s.id_sucursal} value={s.id_sucursal}>
                      {s.nombre}
                    </option>
                  ))}
                </select>
              </>
            ) : (
              <div className="mt-1">
                {sucursales.find((s) => s.id_sucursal === formData.id_sucursal)?.nombre || "—"}
              </div>
            )}
          </div>

          <div className="col-md-6">
            <strong>Cotización:</strong>
            <div className="mt-1">
              {editando ? (
                <ToggleSwitch
                  checked={formData.cotizacion}
                  onChange={(value) => {
                    setFormData((prev) => ({ ...prev, cotizacion: value }));
                    if (modoFormulario && onChange) onChange("cotizacion", value);
                  }}
                />
              ) : (
                <span>{formData.cotizacion ? "Sí" : "No"}</span>
              )}
            </div>
          </div>
        </div>

        <hr />

        {/* ====== FILA 2: JORNADA ====== */}
        <div className="mb-3">
          <strong>Jornada:</strong>
          {modoFormulario && <span className="text-danger">*</span>}
          {editando ? (
            <div className="d-flex flex-wrap gap-2 mt-2">
              {jornadas.map((j) => {
                const seleccionada = formData.id_jornada === j.id_jornada;
                return (
                  <button
                    key={j.id_jornada}
                    type="button"
                    className={`btn btn-sm ${seleccionada ? "btn-primary" : "btn-outline-secondary"}`}
                    onClick={() => {
                      setFormData((prev) => ({ ...prev, id_jornada: j.id_jornada }));
                      if (modoFormulario && onChange) onChange("id_jornada", j.id_jornada);
                    }}
                  >
                    {j.texto}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="mt-1">
              {jornadaActual ? (
                <span className="badge bg-secondary fs-6">{jornadaActual.texto}</span>
              ) : (
                <span className="text-muted">—</span>
              )}
            </div>
          )}
        </div>

        <hr />

        {/* ====== FILA 3: FUNCIONES ====== */}
        <div>
          <strong>Funciones:</strong>
          {modoFormulario && <span className="text-danger">*</span>}
          {!editando ? (
            funcionesEmpleado.length > 0 ? (
              <div className="d-flex flex-wrap gap-2 mt-2">
                {funcionesEmpleado.map((f) => (
                  <BadgeFuncion key={f.id_funcion} nombre={f.nombre} color={f.Color?.codigo_css} />
                ))}
              </div>
            ) : (
              <p className="text-muted small mt-1">No tiene funciones asignadas.</p>
            )
          ) : (
            <div className="d-flex flex-wrap gap-2 mt-2">
              {funcionesEmpleado.map((f) => (
                <span
                  key={f.id_funcion}
                  className="badge d-flex align-items-center gap-1"
                  style={{ backgroundColor: f.Color?.codigo_css || "#6c757d" }}
                >
                  {f.nombre}
                  <i
                    className="bi bi-x ms-1"
                    style={{ cursor: "pointer" }}
                    onClick={() => eliminarFuncion(f.id_funcion)}
                  ></i>
                </span>
              ))}

              {funcionesDisponibles.length > 0 && (
                <AddSelectCircle
                  options={funcionesDisponibles.map((f) => ({
                    value: f.id_funcion,
                    label: f.nombre,
                  }))}
                  onSelect={agregarFuncion}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LocalCard;
</file>

<file path="genesis-api-app/server.js">
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit, { ipKeyGenerator } from "express-rate-limit";

import { sequelize } from "./config/database.js";
import { checkApiKey } from './middleware/key.js';
import { authenticateToken } from "./middleware/auth.js";
import { authorizeRoles } from "./middleware/roles.js";

import detalleFuncionRoutes from "./routes/detalle_funcion.routes.js";
import empleadoRoutes from "./routes/empleado.routes.js";
import funcionRoutes from "./routes/funcion.routes.js";
import historialDisponibilidadRoutes from "./routes/historial_disponibilidad.routes.js";
import sucursalRoutes from "./routes/sucursal.routes.js";
import tipoDisponibilidadRoutes from "./routes/tipo_disponibilidad.routes.js";
import cuentaRoutes from "./routes/cuenta.routes.js";
import tipoTurnoRoutes from "./routes/tipo_turno.routes.js";
import horarioRoutes from "./routes/horario.routes.js";
import horasLibroRoutes from "./routes/horas_libro.routes.js";
import comboRoutes from "./routes/combo.routes.js";
import nombreHuelleroRoutes from "./routes/nombre_huellero.routes.js";
import registroHuelleroRoutes from "./routes/registro_huellero.routes.js";
import cobroRoutes from "./routes/cobro.routes.js";
import reglaTurnoRoutes from "./routes/regla_turno.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";

import "./models/index.js";

dotenv.config();
const app = express();

// Confiar en el proxy (Passenger / Bluehosting) para leer la IP real del cliente.
// Necesario para que express-rate-limit y los logs vean la IP correcta y no la del proxy.
app.set("trust proxy", 1);

// Seguridad básica
app.disable("x-powered-by");
app.use(
  helmet({
    contentSecurityPolicy: false, // si usas frontend separado
    crossOriginEmbedderPolicy: false
  })
);
app.use(morgan("combined"));

// ── Rate Limiters ──────────────────────────────────────────────
// Preflight de CORS no consume cupo
const skipPreflight = (req) => req.method === "OPTIONS";

// 1. Anti fuerza bruta de login.
//    10 intentos FALLIDOS / 15 min por IP. Los logins exitosos no cuentan.
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  skipSuccessfulRequests: true,
  skip: skipPreflight,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Demasiados intentos de inicio de sesión. Intenta más tarde." }
});

// 2. Rate limit para usuarios autenticados, identificado por id_cuenta del JWT.
//    Cada usuario tiene su propio cupo (no bloquea por compartir IP en NAT).
//    Debe montarse DESPUÉS de authenticateToken para que req.user exista.
const authedLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 1500,
  keyGenerator: (req) =>
    req.user?.id
      ? `user:${req.user.id}`
      : `ip:${ipKeyGenerator(req.ip)}`,
  skip: skipPreflight,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Demasiadas solicitudes. Espera unos minutos." }
});

// 3. Red de seguridad global anti-abuso anónimo.
//    Suficientemente alto para no estorbar a varios usuarios reales detrás del mismo NAT.
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5000,
  skip: skipPreflight,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Demasiadas solicitudes desde tu red. Intenta más tarde." }
});

app.use(globalLimiter);

// CORS seguro
const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(",").map(o => o.trim()) || [];

app.use(cors({
  origin: function (origin, callback) {

    if (!origin) return callback(null, true);

    try {
      const requestOrigin = new URL(origin).origin;

      const isAllowed = allowedOrigins.some(allowed => {
        return new URL(allowed).origin === requestOrigin;
      });

      if (isAllowed) {
        return callback(null, true);
      }

      return callback(new Error("CORS no permitido"));
    } catch (err) {
      return callback(new Error("Origin inválido"));
    }
  },
  credentials: true
}));

// JSON seguro
app.use(express.json({ limit: "10mb" }));

// DB
sequelize.authenticate()
  .then(() => console.log("✅ DB conectada"))
  .catch(err => console.error("❌ Error DB:", err));

// ── Rutas autenticadas ─────────────────────────────────────────
// Cadena: checkApiKey → authenticateToken → authedLimiter (por usuario) → router
app.use("/detalle-funcion",          checkApiKey, authenticateToken, authedLimiter, detalleFuncionRoutes);
app.use("/empleado",                 checkApiKey, authenticateToken, authedLimiter, empleadoRoutes);
app.use("/funcion",                  checkApiKey, authenticateToken, authedLimiter, funcionRoutes);
app.use("/historial-disponibilidad", checkApiKey, authenticateToken, authedLimiter, historialDisponibilidadRoutes);
app.use("/tipo-disponibilidad",      checkApiKey, authenticateToken, authedLimiter, tipoDisponibilidadRoutes);
app.use("/sucursal",                 checkApiKey, authenticateToken, authedLimiter, sucursalRoutes);
app.use("/tipo-turno",               checkApiKey, authenticateToken, authedLimiter, tipoTurnoRoutes);
app.use("/horario",                  checkApiKey, authenticateToken, authedLimiter, horarioRoutes);
app.use("/horas-libro",              checkApiKey, authenticateToken, authedLimiter, horasLibroRoutes);
app.use("/combo",                    checkApiKey, authenticateToken, authedLimiter, comboRoutes);
app.use("/nombre-huellero",          checkApiKey, authenticateToken, authedLimiter, nombreHuelleroRoutes);
app.use("/registro-huellero",        checkApiKey, authenticateToken, authedLimiter, registroHuelleroRoutes);
app.use("/cobro",                     checkApiKey, authenticateToken, authedLimiter, cobroRoutes);
app.use("/regla-turno",              checkApiKey, authenticateToken, authedLimiter, reglaTurnoRoutes);
app.use("/dashboard",               checkApiKey, authenticateToken, authedLimiter, dashboardRoutes);
// ── Rutas de cuenta (con login limiter específico) ─────────────
// El loginLimiter va antes para que /cuenta/login tenga cupo estricto propio.
app.use("/cuenta/login", loginLimiter);
app.use("/cuenta", checkApiKey, cuentaRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Error interno" });
});

const PORT = process.env.PORT || 3003;
app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));
</file>

<file path="genesis-app-web/src/App.jsx">
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { isTokenExpired } from "./utils/auth/isTokenExpired";

import Login from './pages/Login';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import SeleccionarSucursal from './pages/SeleccionarSucursal';
import Empleados from './pages/Empleados';
import FormularioEmpleado from './pages/FormularioEmpleado';
import CalendarioMes from './pages/CalendarioMes';
import TurnosDia from './pages/TurnosDia';
import SeleccionarSemana from './pages/SeleccionarSemana';
import VerHorarios from './pages/VerHorarios';
import ProtectedRoute from "./components/ProtectedRoute";
import GestionSucursales from "./pages/GestionSucursales";
import GestionCuentas from "./pages/GestionCuentas";
import MiCuenta from "./pages/MiCuenta";
import ImportarRegistros from "./pages/ImportarRegistros";
import Cobros from "./pages/Cobros";
import AdministrarReglasTurnos from "./pages/AdministrarReglasTurnos";

import "leaflet/dist/leaflet.css";

function AppContent() {
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      const token = localStorage.getItem("token");

      if (token && isTokenExpired(token)) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
      }
    }, 30000); // revisa cada 30s

    return () => clearInterval(interval);
  }, [navigate]);

  const location = useLocation();

  const hideNavbar = location.pathname === "/login";

  return (
    <>
      {!hideNavbar && (
        <Navbar />
      )}

      <div className="container mt-5">
        <Routes>

          {/* Pública */}
          <Route path="/login" element={<Login />} />

          {/* Privadas */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />

          <Route
            path="/crear+horarios"
            element={
              <ProtectedRoute>
                <SeleccionarSucursal modo="crear" />
              </ProtectedRoute>
            }
          />

          <Route
            path="/crear+horarios/:sucursal"
            element={
              <ProtectedRoute>
                <CalendarioMes modo="crear" />
              </ProtectedRoute>
            }
          />

          <Route
            path="/crear+horarios/:sucursal/turnos/:fecha"
            element={
              <ProtectedRoute>
                <TurnosDia />
              </ProtectedRoute>
            }
          />

          <Route
            path="/horas+libro"
            element={
              <ProtectedRoute>
                <SeleccionarSucursal modo="libro" />
              </ProtectedRoute>
            }
          />

          <Route
            path="/empleados"
            element={
              <ProtectedRoute>
                <Empleados />
              </ProtectedRoute>
            }
          />

          <Route
            path="/formulario_empleado"
            element={
              <ProtectedRoute>
                <FormularioEmpleado />
              </ProtectedRoute>
            }
          />

          <Route
            path="/ver+horarios"
            element={
              <ProtectedRoute>
                <SeleccionarSemana />
              </ProtectedRoute>
            }
          />

          <Route
            path="/ver+horarios/:rango"
            element={
              <ProtectedRoute>
                <VerHorarios />
              </ProtectedRoute>
            }
          />

          <Route
            path="/horas+libro/:sucursal"
            element={
              <ProtectedRoute>
                <CalendarioMes modo="libro" />
              </ProtectedRoute>
            }
          />

          {/* 🔐 Solo Admin (rol 1) */}
          <Route
            path="/sucursales"
            element={
              <ProtectedRoute roles={[1]}>
                <GestionSucursales />
              </ProtectedRoute>
            }
          />

          <Route
            path="/cuentas"
            element={
              <ProtectedRoute roles={[1]}>
                <GestionCuentas />
              </ProtectedRoute>
            }
          />

          <Route
            path="/cobros"
            element={
              <ProtectedRoute>
                <Cobros />
              </ProtectedRoute>
            }
          />


          <Route
            path="/mi-cuenta"
            element={
              <ProtectedRoute>
                <MiCuenta />
              </ProtectedRoute>
            }
          />

          <Route
            path="/registrar+horas+huellero"
            element={
              <ProtectedRoute>
                <SeleccionarSucursal modo="huellero" />
              </ProtectedRoute>
            }
          />

          <Route
            path="/registrar+horas+huellero/:sucursal"
            element={
              <ProtectedRoute>
                <ImportarRegistros />
              </ProtectedRoute>
            }
          />

          <Route 
            path="/reglas-turno" 
            element={
              <ProtectedRoute>
                <SeleccionarSucursal modo="reglas" />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/reglas-turno/:nombreSucursal" 
            element={
              <ProtectedRoute>
                <AdministrarReglasTurnos />
              </ProtectedRoute>
            } 
          />

        </Routes>
      </div>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
</file>

<file path="genesis-app-web/src/utils/apis/api-app/get.js">
// src/utils/apis/api-app/get.js
import { URL, KEY , getAuthHeaders, handleResponse } from './helper.js';

/* ===============================
   GET LISTA SUCURSALES
================================ */
export const getSucursalesByCuenta = async () => {
  try {
    const response = await fetch(`${URL}/sucursal`, {
      headers: getAuthHeaders()
    });

    return await handleResponse(response, "Error al obtener sucursales");

  } catch (error) {
    console.error("❌ Error en getSucursalesByCuenta:", error);
    return [];
  }
};


/* ===============================
   GET DETALLE EMPLEADOS
================================ */
export const getDetalleEmpleados = async () => {
  try {
    const response = await fetch(`${URL}/empleado/detalle`, {
      headers: getAuthHeaders(),
    });
    return await handleResponse(response, "Error al obtener empleados");
  } catch (error) {
    console.error("❌ Error en getDetalleEmpleados:", error);
    return [];
  }
};

/* ===============================
   GET FUNCIONES
================================ */
export const getFunciones = async () => {
  try {
    const response = await fetch(`${URL}/funcion/`, {
      headers: getAuthHeaders()
    });

    return await handleResponse(response, "Error al obtener funciones");

  } catch (error) {
    console.error("❌ Error en getFunciones:", error);
    return [];
  }
};

export const getDisponibilidades = async () => {
  try {
    const response = await fetch(`${URL}/tipo-disponibilidad/`, {
      headers: getAuthHeaders()
    });

    return await handleResponse(response, "Error al obtener tipo de disponibilidades");

  } catch (error) {
    console.error("❌ Error en getDisponibilidades:", error);
    return [];
  }
};

export const getDisponibilidadEmpleadoPorFecha = async (id_empleado, fecha) => {
  try {
    const response = await fetch(
      `${URL}/historial-disponibilidad/disponibilidad/${id_empleado}/${fecha}`,
      {
        headers: getAuthHeaders()
      }
    );

    return await handleResponse(response, "Error al obtener disponibilidad del empleado para la fecha indicada");

  } catch (error) {
    console.error("❌ Error en getDisponibilidadEmpleadoPorFecha:", error);
    return null;
  }
};

export const getCumpleaniosMes = async (mes) => {
  try {
    const response = await fetch(`${URL}/empleado/cumpleanios/${mes}`, {
      headers: getAuthHeaders()
    });

    return await handleResponse(response, "Error al obtener cumpleaños");

  } catch (error) {
    console.error("❌ Error en getCumpleaniosMes:", error);
    return [];
  }
};

export const getListaSucursales = async () => {
  try {
    const response = await fetch(`${URL}/sucursal/lista/`, {
      headers: getAuthHeaders()
    });

    return await handleResponse(response, "Error al obtener sucursales");

  } catch (error) {
    console.error("❌ Error en getListaSucursales:", error);
    return [];
  }
};

export const getTipoTurno = async () => {
  try {
    const response = await fetch(`${URL}/tipo-turno/`, {
      headers: getAuthHeaders()
    });

    return await handleResponse(response, "Error al obtener tipos turno");

  } catch (error) {
    console.error("❌ Error en getTipoTurno:", error);
    return [];
  }
};

export const getEmpleadoFiltroTurno = async ({ id_sucursal, id_funcion } = {}) => {
  try {
    const params = new URLSearchParams();
    if (id_sucursal) params.append("id_sucursal", id_sucursal);
    if (id_funcion)  params.append("id_funcion",  id_funcion);

    const query = params.toString() ? `?${params.toString()}` : "";

    const response = await fetch(`${URL}/empleado/filtro-turno${query}`, {
      headers: getAuthHeaders()
    });

    return await handleResponse(response, "Error al obtener empleados para el turno");

  } catch (error) {
    console.error("❌ Error en getEmpleadoFiltroTurno:", error);
    return [];
  }
};

export const getHorariosPorFiltro = async (id_sucursal, fecha) => {
  try {
    const params = new URLSearchParams({ id_sucursal, fecha });

    const response = await fetch(`${URL}/horario?${params.toString()}`, {
      headers: getAuthHeaders()
    });

    return await handleResponse(response, "Error al obtener horarios");

  } catch (error) {
    console.error("❌ Error en getHorariosPorFiltro:", error);
    return [];
  }
};

export const getHorariosSemana = async (fecha_inicio, fecha_fin) => {
  try {
    const params = new URLSearchParams({ fecha_inicio, fecha_fin });
    const response = await fetch(`${URL}/horario/semana?${params.toString()}`, {
      headers: getAuthHeaders()
    });
    return await handleResponse(response, "Error al obtener horarios de la semana");
  } catch (error) {
    console.error("❌ Error en getHorariosSemana:", error);
    return [];
  }
};

export const getHorariosEmpleadoFecha = async (id_empleado, fecha) => {
  try {
    const params = new URLSearchParams({ id_empleado, fecha });
    const response = await fetch(`${URL}/horario/empleado-fecha?${params.toString()}`, {
      headers: getAuthHeaders()
    });
    return await handleResponse(response, "Error al obtener horarios del empleado");
  } catch (error) {
    console.error("❌ Error en getHorariosEmpleadoFecha:", error);
    return [];
  }
};

export const getHorasLibro = async (mes_inicio, anio_inicio, mes_fin, anio_fin) => {
  try {
    const params = new URLSearchParams({ mes_inicio, anio_inicio, mes_fin, anio_fin });
    const response = await fetch(`${URL}/horas-libro?${params.toString()}`, {
      headers: getAuthHeaders()
    });
    return await handleResponse(response, "Error al obtener horas libro");
  } catch (error) {
    console.error("❌ Error en getHorasLibro:", error);
    return [];
  }
};

export const getCombosEmpleados = async () => {
  try {
    const response = await fetch(`${URL}/combo/pantalla-empleados`, {
      headers: getAuthHeaders()
    });

    return await handleResponse(response, "Error al obtener combos para la pantalla de empleados");

  } catch (error) {
    console.error("❌ Error en getCombosEmpleados:", error);
    return [];
  }
};

export const getSucursalesByLocal = async () => {
  try {
    const response = await fetch(`${URL}/sucursal/por-local`, {
      headers: getAuthHeaders(),
    });
    return await handleResponse(response, "Error al obtener sucursales del local");
  } catch (error) {
    console.error("❌ Error en getSucursalesByLocal:", error);
    return null;
  }
};

export const getCuentasByLocal = async () => {
  try {
    const response = await fetch(`${URL}/cuenta`, {
      headers: getAuthHeaders(),
    });
    return await handleResponse(response, "Error al obtener cuentas");
  } catch (error) {
    console.error("❌ Error en getCuentasByLocal:", error);
    return null;
  }
};

export const getMiCuenta = async () => {
  try {
    const response = await fetch(`${URL}/cuenta/me`, { headers: getAuthHeaders() });
    return await handleResponse(response, "Error al obtener cuenta");
  } catch (error) {
    console.error("❌ Error en getMiCuenta:", error);
    throw error;
  }
};

export const getCobrosPendientes = async () => {
  try {
    const response = await fetch(`${URL}/cobro/pendientes`, {
      headers: getAuthHeaders(),
    });
    return await handleResponse(response, "Error al obtener cobros pendientes");
  } catch (error) {
    console.error("❌ Error en getCobrosPendientes:", error);
    return { cobros: [], cantidad: 0, total_deuda: 0 };
  }
};

export const getHistorialCobros = async ({ anio, estado } = {}) => {
  try {
    const params = new URLSearchParams();
    if (anio)   params.append("anio", anio);
    if (estado) params.append("estado", estado);
    const qs = params.toString();

    const response = await fetch(`${URL}/cobro/historial${qs ? `?${qs}` : ""}`, {
      headers: getAuthHeaders(),
    });
    return await handleResponse(response, "Error al obtener historial de cobros");
  } catch (error) {
    console.error("❌ Error en getHistorialCobros:", error);
    return [];
  }
};

export const getReglasBySucursal = async (id_sucursal) => {
  try {
    const response = await fetch(`${URL}/regla-turno/sucursal/${id_sucursal}`, {
      headers: getAuthHeaders()
    });
    return await handleResponse(response, "Error al obtener reglas de turno");
  } catch (error) {
    console.error("❌ Error en getReglasBySucursal:", error);
    return [];
  }
};

export const getRegistrosHuelleroPorRango = async (id_sucursal, desde, hasta) => {
  try {
    const params = new URLSearchParams({ id_sucursal, desde, hasta });
    const response = await fetch(`${URL}/registro-huellero/rango?${params}`, {
      method: "GET",
      headers: getAuthHeaders(),
    });
    return await handleResponse(response, "Error al obtener registros del huellero");
  } catch (error) {
    console.error("❌ Error en getRegistrosHuelleroPorRango:", error.message);
    throw error;
  }
};

export const getDashboard = async () => {
  try {
    const response = await fetch(`${URL}/dashboard`, { headers: getAuthHeaders() });
    return await handleResponse(response, "Error al obtener el dashboard");
  } catch (error) {
    console.error("❌ Error en getDashboard:", error);
    return null;
  }
};
</file>

</files>
