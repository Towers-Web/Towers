#!/usr/bin/env bash
# Compila el sitio de Perú (towers.com.pe) como archivos estáticos, listo para servir desde cualquier servidor web.
#
# Uso (desde la raíz del repositorio, en la rama aprobada):
#   bash scripts/compilar-peru.sh [carpeta-de-salida]      # por defecto: dist-pe
#
# Qué hace:
#   - Usa VITE_PAIS=pe y NUNCA lee un .env del repositorio (las variables salen de una carpeta vacía temporal).
#   - Instala dependencias con el lockfile exacto y sin scripts de instalación (--ignore-scripts).
#   - Solo deja pasar las variables de Perú que existan en el entorno: VITE_SUPABASE_URL_PE,
#     VITE_SUPABASE_ANON_KEY_PE y VITE_GA_MEASUREMENT_ID. Las de Colombia se borran para que no queden en el paquete.
#   - Al final revisa el resultado y escribe VERSION.txt con la rama, el commit y la fecha.
#
# Requisitos: git, Node 20.19+ o 22.12+ (lo pide Vite 8) y pnpm 9 o más nuevo (lockfile 9.0).
set -euo pipefail

SALIDA="${1:-dist-pe}"
RAIZ="$(cd "$(dirname "$0")/.." && pwd)"
cd "$RAIZ"

# --- Requisitos -------------------------------------------------------------------------------------------
command -v node >/dev/null || { echo "Falta Node (20.19+ o 22.12+)." >&2; exit 1; }
if command -v pnpm >/dev/null; then PNPM=(pnpm)
elif command -v corepack >/dev/null; then PNPM=(corepack pnpm)   # Node trae corepack
else echo "Falta pnpm 9+ (o corepack, que viene con Node)." >&2; exit 1; fi
node -e '
  const [M, m] = process.versions.node.split(".").map(Number);
  const ok = (M === 20 && m >= 19) || (M === 22 && m >= 12) || M > 22;
  if (!ok) { console.error(`Node ${process.versions.node} no sirve: Vite 8 pide 20.19+ o 22.12+.`); process.exit(1); }
'
[ -f vite.sinenv.config.mjs ] || { echo "Esta rama no tiene vite.sinenv.config.mjs: no es la rama de dos países." >&2; exit 1; }

if [ -n "$(git status --porcelain --untracked-files=no 2>/dev/null)" ]; then
  echo "Aviso: hay cambios sin guardar en el repositorio; se compilan tal cual." >&2
fi

# --- Variables: solo Perú ---------------------------------------------------------------------------------
unset VITE_SUPABASE_URL VITE_SUPABASE_ANON_KEY   # Colombia: nunca en el paquete de Perú
export VITE_PAIS=pe
ENV_VACIO="$(mktemp -d)"
trap 'rm -rf "$ENV_VACIO"' EXIT
export ENV_DIR_VACIO="$ENV_VACIO"

# --- Instalar y compilar ----------------------------------------------------------------------------------
"${PNPM[@]}" install --frozen-lockfile --ignore-scripts
"${PNPM[@]}" exec vite build --config vite.sinenv.config.mjs --outDir "$SALIDA" --emptyOutDir

# --- Revisar el resultado ---------------------------------------------------------------------------------
[ -f "$SALIDA/index.html" ] || { echo "No se generó $SALIDA/index.html" >&2; exit 1; }
ls "$SALIDA"/assets/*.js >/dev/null 2>&1 || { echo "No se generó el JavaScript en $SALIDA/assets" >&2; exit 1; }
grep -q "51907648424" "$SALIDA"/assets/*.js || { echo "El paquete no trae el WhatsApp de Perú: revisa la rama." >&2; exit 1; }

{
  echo "Sitio: towers.com.pe (VITE_PAIS=pe)"
  echo "Rama: $(git rev-parse --abbrev-ref HEAD 2>/dev/null || echo '?')"
  echo "Commit: $(git rev-parse --short HEAD 2>/dev/null || echo '?')"
  echo "Compilado: $(date -u +%Y-%m-%dT%H:%M:%SZ)"
  echo "Supabase de Perú: $([ -n "${VITE_SUPABASE_URL_PE:-}" ] && echo 'sí' || echo 'no (los formularios no envían)')"
  echo "Google Analytics: $([ -n "${VITE_GA_MEASUREMENT_ID:-}" ] && echo 'sí' || echo 'no')"
} > "$SALIDA/VERSION.txt"

echo
echo "Listo: $SALIDA ($(du -sh "$SALIDA" | cut -f1))."
cat "$SALIDA/VERSION.txt"
