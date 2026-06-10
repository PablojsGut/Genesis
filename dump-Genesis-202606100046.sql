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
) ENGINE=InnoDB AUTO_INCREMENT=94 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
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
('Cuenta','LOGIN_OK','1',33,1,'2026-05-23 08:18:02',NULL,NULL),
('Cuenta','LOGIN_REQUEST','1',34,1,'2026-05-25 08:32:47',NULL,'{\"expira_en\":\"2026-05-25T08:37:41.961Z\"}'),
('Cuenta','LOGIN_OK','1',35,1,'2026-05-25 08:34:34',NULL,NULL),
('Cuenta','LOGIN_REQUEST','1',36,1,'2026-05-28 07:29:08',NULL,'{\"expira_en\":\"2026-05-28T07:34:02.629Z\"}'),
('Cuenta','LOGIN_FAIL','1',37,1,'2026-05-28 07:29:57',NULL,'{\"motivo\":\"El código ya fue utilizado. Solicita uno nuevo.\"}'),
('Cuenta','LOGIN_REQUEST','1',38,1,'2026-05-28 07:30:07',NULL,'{\"expira_en\":\"2026-05-28T07:35:01.846Z\"}'),
('Cuenta','LOGIN_REQUEST','1',39,1,'2026-05-28 07:32:56',NULL,'{\"expira_en\":\"2026-05-28T07:37:51.549Z\"}'),
('Cuenta','LOGIN_FAIL','1',40,1,'2026-05-28 07:33:39',NULL,'{\"motivo\":\"El código ya fue utilizado. Solicita uno nuevo.\"}'),
('Cuenta','LOGIN_FAIL','1',41,1,'2026-05-28 07:33:40',NULL,'{\"motivo\":\"El código ya fue utilizado. Solicita uno nuevo.\"}'),
('Cuenta','LOGIN_REQUEST','1',42,1,'2026-05-28 08:33:18',NULL,'{\"expira_en\":\"2026-05-28T08:38:12.154Z\"}'),
('Cuenta','LOGIN_FAIL','1',43,1,'2026-05-28 08:33:41',NULL,'{\"motivo\":\"Código incorrecto. Te quedan 2 intentos.\"}'),
('Cuenta','LOGIN_REQUEST','1',44,1,'2026-05-28 08:42:29',NULL,'{\"expira_en\":\"2026-05-28T08:47:23.858Z\"}'),
('Cuenta','LOGIN_FAIL','1',45,1,'2026-05-28 08:42:45',NULL,'{\"motivo\":\"Código incorrecto. Te quedan 2 intentos.\"}'),
('Cuenta','LOGIN_REQUEST','1',46,1,'2026-05-28 09:17:10',NULL,'{\"expira_en\":\"2026-05-28T09:22:04.353Z\"}'),
('Cuenta','LOGIN_FAIL','1',47,1,'2026-05-28 09:17:25',NULL,'{\"motivo\":\"Código incorrecto. Te quedan 2 intentos.\"}'),
('Cuenta','LOGIN_REQUEST','1',48,1,'2026-05-28 09:32:08',NULL,'{\"expira_en\":\"2026-05-28T09:37:03.408Z\"}'),
('Cuenta','LOGIN_FAIL','1',49,1,'2026-05-28 09:32:20',NULL,'{\"motivo\":\"Código incorrecto. Te quedan 2 intentos.\"}'),
('Cuenta','LOGIN_REQUEST','1',50,1,'2026-05-28 09:33:02',NULL,'{\"expira_en\":\"2026-05-28T09:37:57.088Z\"}'),
('Cuenta','LOGIN_FAIL','1',51,1,'2026-05-28 09:33:14',NULL,'{\"motivo\":\"Código incorrecto. Te quedan 2 intentos.\"}'),
('Cuenta','LOGIN_REQUEST','1',52,1,'2026-05-28 09:34:25',NULL,'{\"expira_en\":\"2026-05-28T09:39:20.053Z\"}'),
('Cuenta','LOGIN_FAIL','1',53,1,'2026-05-28 09:34:38',NULL,'{\"motivo\":\"Código incorrecto. Te quedan 2 intentos.\"}'),
('Cuenta','LOGIN_REQUEST','1',54,1,'2026-05-28 09:46:15',NULL,'{\"expira_en\":\"2026-05-28T09:51:09.665Z\"}'),
('Cuenta','LOGIN_FAIL','1',55,1,'2026-05-28 09:46:46',NULL,'{\"motivo\":\"El código ya fue utilizado. Solicita uno nuevo.\"}'),
('Cuenta','LOGIN_REQUEST','1',56,1,'2026-05-28 10:01:01',NULL,'{\"expira_en\":\"2026-05-28T10:05:56.482Z\"}'),
('Cuenta','LOGIN_OK','1',57,1,'2026-05-28 10:01:24',NULL,NULL),
('Cuenta','LOGIN_REQUEST','1',58,1,'2026-05-28 10:03:40',NULL,'{\"expira_en\":\"2026-05-28T10:08:35.263Z\"}'),
('Cuenta','LOGIN_OK','1',59,1,'2026-05-28 10:03:55',NULL,NULL),
('Cuenta','LOGIN_REQUEST','1',60,1,'2026-06-03 03:55:28',NULL,'{\"expira_en\":\"2026-06-03T04:00:22.474Z\"}'),
('Cuenta','LOGIN_OK','1',61,1,'2026-06-03 03:55:46',NULL,NULL),
('ReglaTurno','INSERT','8',62,1,'2026-06-03 04:03:01',NULL,'{\"id_regla\":8,\"id_sucursal\":1,\"id_tipo_turno\":2,\"dia_semana\":2,\"nombre\":\"Tarde Martes\",\"hora_entrada\":\"18:00\",\"hora_salida\":\"01:00\"}'),
('ReglaTurno','INSERT','9',63,1,'2026-06-03 04:03:03',NULL,'{\"id_regla\":9,\"id_sucursal\":1,\"id_tipo_turno\":2,\"dia_semana\":1,\"nombre\":\"Tarde Lunes\",\"hora_entrada\":\"18:00\",\"hora_salida\":\"01:00\"}'),
('Cuenta','LOGIN_REQUEST','1',64,1,'2026-06-03 05:56:15',NULL,'{\"expira_en\":\"2026-06-03T06:01:09.224Z\"}'),
('Cuenta','LOGIN_REQUEST','1',65,1,'2026-06-03 06:01:43',NULL,'{\"expira_en\":\"2026-06-03T06:06:37.791Z\"}'),
('Cuenta','LOGIN_OK','1',66,1,'2026-06-03 06:02:05',NULL,NULL),
('ReglaTurno','INSERT','10',67,1,'2026-06-03 06:04:24',NULL,'{\"id_regla\":10,\"id_sucursal\":1,\"id_tipo_turno\":1,\"nombre\":\"Limpieza\",\"hora_entrada\":\"10:00\",\"hora_salida\":\"17:30\",\"dias\":[3]}'),
('ReglaTurno','INSERT','11',68,1,'2026-06-03 06:05:29',NULL,'{\"id_regla\":11,\"id_sucursal\":1,\"id_tipo_turno\":2,\"nombre\":\"T1\",\"hora_entrada\":\"11:00\",\"hora_salida\":\"18:00\",\"dias\":[1,2,3,4]}'),
('ReglaTurno','UPDATE','1',69,1,'2026-06-03 06:16:30','{\"nombre\":\"T1\",\"hora_entrada\":\"11:00:00\",\"hora_salida\":\"18:00:00\",\"dias\":[1,2,4,6,7]}','{\"nombre\":\"T1\",\"hora_entrada\":\"11:00\",\"hora_salida\":\"18:00\",\"dias\":[1,2,4,6]}'),
('ReglaTurno','DELETE','11',70,1,'2026-06-03 06:16:37','{\"id_regla\":11,\"id_tipo_turno\":2,\"hora_entrada\":\"11:00:00\",\"hora_salida\":\"18:00:00\",\"nombre\":\"T1\",\"id_sucursal\":1,\"dias\":[1,2,3,4]}',NULL),
('ReglaTurno','INSERT','12',71,1,'2026-06-03 06:17:09',NULL,'{\"id_regla\":12,\"id_sucursal\":1,\"id_tipo_turno\":1,\"nombre\":\"T3\",\"hora_entrada\":\"11:00\",\"hora_salida\":\"17:00\",\"dias\":[7]}'),
('ReglaTurno','DELETE','12',72,1,'2026-06-03 06:20:26','{\"id_regla\":12,\"id_tipo_turno\":1,\"hora_entrada\":\"11:00:00\",\"hora_salida\":\"17:00:00\",\"nombre\":\"T3\",\"id_sucursal\":1,\"dias\":[7]}',NULL),
('DetalleCuentaSucursal','UPDATE','5',73,5,'2026-06-03 06:23:13','{\"id_sucursal\":1}','{\"id_sucursal\":3}'),
('Cuenta','LOGIN_REQUEST','5',74,5,'2026-06-03 06:32:10',NULL,'{\"expira_en\":\"2026-06-03T06:37:04.756Z\"}'),
('Cuenta','LOGIN_OK','5',75,5,'2026-06-03 06:32:27',NULL,NULL),
('ReglaTurno','INSERT','13',76,5,'2026-06-03 06:44:15',NULL,'{\"id_regla\":13,\"id_sucursal\":3,\"id_tipo_turno\":1,\"nombre\":\"T1\",\"hora_entrada\":\"11:00\",\"hora_salida\":\"18:00\",\"dias\":[1,2,3,4,5,6,7]}'),
('ReglaTurno','INSERT','14',77,5,'2026-06-03 06:44:41',NULL,'{\"id_regla\":14,\"id_sucursal\":3,\"id_tipo_turno\":2,\"nombre\":\"T2\",\"hora_entrada\":\"18:00\",\"hora_salida\":\"01:00\",\"dias\":[1,2,3,4,5,6,7]}'),
('Cuenta','LOGIN_REQUEST','5',78,5,'2026-06-04 02:24:26',NULL,'{\"expira_en\":\"2026-06-04T02:29:12.265Z\"}'),
('Cuenta','LOGIN_OK','5',79,5,'2026-06-04 02:24:39',NULL,NULL),
('Cuenta','LOGIN_REQUEST','5',80,5,'2026-06-04 04:25:04',NULL,'{\"expira_en\":\"2026-06-04T04:29:58.230Z\"}'),
('Cuenta','LOGIN_OK','5',81,5,'2026-06-04 04:25:23',NULL,NULL),
('Cuenta','LOGIN_REQUEST','5',82,5,'2026-06-04 05:08:55',NULL,'{\"expira_en\":\"2026-06-04T05:13:48.678Z\"}'),
('Cuenta','LOGIN_OK','5',83,5,'2026-06-04 05:09:19',NULL,NULL),
('Cuenta','LOGIN_REQUEST','5',84,5,'2026-06-04 08:12:46',NULL,'{\"expira_en\":\"2026-06-04T08:17:41.442Z\"}'),
('Cuenta','LOGIN_OK','5',85,5,'2026-06-04 08:13:07',NULL,NULL),
('Cuenta','LOGIN_REQUEST','5',86,5,'2026-06-09 02:56:16',NULL,'{\"expira_en\":\"2026-06-09T03:01:10.509Z\"}'),
('Cuenta','LOGIN_OK','5',87,5,'2026-06-09 02:56:29',NULL,NULL),
('Cuenta','LOGIN_REQUEST','5',88,5,'2026-06-09 05:07:28',NULL,'{\"expira_en\":\"2026-06-09T05:12:22.889Z\"}'),
('Cuenta','LOGIN_OK','5',89,5,'2026-06-09 05:07:50',NULL,NULL),
('Cuenta','LOGIN_REQUEST','5',90,5,'2026-06-09 07:42:24',NULL,'{\"expira_en\":\"2026-06-09T07:47:17.205Z\"}'),
('Cuenta','LOGIN_OK','5',91,5,'2026-06-09 07:42:38',NULL,NULL),
('Cuenta','LOGIN_REQUEST','5',92,5,'2026-06-10 01:04:24',NULL,'{\"expira_en\":\"2026-06-10T01:09:19.318Z\"}'),
('Cuenta','LOGIN_OK','5',93,5,'2026-06-10 01:04:49',NULL,NULL);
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
(1,'$argon2id$v=19$m=65536,t=3,p=1$k/qfl48/eZxErp7SLavh+g$j/BnEG/p4RlQFckefuipf9KqAZY/7UFaRdLu8Joj1Kw','2026-06-03 06:01:37','2026-06-03 06:06:37',0,'2026-06-03 06:02:05'),
(5,'$argon2id$v=19$m=65536,t=3,p=1$gpLKo2al6RGXmPa9MfWVWg$WWZlQSo5U8IabnI23YiVp4aKUl8zGwCItrRDgNxXHOI','2026-06-10 01:04:19','2026-06-10 01:09:19',0,'2026-06-10 01:04:49');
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
(1,'Pablo','Gutiérrez','pablojgut03@gmail.com',1,1),
(5,'Jhon','Doe','biglord069@gmail.com',1,2);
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
INSERT INTO `DetalleCuenta` VALUES
(1,1,'2026-05-25 05:21:44'),
(5,1,'2026-05-25 05:21:44');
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
(5,3,'2026-06-03 06:23:13');
/*!40000 ALTER TABLE `DetalleCuentaSucursal` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `DetalleDia`
--

DROP TABLE IF EXISTS `DetalleDia`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `DetalleDia` (
  `num` int(11) NOT NULL,
  `id_regla` int(11) NOT NULL,
  PRIMARY KEY (`num`,`id_regla`),
  KEY `DetalleDias_ReglaTurno_FK` (`id_regla`),
  CONSTRAINT `DetalleDias_DiaSemana_FK` FOREIGN KEY (`num`) REFERENCES `DiaSemana` (`num`),
  CONSTRAINT `DetalleDias_ReglaTurno_FK` FOREIGN KEY (`id_regla`) REFERENCES `ReglaTurno` (`id_regla`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `DetalleDia`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `DetalleDia` WRITE;
/*!40000 ALTER TABLE `DetalleDia` DISABLE KEYS */;
INSERT INTO `DetalleDia` VALUES
(1,1),
(1,13),
(1,14),
(2,1),
(2,13),
(2,14),
(3,10),
(3,13),
(3,14),
(4,1),
(4,13),
(4,14),
(5,13),
(5,14),
(6,1),
(6,13),
(6,14),
(7,13),
(7,14);
/*!40000 ALTER TABLE `DetalleDia` ENABLE KEYS */;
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
(2,4,'2026-04-17 00:48:51'),
(3,4,'2026-04-17 00:49:38'),
(4,4,'2026-04-17 00:48:40'),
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
-- Table structure for table `DiaSemana`
--

DROP TABLE IF EXISTS `DiaSemana`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `DiaSemana` (
  `num` int(11) NOT NULL AUTO_INCREMENT,
  `dia` enum('LUNES','MARTES','MIÉRCOLES','JUEVES','VIERNES','SABADO','DOMINGO') NOT NULL,
  `abreviatura` enum('LUN','MAR','MIE','JUE','VIE','SAB','DOM') NOT NULL,
  PRIMARY KEY (`num`),
  UNIQUE KEY `DiaSemana_UNIQUE` (`dia`),
  UNIQUE KEY `DiaSemana_UNIQUE_1` (`abreviatura`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `DiaSemana`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `DiaSemana` WRITE;
/*!40000 ALTER TABLE `DiaSemana` DISABLE KEYS */;
INSERT INTO `DiaSemana` VALUES
(1,'LUNES','LUN'),
(2,'MARTES','MAR'),
(3,'MIÉRCOLES','MIE'),
(4,'JUEVES','JUE'),
(5,'VIERNES','VIE'),
(6,'SABADO','SAB'),
(7,'DOMINGO','DOM');
/*!40000 ALTER TABLE `DiaSemana` ENABLE KEYS */;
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
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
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
(4,'ELIMINADO'),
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
(1,3,'2026-05-30',2,'11:50:00','02:00:00','14:10:00',1,1),
(2,1,'2026-03-30',2,'11:00:00','18:00:00','07:00:00',1,2),
(2,1,'2026-04-27',2,'11:00:00','18:00:00','07:00:00',1,2),
(2,3,'2026-04-01',1,'11:00:00','18:30:00','07:30:00',1,2),
(2,3,'2026-05-25',1,'11:50:00','18:00:00','06:10:00',1,2),
(2,3,'2026-05-26',1,'11:00:00','18:00:00','07:00:00',1,2),
(2,3,'2026-05-27',1,'11:00:00','18:30:00','07:30:00',1,2),
(2,3,'2026-05-28',1,'11:00:00','18:30:00','07:30:00',1,2),
(2,3,'2026-05-29',1,'11:00:00','18:30:00','07:30:00',1,2),
(2,3,'2026-05-30',1,'11:50:00','18:00:00','06:10:00',1,2),
(3,3,'2026-04-01',3,'11:00:00','18:30:00','07:30:00',1,3),
(3,3,'2026-05-25',2,'18:00:00','01:00:00','07:00:00',2,1),
(3,3,'2026-05-26',1,'18:00:00','01:00:00','07:00:00',2,1),
(3,3,'2026-05-27',1,'18:00:00','01:00:00','07:00:00',2,1),
(3,3,'2026-05-28',1,'18:30:00','01:00:00','06:30:00',2,1),
(3,3,'2026-05-29',1,'18:30:00','02:00:00','07:30:00',2,1),
(3,3,'2026-05-30',1,'18:00:00','02:00:00','08:00:00',2,1),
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
(21,3,'2026-05-25',3,'11:30:00','18:30:00','07:00:00',1,3),
(22,1,'2026-04-28',2,'11:00:00','18:00:00','07:00:00',1,1),
(26,3,'2026-04-01',1,'18:30:00','01:30:00','07:00:00',2,2),
(26,3,'2026-05-25',1,'18:00:00','01:00:00','07:00:00',2,2),
(26,3,'2026-05-26',2,'18:00:00','01:00:00','07:00:00',2,2),
(26,3,'2026-05-27',2,'18:00:00','01:00:00','07:00:00',2,2),
(26,3,'2026-05-28',2,'18:30:00','01:00:00','06:30:00',2,2),
(26,3,'2026-05-29',2,'18:30:00','02:00:00','07:30:00',2,2),
(26,3,'2026-05-31',1,'18:00:00','01:00:00','07:00:00',2,2),
(27,3,'2026-04-01',2,'11:00:00','01:30:00','14:30:00',1,1),
(27,3,'2026-05-25',2,'11:00:00','18:30:00','07:30:00',1,1),
(27,3,'2026-05-26',2,'11:50:00','18:00:00','06:10:00',1,1),
(27,3,'2026-05-27',2,'11:50:00','18:30:00','06:40:00',1,1),
(27,3,'2026-05-28',2,'11:00:00','18:30:00','07:30:00',1,1),
(27,3,'2026-05-29',2,'11:00:00','18:30:00','07:30:00',1,1),
(27,3,'2026-05-31',1,'11:50:00','18:30:00','06:40:00',1,1),
(28,3,'2026-04-01',2,'18:00:00','01:30:00','07:30:00',2,3),
(28,3,'2026-05-25',3,'18:00:00','01:00:00','07:00:00',2,3);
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
(3,'2026-04-27','11:00:00','18:00:00','07:00:00'),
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
-- Table structure for table `Inhabilidad`
--

DROP TABLE IF EXISTS `Inhabilidad`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `Inhabilidad` (
  `id_inhabilidad` int(11) NOT NULL AUTO_INCREMENT,
  `id_empleado` int(11) NOT NULL,
  `id_tipo_inhabilidad` int(11) NOT NULL,
  `fecha_inicio` date NOT NULL,
  `fecha_fin` date NOT NULL,
  `estado` enum('ACTIVA','FINALIZADA') NOT NULL DEFAULT 'ACTIVA',
  `observacion` text DEFAULT NULL,
  PRIMARY KEY (`id_inhabilidad`),
  KEY `fk_inhabilidad_empleado` (`id_empleado`),
  KEY `fk_inhabilidad_tipo` (`id_tipo_inhabilidad`),
  CONSTRAINT `fk_inhabilidad_empleado` FOREIGN KEY (`id_empleado`) REFERENCES `Empleado` (`id_empleado`) ON UPDATE CASCADE,
  CONSTRAINT `fk_inhabilidad_tipo` FOREIGN KEY (`id_tipo_inhabilidad`) REFERENCES `TipoInhabilidad` (`id_tipo_inhabilidad`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Inhabilidad`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `Inhabilidad` WRITE;
/*!40000 ALTER TABLE `Inhabilidad` DISABLE KEYS */;
/*!40000 ALTER TABLE `Inhabilidad` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `LicenciaMedica`
--

DROP TABLE IF EXISTS `LicenciaMedica`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `LicenciaMedica` (
  `id_licencia` int(11) NOT NULL AUTO_INCREMENT,
  `id_empleado` int(11) NOT NULL,
  `numero_licencia` varchar(50) DEFAULT NULL,
  `fecha_inicio` date NOT NULL,
  `fecha_fin` date NOT NULL,
  `dias` int(11) NOT NULL,
  `estado` enum('PENDIENTE','APROBADA','RECHAZADA') NOT NULL DEFAULT 'APROBADA',
  `observacion` text DEFAULT NULL,
  PRIMARY KEY (`id_licencia`),
  KEY `fk_licencia_empleado` (`id_empleado`),
  CONSTRAINT `fk_licencia_empleado` FOREIGN KEY (`id_empleado`) REFERENCES `Empleado` (`id_empleado`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `LicenciaMedica`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `LicenciaMedica` WRITE;
/*!40000 ALTER TABLE `LicenciaMedica` DISABLE KEYS */;
/*!40000 ALTER TABLE `LicenciaMedica` ENABLE KEYS */;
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
  `id_rubro` int(11) NOT NULL,
  PRIMARY KEY (`id_local`),
  UNIQUE KEY `Local_UNIQUE` (`rut`),
  UNIQUE KEY `Local_UNIQUE_1` (`nombre_local`),
  UNIQUE KEY `Local_UNIQUE_2` (`mail`),
  KEY `Local_RubroLocal_FK` (`id_rubro`),
  CONSTRAINT `Local_RubroLocal_FK` FOREIGN KEY (`id_rubro`) REFERENCES `RubroLocal` (`id_rubro`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Local`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `Local` WRITE;
/*!40000 ALTER TABLE `Local` DISABLE KEYS */;
INSERT INTO `Local` VALUES
(1,'76.991.998-8','Relativo Burger',NULL,0,1),
(2,'16.875.883-9','Noblots',NULL,1,1);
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
-- Table structure for table `Permiso`
--

DROP TABLE IF EXISTS `Permiso`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `Permiso` (
  `id_permiso` int(11) NOT NULL AUTO_INCREMENT,
  `id_empleado` int(11) NOT NULL,
  `id_tipo_permiso` int(11) NOT NULL,
  `fecha_inicio` date NOT NULL,
  `fecha_fin` date NOT NULL,
  `estado` enum('PENDIENTE','APROBADA','RECHAZADA') NOT NULL DEFAULT 'APROBADA',
  `observacion` text DEFAULT NULL,
  PRIMARY KEY (`id_permiso`),
  KEY `fk_permiso_empleado` (`id_empleado`),
  KEY `fk_permiso_tipo` (`id_tipo_permiso`),
  CONSTRAINT `fk_permiso_empleado` FOREIGN KEY (`id_empleado`) REFERENCES `Empleado` (`id_empleado`) ON UPDATE CASCADE,
  CONSTRAINT `fk_permiso_tipo` FOREIGN KEY (`id_tipo_permiso`) REFERENCES `TipoPermiso` (`id_tipo_permiso`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Permiso`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `Permiso` WRITE;
/*!40000 ALTER TABLE `Permiso` DISABLE KEYS */;
/*!40000 ALTER TABLE `Permiso` ENABLE KEYS */;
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
  `hora_entrada` time NOT NULL,
  `hora_salida` time NOT NULL,
  `nombre` varchar(20) DEFAULT NULL,
  `id_sucursal` int(11) NOT NULL,
  PRIMARY KEY (`id_regla`),
  KEY `ReglaTurno_TipoTurno_FK` (`id_tipo_turno`),
  KEY `ReglaTurno_Sucursal_FK` (`id_sucursal`),
  CONSTRAINT `ReglaTurno_Sucursal_FK` FOREIGN KEY (`id_sucursal`) REFERENCES `Sucursal` (`id_sucursal`),
  CONSTRAINT `ReglaTurno_TipoTurno_FK` FOREIGN KEY (`id_tipo_turno`) REFERENCES `TipoTurno` (`id_tipo_turno`)
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ReglaTurno`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `ReglaTurno` WRITE;
/*!40000 ALTER TABLE `ReglaTurno` DISABLE KEYS */;
INSERT INTO `ReglaTurno` VALUES
(1,1,'11:00:00','18:00:00','T1',1),
(10,1,'10:00:00','17:30:00','Limpieza',1),
(13,1,'11:00:00','18:00:00','T1',3),
(14,2,'18:00:00','01:00:00','T2',3);
/*!40000 ALTER TABLE `ReglaTurno` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `RubroLocal`
--

DROP TABLE IF EXISTS `RubroLocal`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `RubroLocal` (
  `id_rubro` int(11) NOT NULL AUTO_INCREMENT,
  `id_tipo_rubro` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `aplica_articulo_38` tinyint(1) NOT NULL DEFAULT 0,
  `requiere_domingos_libres` tinyint(1) NOT NULL DEFAULT 0,
  `descripcion` varchar(255) DEFAULT NULL,
  `activo` tinyint(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (`id_rubro`),
  UNIQUE KEY `nombre` (`nombre`),
  KEY `fk_rubro_tipo` (`id_tipo_rubro`),
  CONSTRAINT `fk_rubro_tipo` FOREIGN KEY (`id_tipo_rubro`) REFERENCES `TipoRubro` (`id_tipo_rubro`)
) ENGINE=InnoDB AUTO_INCREMENT=71 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `RubroLocal`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `RubroLocal` WRITE;
/*!40000 ALTER TABLE `RubroLocal` DISABLE KEYS */;
INSERT INTO `RubroLocal` VALUES
(1,1,'Restaurante',1,1,'Restaurantes y locales de comida',1),
(2,1,'Cafetería',1,1,'Cafeterías y coffee shops',1),
(3,1,'Fuente de soda',1,1,'Fuentes de soda',1),
(4,1,'Fast Food',1,1,'Locales de comida rápida',1),
(5,1,'Pastelería con atención al público',1,1,'Pastelerías',1),
(6,1,'Panadería con atención continua',1,1,'Panaderías',1),
(7,1,'Heladería',1,1,'Heladerías',1),
(8,1,'Pub',1,1,'Pubs',1),
(9,1,'Bar',1,1,'Bares',1),
(10,1,'Discoteca',1,1,'Centros nocturnos',1),
(11,2,'Hotel',1,1,'Servicios hoteleros',1),
(12,2,'Hostal',1,1,'Hostales',1),
(13,2,'Residencial',1,1,'Residenciales',1),
(14,2,'Motel',1,1,'Moteles',1),
(15,2,'Apart Hotel',1,1,'Apart hoteles',1),
(16,3,'Supermercado',1,1,'Supermercados',1),
(17,3,'Minimarket',1,1,'Minimarkets',1),
(18,3,'Tienda de conveniencia',1,1,'Convenience stores',1),
(19,3,'Retail',1,1,'Grandes tiendas',1),
(20,3,'Ferretería con atención dominical',1,1,'Ferreterías',1),
(21,3,'Farmacia',1,1,'Farmacias',1),
(22,3,'Librería comercial',1,1,'Librerías',1),
(23,3,'Local comercial',1,1,'Comercio minorista',1),
(24,3,'Mall o centro comercial',1,1,'Locales dentro de malls',1),
(25,4,'Hospital',1,0,'Hospitales',1),
(26,4,'Clínica',1,0,'Clínicas',1),
(27,4,'Centro médico',1,0,'Centros médicos',1),
(28,4,'SAPU',1,0,'Atención primaria',1),
(29,4,'Laboratorio clínico',1,0,'Laboratorios',1),
(30,4,'Centro de imágenes',1,0,'Diagnóstico',1),
(31,4,'Residencia de adultos mayores',1,0,'ELEAM',1),
(32,5,'Seguridad privada',1,0,'Guardias',1),
(33,5,'Conserjería',1,0,'Condominios',1),
(34,5,'Vigilancia',1,0,'Vigilancia',1),
(35,5,'Monitoreo de alarmas',1,0,'Alarmas',1),
(36,6,'Transporte de pasajeros',1,0,'Pasajeros',1),
(37,6,'Transporte de carga',1,0,'Carga',1),
(38,6,'Terminal de buses',1,0,'Terminales',1),
(39,6,'Aeropuerto',1,0,'Aeropuertos',1),
(40,6,'Taxi o radiotaxi',1,0,'Taxi',1),
(41,7,'Estación de servicio',1,0,'Bencineras',1),
(42,7,'Servicios funerarios',1,0,'Funerarias',1),
(43,7,'Cementerio',1,0,'Cementerios',1),
(44,7,'Emergencias',1,0,'Emergencias',1),
(45,7,'Call Center 24/7',1,0,'Atención continua',1),
(46,8,'Oficina administrativa',0,0,'Administración',1),
(47,8,'Empresa de software',0,0,'Software',1),
(48,8,'Consultora',0,0,'Consultoría',1),
(49,8,'Estudio jurídico',0,0,'Abogados',1),
(50,8,'Oficina contable',0,0,'Contabilidad',1),
(51,8,'Agencia de marketing',0,0,'Marketing',1),
(52,8,'Recursos Humanos',0,0,'RRHH',1),
(53,8,'Arquitectura',0,0,'Arquitectura',1),
(54,8,'Ingeniería',0,0,'Ingeniería',1),
(55,8,'Constructora (administración)',0,0,'Administración',1),
(56,9,'Colegio',0,0,'Escolar',1),
(57,9,'Jardín infantil',0,0,'Preescolar',1),
(58,9,'Universidad',0,0,'Universidades',1),
(59,9,'Instituto profesional',0,0,'IP y CFT',1),
(60,9,'Centro de capacitación',0,0,'OTEC',1),
(61,9,'Biblioteca',0,0,'Bibliotecas',1),
(62,10,'Municipalidad',0,0,'Municipios',1),
(63,10,'Servicio público',0,0,'Instituciones públicas',1),
(64,10,'Fundación',0,0,'Fundaciones',1),
(65,10,'ONG',0,0,'Organizaciones sin fines de lucro',1),
(66,10,'Corporación',0,0,'Corporaciones',1),
(67,11,'Bodega',0,0,'Almacenamiento',1),
(68,11,'Taller mecánico',0,0,'Talleres',1),
(69,11,'Manufactura',0,0,'Producción',1),
(70,12,'Otro',0,0,'Rubro no clasificado',1);
/*!40000 ALTER TABLE `RubroLocal` ENABLE KEYS */;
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
-- Table structure for table `TipoInhabilidad`
--

DROP TABLE IF EXISTS `TipoInhabilidad`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `TipoInhabilidad` (
  `id_tipo_inhabilidad` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `descripcion` varchar(255) DEFAULT NULL,
  `activo` tinyint(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (`id_tipo_inhabilidad`),
  UNIQUE KEY `nombre` (`nombre`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `TipoInhabilidad`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `TipoInhabilidad` WRITE;
/*!40000 ALTER TABLE `TipoInhabilidad` DISABLE KEYS */;
INSERT INTO `TipoInhabilidad` VALUES
(1,'Suspensión interna','Suspensión administrativa',1),
(2,'Capacitación obligatoria','No disponible por capacitación',1),
(3,'Restricción médica','Inhabilidad médica temporal',1),
(4,'Investigación interna','Proceso disciplinario',1),
(5,'No disponible','No asignable temporalmente',1),
(6,'Otro','Otro motivo',1);
/*!40000 ALTER TABLE `TipoInhabilidad` ENABLE KEYS */;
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
-- Table structure for table `TipoPermiso`
--

DROP TABLE IF EXISTS `TipoPermiso`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `TipoPermiso` (
  `id_tipo_permiso` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `remunerado` tinyint(1) NOT NULL DEFAULT 1,
  `descripcion` varchar(255) DEFAULT NULL,
  `activo` tinyint(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (`id_tipo_permiso`),
  UNIQUE KEY `nombre` (`nombre`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `TipoPermiso`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `TipoPermiso` WRITE;
/*!40000 ALTER TABLE `TipoPermiso` DISABLE KEYS */;
INSERT INTO `TipoPermiso` VALUES
(1,'Administrativo',1,'Permiso administrativo',1),
(2,'Matrimonio',1,'Permiso por matrimonio',1),
(3,'Nacimiento',1,'Permiso por nacimiento de hijo',1),
(4,'Fallecimiento',1,'Permiso por fallecimiento',1),
(5,'Sin goce de sueldo',0,'Permiso sin remuneración',1),
(6,'Capacitación',1,'Asistencia a capacitaciones',1),
(7,'Trámite personal',1,'Permiso personal',1),
(8,'Otro',1,'Otro tipo de permiso',1);
/*!40000 ALTER TABLE `TipoPermiso` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `TipoRubro`
--

DROP TABLE IF EXISTS `TipoRubro`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `TipoRubro` (
  `id_tipo_rubro` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `descripcion` varchar(255) DEFAULT NULL,
  `activo` tinyint(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (`id_tipo_rubro`),
  UNIQUE KEY `nombre` (`nombre`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `TipoRubro`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `TipoRubro` WRITE;
/*!40000 ALTER TABLE `TipoRubro` DISABLE KEYS */;
INSERT INTO `TipoRubro` VALUES
(1,'Gastronomía','Servicios de alimentación y entretenimiento gastronómico',1),
(2,'Hospedaje','Servicios de alojamiento',1),
(3,'Comercio','Venta de bienes al consumidor',1),
(4,'Salud','Prestaciones y servicios de salud',1),
(5,'Seguridad','Servicios de vigilancia y protección',1),
(6,'Transporte','Transporte de pasajeros y carga',1),
(7,'Servicios esenciales','Servicios que requieren continuidad operacional',1),
(8,'Oficinas y profesionales','Servicios administrativos y profesionales',1),
(9,'Educación','Instituciones educativas y de formación',1),
(10,'Sector público y social','Instituciones públicas y organizaciones sociales',1),
(11,'Industria y operaciones','Producción, manufactura y operaciones',1),
(12,'Otros','Rubros no clasificados',1);
/*!40000 ALTER TABLE `TipoRubro` ENABLE KEYS */;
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
-- Table structure for table `Vacacion`
--

DROP TABLE IF EXISTS `Vacacion`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `Vacacion` (
  `id_vacacion` int(11) NOT NULL AUTO_INCREMENT,
  `id_empleado` int(11) NOT NULL,
  `fecha_inicio` date NOT NULL,
  `fecha_fin` date NOT NULL,
  `dias_habiles` int(11) NOT NULL,
  `estado` enum('PENDIENTE','APROBADA','RECHAZADA') NOT NULL DEFAULT 'APROBADA',
  `observacion` text DEFAULT NULL,
  PRIMARY KEY (`id_vacacion`),
  KEY `fk_vacacion_empleado` (`id_empleado`),
  CONSTRAINT `fk_vacacion_empleado` FOREIGN KEY (`id_empleado`) REFERENCES `Empleado` (`id_empleado`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Vacacion`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `Vacacion` WRITE;
/*!40000 ALTER TABLE `Vacacion` DISABLE KEYS */;
/*!40000 ALTER TABLE `Vacacion` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Temporary table structure for view `vw_bloqueos_empleado`
--

DROP TABLE IF EXISTS `vw_bloqueos_empleado`;
/*!50001 DROP VIEW IF EXISTS `vw_bloqueos_empleado`*/;
SET @saved_cs_client     = @@character_set_client;
SET character_set_client = utf8mb4;
/*!50001 CREATE VIEW `vw_bloqueos_empleado` AS SELECT
 1 AS `id_empleado`,
  1 AS `fecha_inicio`,
  1 AS `fecha_fin`,
  1 AS `origen` */;
SET character_set_client = @saved_cs_client;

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

--
-- Final view structure for view `vw_bloqueos_empleado`
--

/*!50001 DROP VIEW IF EXISTS `vw_bloqueos_empleado`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb4 */;
/*!50001 SET character_set_results     = utf8mb4 */;
/*!50001 SET collation_connection      = utf8mb4_general_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013  SQL SECURITY DEFINER */
/*!50001 VIEW `vw_bloqueos_empleado` AS select `Vacacion`.`id_empleado` AS `id_empleado`,`Vacacion`.`fecha_inicio` AS `fecha_inicio`,`Vacacion`.`fecha_fin` AS `fecha_fin`,'VACACION' AS `origen` from `Vacacion` where `Vacacion`.`estado` = 'aprobada' union all select `LicenciaMedica`.`id_empleado` AS `id_empleado`,`LicenciaMedica`.`fecha_inicio` AS `fecha_inicio`,`LicenciaMedica`.`fecha_fin` AS `fecha_fin`,'LICENCIA_MEDICA' AS `LICENCIA_MEDICA` from `LicenciaMedica` where `LicenciaMedica`.`estado` = 'aprobada' union all select `p`.`id_empleado` AS `id_empleado`,`p`.`fecha_inicio` AS `fecha_inicio`,`p`.`fecha_fin` AS `fecha_fin`,concat('PERMISO:',`tp`.`nombre`) AS `CONCAT('PERMISO:', tp.nombre)` from (`Permiso` `p` join `TipoPermiso` `tp` on(`tp`.`id_tipo_permiso` = `p`.`id_tipo_permiso`)) where `p`.`estado` = 'aprobada' union all select `i`.`id_empleado` AS `id_empleado`,`i`.`fecha_inicio` AS `fecha_inicio`,`i`.`fecha_fin` AS `fecha_fin`,concat('INHABILIDAD:',`ti`.`nombre`) AS `CONCAT('INHABILIDAD:', ti.nombre)` from (`Inhabilidad` `i` join `TipoInhabilidad` `ti` on(`ti`.`id_tipo_inhabilidad` = `i`.`id_tipo_inhabilidad`)) where `i`.`estado` = 'activa' */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*M!100616 SET NOTE_VERBOSITY=@OLD_NOTE_VERBOSITY */;

-- Dump completed on 2026-06-10  0:46:48
