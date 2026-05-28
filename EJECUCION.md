# Guía de Ejecución - Proyecto Genesis

Este documento detalla los pasos necesarios para configurar y ejecutar los diferentes componentes del proyecto Genesis.

## Estructura del Proyecto

El proyecto está dividido en tres módulos principales:

1.  **genesis-app-web**: Interfaz de usuario (Frontend) desarrollada con React y Vite.
2.  **genesis-api-app**: API Backend principal (Node.js/Express) que gestiona la lógica de negocio y base de datos.
3.  **genesis-apis**: API secundaria o de servicios adicionales (Node.js/Express).

---

## Requisitos Previos

Asegúrate de tener instalado lo siguiente en tu sistema:

*   **Node.js** (Versión 18 o superior recomendada)
*   **pnpm** (Gestor de paquetes utilizado en el proyecto)
*   **MariaDB** o **MySQL** (Para la base de datos)

---

## Configuración de la Base de Datos

1.  Crea una base de datos en tu servidor MariaDB/MySQL llamada `genesis` (o el nombre que prefieras).
2.  Importa el archivo de respaldo ubicado en la raíz:
    ```bash
    mysql -u tu_usuario -p genesis < dump-Genesis-202605230430.sql
    ```

---

## Configuración de Variables de Entorno

Cada módulo tiene su propio archivo `.env`. Debes configurarlos antes de iniciar los servicios:

### 1. genesis-api-app (Backend Principal)
Edita `genesis-api-app/.env` y configura:
*   Credenciales de base de datos (`DB_USER`, `DB_PASSWORD`, `DB_NAME`, `DB_HOST`).
*   Configuración de JWT.
*   Configuración de Email (Nodemailer) si aplica.

### 2. genesis-apis (API de Servicios)
Edita `genesis-apis/.env` y configura los puertos y variables necesarias.

### 3. genesis-app-web (Frontend)
Edita `genesis-app-web/.env` para apuntar a las URLs de las APIs correspondientes.

---

## Instalación y Ejecución

Debes instalar las dependencias en cada carpeta. Se recomienda usar `pnpm`.

### 1. Ejecutar Backend Principal (genesis-api-app)
```bash
cd genesis-api-app
pnpm install
pnpm dev
```
*El servidor se iniciará usualmente en el puerto configurado en el .env.*

### 2. Ejecutar API de Servicios (genesis-apis)
```bash
cd genesis-apis
pnpm install
pnpm dev
```

### 3. Ejecutar Frontend (genesis-app-web)
```bash
cd genesis-app-web
pnpm install
pnpm dev
```
*Una vez ejecutado, Vite proporcionará una URL local (ej. http://localhost:5173).*

---

## Notas Adicionales

*   **Gestor de Paquetes**: El proyecto utiliza estrictamente `pnpm` (ver configuración `only-allow pnpm` en los `package.json`).
*   **Orden de inicio**: Se recomienda iniciar primero la base de datos, luego los backends (`api-app` y `apis`) y finalmente el frontend.
