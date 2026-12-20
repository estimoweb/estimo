"""Lee los últimos avisos para ciudadanos de INCIBE y los guarda en listas/incibe.json.

Lo ejecuta GitHub cada día (archivo .github/workflows/avisos-incibe.yml).
Solo se guarda el título, la fecha y el enlace de cada aviso. El texto es de INCIBE
y se lee en su web.

Si INCIBE cambia su web y no se puede leer, el archivo anterior se queda como estaba
y el proceso termina con error, para que GitHub mande un correo avisando.
"""
import datetime
import html
import json
import os
import re
import sys
import urllib.request

CARPETA = os.path.join(os.path.dirname(__file__), '..', 'listas')
SALIDA = os.path.join(CARPETA, 'incibe.json')
MAX = 6
BASE = 'https://www.incibe.es'
PAGINAS = [
    'https://www.incibe.es/ciudadania/avisos',
    'https://www.incibe.es/index.php/ciudadania/avisos',
]
# Enlace a un aviso concreto: /ciudadania/avisos/nombre-del-aviso
ENLACE = re.compile(
    r'<a\b[^>]*href="(?:https?://www\.incibe\.es)?(?:/index\.php)?(/ciudadania/avisos/[a-z0-9][a-z0-9\-]{8,})(?:[?#][^"]*)?"[^>]*>(.*?)</a>',
    re.S | re.I,
)
FECHA = re.compile(r'\b(\d{1,2})/(\d{1,2})/(20\d{2})\b')


def descargar(url):
    req = urllib.request.Request(url, headers={
        'User-Agent': 'Mozilla/5.0 (compatible; esuntimo.es avisos INCIBE; +https://esuntimo.es)',
        'Accept-Language': 'es-ES,es;q=0.9',
    })
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read().decode('utf-8', 'replace')


def limpio(t):
    t = re.sub(r'<[^>]+>', ' ', t)
    t = html.unescape(t)
    return re.sub(r'\s+', ' ', t).strip()


def leer(pagina):
    avisos, vistos = [], set()
    for m in ENLACE.finditer(pagina):
        ruta, titulo = m.group(1), limpio(m.group(2))
        if ruta in vistos or len(titulo) < 15 or len(titulo) > 220:
            continue
        # La fecha suele ir justo después del título ("Publicado el 16/12/2026"),
        # pero por si la ponen antes, se coge la que esté más cerca del enlace.
        despues = FECHA.search(limpio(pagina[m.end():m.end() + 1500]))
        antes_l = list(FECHA.finditer(limpio(pagina[max(0, m.start() - 600):m.start()])))
        f = despues
        if antes_l:
            previo = antes_l[-1]
            dist_antes = len(limpio(pagina[max(0, m.start() - 600):m.start()])) - previo.end()
            dist_despues = despues.start() if despues else 10 ** 6
            if dist_antes < dist_despues:
                f = previo
        if not f:
            continue
        try:
            fecha = datetime.date(int(f.group(3)), int(f.group(2)), int(f.group(1)))
        except ValueError:
            continue
        vistos.add(ruta)
        avisos.append({'t': titulo, 'f': fecha.isoformat(), 'u': BASE + ruta})
    avisos.sort(key=lambda a: a['f'], reverse=True)
    return avisos[:MAX]


def main():
    avisos, errores = [], []
    for url in PAGINAS:
        try:
            avisos = leer(descargar(url))
        except Exception as e:  # noqa: BLE001
            errores.append(f'{url}: {e}')
            continue
        if len(avisos) >= 3:
            break
        errores.append(f'{url}: solo se han encontrado {len(avisos)} avisos')
    if len(avisos) < 3:
        print('No se han podido leer los avisos de INCIBE. Se deja el archivo como estaba.')
        print('\n'.join(errores))
        sys.exit(1)
    datos = {
        'actualizado': datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%d'),
        'fuente': 'https://www.incibe.es/ciudadania/avisos',
        'avisos': avisos,
    }
    antes = None
    if os.path.exists(SALIDA):
        with open(SALIDA, encoding='utf-8') as fh:
            try:
                antes = json.load(fh).get('avisos')
            except ValueError:
                antes = None
    if antes == avisos:
        print('Sin avisos nuevos.')
        return
    with open(SALIDA, 'w', encoding='utf-8') as fh:
        json.dump(datos, fh, ensure_ascii=False, indent=1)
    print(f'Guardados {len(avisos)} avisos. El más reciente: {avisos[0]["f"]} {avisos[0]["t"]}')


if __name__ == '__main__':
    main()
