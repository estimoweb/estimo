"""Descarga listas públicas de webs de phishing y guarda las que interesan en listas/dominios.json.

Lo ejecuta GitHub cada día (archivo .github/workflows/listas.yml).
Si una fuente falla, se conservan los dominios que ya había de esa fuente.
"""
import datetime
import json
import os
import re
import sys
import urllib.request

CARPETA = os.path.join(os.path.dirname(__file__), '..', 'listas')
SALIDA = os.path.join(CARPETA, 'dominios.json')
RESPALDO = os.path.join(CARPETA, 'fuentes.json')  # copia por fuente, por si una falla otro día
MAX_DOMINIOS = 25000

# Marcas y palabras que suelen usar los timos en España. Del listado grande
# solo se guardan los dominios que contienen alguna, para que el archivo
# sea ligero y cargue rápido en el móvil.
CLAVES = re.compile(
    r'correos|bbva|santander|caixa|\bdgt|-dgt|dgt-|tributaria|hacienda|aeat|bizum|booking|airbnb|'
    r'seg-?social|sanitaria|sabadell|ibercaja|unicaja|openbank|kutxa|abanca|cajamar|bankinter|'
    r'ruralvia|cajarural|\bseur|nacex|cttexpress|inpost|movistar|vodafone|orange-es|iberdrola|endesa|'
    r'naturgy|paypal|amazon|netflix|dhl|fedex|\bups-|-ups\b|apple|icloud|microsoft|outlook|whatsapp|'
    r'multa|paquete|entrega|envio|reembolso|devolucion|aduana|tarjeta|banco|reserva'
)

# Dominios oficiales que nunca deben marcarse aunque aparezcan por error en una lista.
NUNCA = {
    'correos.es', 'correos.com', 'bbva.es', 'bbva.com', 'bancosantander.es', 'santander.es', 'santander.com',
    'caixabank.es', 'caixabank.com', 'dgt.es', 'dgt.gob.es', 'agenciatributaria.gob.es', 'agenciatributaria.es',
    'seg-social.es', 'seg-social.gob.es', 'bizum.es', 'booking.com', 'airbnb.es', 'airbnb.com', 'paypal.com',
    'paypal.es', 'amazon.es', 'amazon.com', 'apple.com', 'icloud.com', 'microsoft.com', 'live.com',
    'google.com', 'github.io', 'github.com', 'vercel.app', 'netlify.app', 'pages.dev', 'web.app',
    'firebaseapp.com', 'blogspot.com', 'wixsite.com', 'weebly.com', '000webhostapp.com', 'amazonaws.com',
    'googleusercontent.com', 'googleapis.com', 'esuntimo.es',
}

FUENTES = {
    # Proyecto de dominio público (CC0), actualizado cada hora. Se guarda entero.
    'phishunt': ('https://phishunt.io/feed.txt', False),
    # Proyecto de código abierto con cientos de miles de dominios. Se filtra por CLAVES.
    # Viene en varios trozos y el manifiesto dice cuáles son.
    'phishing_database': ('https://raw.githubusercontent.com/Phishing-Database/Phishing.Database/master/phishing-domains-ACTIVE/phishing-domains-ACTIVE.manifest.txt', True),
}


def descargar(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'esuntimo.es list updater'})
    with urllib.request.urlopen(req, timeout=120) as r:
        return r.read().decode('utf-8', 'replace')


def descargar_lista(url):
    texto = descargar(url)
    if not url.endswith('.manifest.txt'):
        return texto
    trozos = re.findall(r'[\w.-]+\.txt', texto)
    trozos = [t for t in dict.fromkeys(trozos) if not t.endswith('.manifest.txt')]
    if not 1 <= len(trozos) <= 20:
        raise ValueError('el manifiesto no tiene el formato esperado')
    base = url.rsplit('/', 1)[0] + '/'
    return '\n'.join(descargar(base + t) for t in trozos)


def host_de(linea):
    linea = linea.strip().lower()
    if not linea or linea.startswith('#') or linea.startswith('!'):
        return None
    linea = re.sub(r'^[a-z]+://', '', linea)
    host = re.split(r'[/?#:]', linea, 1)[0].strip('.')
    if host.startswith('www.'):
        host = host[4:]
    if not re.fullmatch(r'[a-z0-9.-]+\.[a-z0-9-]{2,}', host):
        return None
    return host


def limpio(host):
    return host not in NUNCA


def main():
    previo = {}
    try:
        with open(RESPALDO, encoding='utf-8') as f:
            previo = json.load(f)
    except (OSError, ValueError):
        pass

    hoy = datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%d')
    fechas = {}  # último día en que cada fuente funcionó de verdad
    try:
        with open(SALIDA, encoding='utf-8') as f:
            antes = json.load(f)
        fechas = {n: antes.get('fechas', {}).get(n, antes.get('actualizado', '')) for n in FUENTES}
    except (OSError, ValueError):
        pass

    por_fuente = {}
    for nombre, (url, filtrar) in FUENTES.items():
        try:
            texto = descargar_lista(url)
            hosts = set()
            for linea in texto.splitlines():
                h = host_de(linea)
                if not h or not limpio(h):
                    continue
                if filtrar and not CLAVES.search(h):
                    continue
                hosts.add(h)
            if len(hosts) < 10:
                raise ValueError('demasiado pocos dominios, posible fallo de la fuente')
            viejos = len(previo.get(nombre, []))
            if viejos > 200 and len(hosts) < viejos * 0.2:
                raise ValueError(f'la lista ha bajado de {viejos} a {len(hosts)} de golpe, no es normal')
            por_fuente[nombre] = sorted(hosts)
            fechas[nombre] = hoy
            print(f'{nombre}: {len(hosts)} dominios')
        except Exception as e:  # noqa: BLE001
            por_fuente[nombre] = previo.get(nombre, [])
            print(f'{nombre}: fallo ({e}), se conservan {len(por_fuente[nombre])} dominios anteriores', file=sys.stderr)

    todos = sorted(set().union(*por_fuente.values()))[:MAX_DOMINIOS]
    if not todos:
        print('Ninguna fuente ha funcionado, no se toca el archivo.', file=sys.stderr)
        return 1

    datos = {
        # la fecha de la fuente más atrasada, para no decir que está al día si alguna falla
        'actualizado': min(fechas.get(n, '') for n in FUENTES),
        'fechas': fechas,
        'total': len(todos),
        'd': todos,
    }
    os.makedirs(CARPETA, exist_ok=True)
    with open(SALIDA, 'w', encoding='utf-8') as f:
        json.dump(datos, f, ensure_ascii=False, separators=(',', ':'))
    with open(RESPALDO, 'w', encoding='utf-8') as f:
        json.dump(por_fuente, f, ensure_ascii=False, separators=(',', ':'))
    print(f'Total: {len(todos)} dominios')
    return 0


if __name__ == '__main__':
    sys.exit(main())
