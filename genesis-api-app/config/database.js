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
