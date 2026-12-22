#!/usr/bin/env bash
#
# deploy/publish.sh — publica el portafolio en la instancia Oracle.
#
#   ./deploy/publish.sh              # comprueba, construye y publica
#   ./deploy/publish.sh --dry-run    # igual, pero rsync solo enseña qué haría
#   ./deploy/publish.sh --skip-checks
#
# El build se hace SIEMPRE en local: la instancia no tiene Node y con ~950 MB
# de RAM un `vite build` allí es pedir un OOM. Ver deploy/oracle.md.
#
# Variables de entorno para apuntar a otro sitio sin tocar el script:
#   DEPLOY_HOST (por defecto: juankoweb, el alias de ~/.ssh/config)
#   DEPLOY_PATH (por defecto: /var/www/portafolio)
#   DEPLOY_URL  (por defecto: https://juanko.com)

set -euo pipefail

HOST="${DEPLOY_HOST:-juankoweb}"
DEST="${DEPLOY_PATH:-/var/www/portafolio}"
URL="${DEPLOY_URL:-https://juanko.com}"

DRY_RUN=0
SKIP_CHECKS=0

while [ $# -gt 0 ]; do
    case "$1" in
        -n | --dry-run) DRY_RUN=1 ;;
        --skip-checks) SKIP_CHECKS=1 ;;
        -h | --help)
            # imprime la cabecera hasta la primera línea que no sea comentario
            awk 'NR>2 && /^#/ { sub(/^# ?/, ""); print; next } NR>2 { exit }' "$0"
            exit 0
            ;;
        *)
            echo "opción desconocida: $1 (usa --help)" >&2
            exit 2
            ;;
    esac
    shift
done

cd "$(dirname "$0")/.."

step() { printf '\n\033[1m▸ %s\033[0m\n' "$1"; }
fail() { printf '\033[31m✗ %s\033[0m\n' "$1" >&2; exit 1; }

# ---------------------------------------------------------------------------
# 1. Calidad. Se salta con --skip-checks, pero por defecto no se publica nada
#    que no pase lo mismo que exige el CI.
# ---------------------------------------------------------------------------
if [ "$SKIP_CHECKS" -eq 0 ]; then
    step "Lint"
    npm run lint
    step "Tests"
    npm test
else
    echo "⚠ comprobaciones saltadas (--skip-checks)"
fi

# ---------------------------------------------------------------------------
# 2. Build
# ---------------------------------------------------------------------------
step "Build"
npm run build

# ---------------------------------------------------------------------------
# 3. Red de seguridad. rsync va con --delete: si dist/ estuviese vacío o a
#    medias, vaciaría el servidor. Se exige que estén las entradas del MPA, sus
#    versiones en inglés prerenderizadas (/en/…) y los archivos v1 y v2 antes de
#    tocar nada remoto.
# ---------------------------------------------------------------------------
step "Comprobando el build"
for f in index.html info.html work.html resume.html legal.html 404.html \
    en/index.html en/info/index.html en/work/index.html en/resume/index.html \
    en/legal/index.html \
    guias.html guias/oracle-vs-aws-gratis.html guias/aws-azure-oracle.html \
    en/guias/index.html en/guias/oracle-vs-aws-gratis/index.html \
    en/guias/aws-azure-oracle/index.html \
    guias/cuanto-cuesta-servidor-propio.html en/guias/cuanto-cuesta-servidor-propio/index.html \
    guias/alternativas-zapier-intercom-teamviewer.html en/guias/alternativas-zapier-intercom-teamviewer/index.html \
    guias/saas-o-servidor-propio.html en/guias/saas-o-servidor-propio/index.html \
    guias/dejar-de-pagar-suscripciones.html en/guias/dejar-de-pagar-suscripciones/index.html \
    v1/index.html v2/index.html; do
    [ -s "dist/$f" ] || fail "falta dist/$f — el build no está completo, no publico"
done
[ -d dist/assets ] || fail "falta dist/assets — el build no está completo, no publico"
# El aviso legal no sale con datos del titular a medias (src/js/pages/legal.js).
if grep -q 'data-pendiente' dist/legal.html dist/en/legal/index.html; then
    fail "al aviso legal le faltan datos del titular (TITULAR en src/js/pages/legal.js) — no publico"
fi
echo "  las páginas (es y en) y assets/ están donde deben"

step "Comprobando el acceso a $HOST"
ssh -o BatchMode=yes -o ConnectTimeout=10 "$HOST" "[ -d '$DEST' ] && [ -w '$DEST' ]" \
    || fail "no puedo escribir en $HOST:$DEST — revisa deploy/oracle.md (alta inicial)"
echo "  $HOST:$DEST accesible y escribible"

# ---------------------------------------------------------------------------
# 4. Publicación. --delete deja el servidor idéntico a dist/, sin restos de
#    despliegues anteriores. .DS_Store se excluye porque Vite copia public/
#    entera y macOS los siembra por ahí.
# ---------------------------------------------------------------------------
RSYNC_FLAGS=(-az --delete --exclude=".DS_Store" --itemize-changes)
if [ "$DRY_RUN" -eq 1 ]; then
    RSYNC_FLAGS+=(--dry-run)
    step "rsync (EN SECO — no se cambia nada)"
else
    step "rsync → $HOST:$DEST"
fi

rsync "${RSYNC_FLAGS[@]}" dist/ "$HOST:$DEST/"

if [ "$DRY_RUN" -eq 1 ]; then
    printf '\n\033[1mEnsayo terminado.\033[0m Quita --dry-run para publicar de verdad.\n'
    exit 0
fi

# ---------------------------------------------------------------------------
# 5. Comprobación posterior. No hace falta recargar nginx: son ficheros
#    estáticos y los sirve directamente del disco.
# ---------------------------------------------------------------------------
step "Comprobando $URL"
code=$(curl -s -o /dev/null -m 15 -w '%{http_code}' "$URL/" || echo "000")
if [ "$code" != "200" ]; then
    echo "⚠ $URL/ responde $code — revisa la config de nginx"
# Se descarga entero antes de buscar: con `pipefail`, `curl | grep -q` falla
# por SIGPIPE en cuanto el HTML (ya prerenderizado, ~48 KB) no cabe en una
# lectura, y daba por antiguo un sitio que sí era el nuevo.
elif curl -s -m 15 "$URL/" -o "${TMPDIR:-/tmp}/portafolio-portada.html" \
    && grep -q 'id="app"' "${TMPDIR:-/tmp}/portafolio-portada.html"; then
    echo "  $URL/ sirve el portafolio nuevo (200)"
else
    echo "⚠ $URL/ responde 200 pero no parece el portafolio nuevo."
    echo "  ¿El root de nginx sigue apuntando al sitio antiguo? Ver deploy/oracle.md."
fi

printf '\n\033[32m✓ Publicado.\033[0m\n'
