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
  `psw` varchar(225) DEFAULT NULL,
  `id_local` int(11) NOT NULL,
  `id_tipo_cuenta` tinyint(4) NOT NULL,
  `activada` tinyint(1) NOT NULL,
  `intentos_fallidos` int(11) NOT NULL DEFAULT 0,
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
(1,'Pablo','Gutiérrez','pablojgut03@gmail.com','$argon2id$v=19$m=65536,t=3,p=1$CbPiEknIjYhPfYt9RtJLNg$8UlVX12nXPZYQ4KJaHwWlMNP0JNHOwts9gVLwr5eUwE',1,1,1,0,0,NULL),
(5,'Jhon','Doe','biglord069@gmail.com','$argon2id$v=19$m=65536,t=3,p=1$qWUKQ0t6zhZCZTLIMvk9dA$DTPeg2Gb6HFHQeDPzmyeAmWpxUuIGMrzSawILAzCKOw',1,2,1,0,0,NULL);
/*!40000 ALTER TABLE `Cuenta` ENABLE KEYS */;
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
(5,3,'2026-01-22 11:05:46'),
(6,2,'2026-04-17 00:54:33'),
(9,1,'2026-01-30 09:28:28'),
(9,3,'2026-01-30 09:28:28'),
(10,1,'2026-04-17 00:54:45'),
(11,3,'2026-04-16 23:57:05'),
(12,2,'2026-04-17 02:11:15'),
(12,3,'2026-04-17 02:11:15'),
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
(5,3,'2026-04-17 00:48:07'),
(6,1,'2026-04-17 00:54:33'),
(9,3,'2026-04-17 00:48:18'),
(10,1,'2026-04-17 00:54:45'),
(11,2,'2026-04-16 23:57:05'),
(12,1,'2026-04-17 02:11:15'),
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
  `calle` varchar(100) NOT NULL,
  `num` varchar(10) NOT NULL,
  `dpto` varchar(10) DEFAULT NULL,
  `id_comuna` varchar(10) NOT NULL,
  PRIMARY KEY (`id_direccion`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Direccion`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `Direccion` WRITE;
/*!40000 ALTER TABLE `Direccion` DISABLE KEYS */;
INSERT INTO `Direccion` VALUES
(1,'Nataniel Cox','136',NULL,'13101'),
(2,'Valenzuela Castillo','1277',NULL,'13123'),
(3,'Av. Príncipe de Gales','6681',NULL,'13113'),
(4,'Dresden','4238',NULL,'13130'),
(6,'San Eugenio','1065','13-D','13120'),
(7,'Av. Libertador','123','4B','13101'),
(8,'Eduardo de La Barra','1436',NULL,'13123'),
(10,'San Eugenio','1080','13-D','13120'),
(13,'Los Leones','123','45B','13101');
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
  `id_direccion` int(11) DEFAULT NULL,
  `cotizacion` tinyint(1) NOT NULL,
  `rut` varchar(10) DEFAULT NULL,
  `apodo` varchar(15) DEFAULT NULL,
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
(1,'Pablo','Gutiérrez','Urquhart','2001-07-03','933516105',NULL,2,NULL,1,NULL,NULL),
(2,'Carlos Alexander','Toro','Fernandez','2001-09-18',NULL,NULL,3,NULL,1,NULL,'Carlos'),
(3,'Fernando','Pacheco',NULL,NULL,NULL,NULL,3,NULL,0,NULL,NULL),
(4,'Jhon','Doe',NULL,NULL,'912345678','jhon.doe@example.com',1,10,0,NULL,'Mol'),
(5,'Francisco','Gutiérrez','Urquhart','2005-02-02',NULL,NULL,2,NULL,1,NULL,NULL),
(6,'Luckas','Reyes',NULL,NULL,NULL,NULL,1,NULL,1,NULL,NULL),
(9,'Diego','Soto','Rojas','1998-05-12','912345678','diego@mail.com',2,13,1,'12123378-9',NULL),
(10,'Jordy','Wild','Tercero',NULL,NULL,NULL,4,NULL,0,NULL,NULL),
(11,'Peter','Parker',NULL,NULL,NULL,NULL,1,NULL,0,NULL,'Spidy'),
(12,'Briyexi','Rodriguez',NULL,NULL,NULL,NULL,2,6,0,NULL,'Briyi'),
(13,'Angely Carolina','Garcia','Castellanos',NULL,NULL,NULL,1,NULL,1,NULL,'Angely'),
(14,'Yasnelys del Carmen','Mota','Buriel',NULL,NULL,NULL,1,NULL,1,NULL,'Yasne'),
(15,'Dailet Paola','Gutiérrez','Vargas',NULL,NULL,NULL,1,NULL,1,NULL,'Dailet'),
(16,'Loudia','Bell','Bell',NULL,NULL,NULL,1,NULL,1,NULL,'Natasha'),
(17,'Richard Alexander','Cerquera','Mejia',NULL,NULL,NULL,1,NULL,0,NULL,'Ale'),
(18,'Jose','Daniel',NULL,NULL,NULL,NULL,1,NULL,0,NULL,NULL),
(19,'Anggi Karina','Garcia','Castellanos',NULL,NULL,NULL,2,NULL,1,NULL,'Anggi'),
(20,'Ursula Belen','Arayana','Rojas',NULL,NULL,NULL,2,NULL,1,NULL,'Ursula'),
(21,'Briyexi Onorith','Seijas','Rodriguez',NULL,NULL,NULL,2,NULL,1,NULL,'Briyexi'),
(22,'Adan Jose','Perdomo','Mendoza',NULL,NULL,NULL,2,NULL,1,NULL,'Adan'),
(23,'Jose Miguel','Agreda','Linares',NULL,NULL,NULL,2,NULL,1,NULL,'Jose'),
(24,'Jonathan','Sosa',NULL,NULL,NULL,NULL,2,NULL,0,NULL,'Jonathan'),
(25,'Edianny del Carmen','Caridad','Herrera',NULL,NULL,NULL,2,NULL,0,NULL,'Edi'),
(26,'Yessica','Seijas',NULL,NULL,NULL,NULL,3,NULL,0,NULL,NULL),
(27,'Carlos Alberto','Arango','Chacon',NULL,NULL,NULL,3,NULL,0,NULL,'Parse'),
(28,'Marialberth Angelica','Colmenares','Gonzalez',NULL,NULL,NULL,3,NULL,1,NULL,'Marialberth');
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
(5,1,'2025-09-26',NULL,NULL),
(5,4,'2026-05-12',NULL,NULL),
(6,1,'2025-10-15',NULL,NULL),
(6,4,'2026-05-12',NULL,NULL),
(9,1,'2026-01-30',NULL,NULL),
(9,4,'2026-05-12',NULL,NULL),
(10,1,'2026-01-30',NULL,NULL),
(10,4,'2026-05-12',NULL,NULL),
(11,1,'2026-01-30',NULL,NULL),
(11,1,'2026-04-19',NULL,NULL),
(11,1,'2026-05-05',NULL,NULL),
(11,1,'2026-05-07',NULL,NULL),
(11,2,'2026-04-17','2026-04-17','2026-04-18'),
(11,4,'2026-05-12',NULL,NULL),
(12,1,'2026-04-17',NULL,NULL),
(12,4,'2026-05-12',NULL,NULL),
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
(4,1,'2026-03-30',2,'11:00:00','18:30:00','07:30:00',1,1),
(4,1,'2026-03-31',2,'11:00:00','18:00:00','07:00:00',1,2),
(4,2,'2026-04-01',1,'11:00:00','18:00:00','07:00:00',1,1),
(9,1,'2026-03-31',1,'18:00:00','01:30:00','07:30:00',2,1),
(9,1,'2026-04-27',1,'11:00:00','18:00:00','07:00:00',1,1),
(13,1,'2026-04-28',1,'11:00:00','18:00:00','07:00:00',1,2);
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
(11,'2026-04-11','11:00:00','17:00:00','06:00:00');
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
(1,'20.739.934-5','Relativo Burger',NULL),
(2,'20.739.934-6','Pollo Stop',NULL);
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
('2026-04-01',1,'11:00:00','00:00:00',8,'SIN_HORARIO'),
('2026-04-01',1,'00:54:00','00:00:00',9,'SIN_HORARIO'),
('2026-04-01',1,'00:31:00','00:00:00',10,'SIN_HORARIO'),
('2026-04-01',1,'10:57:00','00:00:00',11,'SIN_HORARIO'),
('2026-04-01',1,'00:54:00','00:00:00',12,'SIN_HORARIO'),
('2026-04-01',2,'18:39:00','00:00:00',8,'SIN_HORARIO'),
('2026-04-01',2,'10:57:00','00:00:00',9,'SIN_HORARIO'),
('2026-04-01',2,'18:26:00','00:00:00',10,'SIN_HORARIO'),
('2026-04-01',2,'17:56:00','00:00:00',12,'SIN_HORARIO'),
('2026-04-01',3,'18:43:00','00:00:00',9,'SIN_HORARIO'),
('2026-04-02',1,'10:57:00','00:00:00',8,'SIN_HORARIO'),
('2026-04-02',1,'10:47:00','00:00:00',9,'SIN_HORARIO'),
('2026-04-02',1,'00:36:00','00:00:00',10,'SIN_HORARIO'),
('2026-04-02',1,'00:48:00','00:00:00',11,'SIN_HORARIO'),
('2026-04-02',1,'00:47:00','00:00:00',12,'SIN_HORARIO'),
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ReglaTurno`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `ReglaTurno` WRITE;
/*!40000 ALTER TABLE `ReglaTurno` DISABLE KEYS */;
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
/*!50106 CREATE*/ /*!50117 */ /*!50106 EVENT `evt_eliminar_empleados_despedidos` ON SCHEDULE EVERY 1 DAY STARTS '2026-04-17 00:00:00' ON COMPLETION NOT PRESERVE ENABLE DO BEGIN

    -- lista de empleados a eliminar
    DELETE FROM Empleado
    WHERE id_empleado IN (

        SELECT t.id_empleado
        FROM (
            SELECT h.id_empleado
            FROM HistorialDisponibilidad h
            WHERE h.id_tipo_disponibilidad = 4

              AND h.registro = (
                  SELECT MAX(h2.registro)
                  FROM HistorialDisponibilidad h2
                  WHERE h2.id_empleado = h.id_empleado
              )

              AND h.registro < (CURDATE() - INTERVAL 3 MONTH)

              AND NOT EXISTS (
                  SELECT 1
                  FROM HistorialDisponibilidad h3
                  WHERE h3.id_empleado = h.id_empleado
                    AND h3.registro > h.registro
              )
        ) t

    );

    -- limpiar todo lo dependiente (IMPORTANTE ORDEN FK)

    DELETE rh
    FROM RegistroHuellero rh
    JOIN NombreHuellero nh ON nh.id_nombre_huellero = rh.id_nombre_huellero
    WHERE nh.id_empleado NOT IN (SELECT id_empleado FROM Empleado);

    DELETE FROM NombreHuellero
    WHERE id_empleado NOT IN (SELECT id_empleado FROM Empleado);

    DELETE FROM HorasLibro
    WHERE id_empleado NOT IN (SELECT id_empleado FROM Empleado);

    DELETE FROM Horario
    WHERE id_empleado NOT IN (SELECT id_empleado FROM Empleado);

    DELETE FROM DetalleFuncion
    WHERE id_empleado NOT IN (SELECT id_empleado FROM Empleado);

    DELETE FROM DetalleJornada
    WHERE id_empleado NOT IN (SELECT id_empleado FROM Empleado);

    DELETE FROM EntregaUniforme
    WHERE id_empleado NOT IN (SELECT id_empleado FROM Empleado);

    DELETE FROM HistorialDisponibilidad
    WHERE id_empleado NOT IN (SELECT id_empleado FROM Empleado);

END */ ;;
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
/*!50106 CREATE*/ /*!50117 */ /*!50106 EVENT `evt_limpieza_3_meses` ON SCHEDULE EVERY 1 DAY STARTS '2026-04-17 00:00:00' ON COMPLETION NOT PRESERVE ENABLE DO BEGIN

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
/*!50106 CREATE*/ /*!50117 */ /*!50106 EVENT `evt_restaurar_disponibilidad` ON SCHEDULE EVERY 1 DAY STARTS '2026-04-17 00:00:00' ON COMPLETION NOT PRESERVE ENABLE DO INSERT INTO HistorialDisponibilidad (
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
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*M!100616 SET NOTE_VERBOSITY=@OLD_NOTE_VERBOSITY */;

-- Dump completed on 2026-05-12  5:13:36
