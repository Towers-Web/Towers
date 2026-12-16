// Configuración solo para pruebas locales: NO lee el .env del repositorio.
// Las variables salen de una carpeta vacía (ENV_DIR_VACIO) o del entorno (VITE_PAIS).
import base from "./vite.config.js";
if (!process.env.ENV_DIR_VACIO) throw new Error("Falta ENV_DIR_VACIO: no se arma con el .env del repo");
export default { ...base, envDir: process.env.ENV_DIR_VACIO };
