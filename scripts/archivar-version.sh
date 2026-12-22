#!/usr/bin/env bash
#
# scripts/archivar-version.sh — guarda una versión anterior del portafolio
# en public/<nombre>/, para que se siga viendo en juanko.com/<nombre>/.
#
#   ./scripts/archivar-version.sh <commit> <nombre>
#   ./scripts/archivar-version.sh c014575 v2
#
# Construye ese commit en una copia aparte (git worktree) con la base
# /<nombre>/, así que el archivo es autosuficiente: trae su JS, su CSS, sus
# imágenes y sus PDF, y no se rompe cuando la web actual cambie o borre algo.
#
# El código de entonces escribe algunas rutas a mano ("/img/…", "/info.html"),
# que Vite no reescribe con la base: se cambian aquí antes de construir para
# que los enlaces se queden dentro del archivo. Después, cada página pasa a
# noindex (el archivo no compite con la web actual en los buscadores).
#
# Usa el node_modules del proyecto: el commit tiene que construir con las
# mismas dependencias. Lo que deja en public/<nombre>/ se commitea tal cual.

set -euo pipefail

REF=${1:?uso: $0 <commit> <nombre>}
NOMBRE=${2:?uso: $0 <commit> <nombre>}
[[ "$NOMBRE" =~ ^v[0-9]+$ ]] || { echo "el nombre es vN (v2, v3…)" >&2; exit 1; }

RAIZ=$(cd "$(dirname "$0")/.." && pwd)
DESTINO="$RAIZ/public/$NOMBRE"
COPIA=$(mktemp -d)/src

git -C "$RAIZ" worktree add --detach "$COPIA" "$REF" >/dev/null
trap 'git -C "$RAIZ" worktree remove --force "$COPIA"' EXIT

cd "$COPIA"
ln -s "$RAIZ/node_modules" node_modules
# Los archivos de versiones anteriores ya están en la raíz: no se anidan.
rm -rf public/v[0-9]*

B="/$NOMBRE"
find src -name '*.js' -print0 | xargs -0 sed -E -i '' \
    -e "s#\"/img/#\"$B/img/#g" \
    -e "s#\`/img/#\`$B/img/#g" \
    -e "s#\"/cv/#\"$B/cv/#g" \
    -e "s#\"/(info|work|resume)\.html\"#\"$B/\1.html\"#g" \
    -e "s#href=\"/\"#href=\"$B/\"#g" \
    -e "s#back\.href = \"/\"#back.href = \"$B/\"#g"
# La lista de medios del carrusel la genera vite.config.js con "/img/work/…".
sed -i '' -e "s#\`/img/work/#\`$B/img/work/#g" vite.config.js

rm -rf "$DESTINO"
npx vite build --base "$B/" --outDir "$DESTINO" --emptyOutDir --logLevel warn

cd "$DESTINO"
rm -f 404.html
for f in *.html; do
    # noindex y sin canonical ni hreflang: es un archivo, no la web actual.
    sed -i '' \
        -e 's#<meta name="robots" content="[^"]*"#<meta name="robots" content="noindex, follow"#' \
        -e '/<link rel="canonical"/d' \
        -e '/<link rel="alternate" hreflang/d' \
        "$f"
done

echo "archivado $REF en public/$NOMBRE/ ($(du -sh . | cut -f1))"
