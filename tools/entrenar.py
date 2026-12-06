# Entrena la IA pequeña de la web en español y guarda listas/ia.json.
# Aprende con tools/casos.json, tools/mas-mensajes.txt y tools/parejas.txt (un timo y un mensaje normal del mismo tema por línea).
# Necesita Python con scikit-learn. Se ejecuta desde la carpeta principal con: python3 tools/entrenar.py
# El cálculo de rasgos() tiene que ser igual que el de iaNota() en index.html.
import json, math, re, unicodedata
from collections import Counter
from datetime import date

UMBRAL, ALTO = 0.8, 0.92

def norm(t):
    t = re.sub(r'https?://\S+|www\.\S+|\S+@\S+|\b[a-z0-9-]+(?:\.[a-z0-9-]+)+\S*', ' ', t.lower(), flags=re.ASCII)
    t = ''.join(c for c in unicodedata.normalize('NFD', t) if not '̀' <= c <= 'ͯ')
    return re.sub(r'[0-9]+', '0', t)

def rasgos(t):
    w = re.findall(r'[a-z]+|0|[?€]', norm(t))
    palabras = Counter(w)
    palabras.update(a + ' ' + b for a, b in zip(w, w[1:]))
    trozos = Counter()
    for x in w:
        if len(x) > 2:
            y = '_' + x + '_'
            for n in (3, 4, 5):
                for i in range(len(y) - n + 1):
                    trozos[y[i:i + n]] += 1
    out = {}
    for pre, c in (('', palabras), ('~', trozos)):
        v = {k: 1 + math.log(n) for k, n in c.items()}
        largo = math.sqrt(sum(x * x for x in v.values())) or 1
        for k, x in v.items():
            out[pre + k] = x / largo
    return out

def datos(con_grupo=False):
    # Las tandas que empiezan por "examen" no se usan nunca para aprender. Sirven para ponerle nota
    casos = list({x['mensaje']: x for x in json.load(open('tools/casos.json', encoding='utf-8')) if not x['tanda'].startswith('examen')}.values())
    m = [x['mensaje'] for x in casos]
    y = [int(x['tipo'] == 'timo') for x in casos]
    grupo = list(range(len(m)))
    for linea in open('tools/parejas.txt', encoding='utf-8'):
        if ' || ' in linea:
            grupo += [len(m)] * 2
            m += linea.strip().split(' || ')
            y += [1, 0]
    for linea in open('tools/mas-mensajes.txt', encoding='utf-8'):
        if linea[:2] in ('N ', 'T '):
            grupo.append(len(m))
            m.append(linea[2:].strip())
            y.append(int(linea[0] == 'T'))
    return (m, y, grupo) if con_grupo else (m, y)

def main():
    import numpy as np
    from sklearn.feature_extraction import DictVectorizer
    from sklearn.linear_model import LogisticRegression
    m, y = datos()
    dv = DictVectorizer()
    f = dv.fit_transform([rasgos(x) for x in m])
    # Las palabras que salen en pocos mensajes pesan más
    raro = np.log((len(m) + 1) / (np.asarray((f > 0).sum(0)).ravel() + 1)) + 1
    modelo = LogisticRegression(C=3, class_weight='balanced', max_iter=5000).fit(f.multiply(raro).tocsr(), y)
    escala = 100
    pesos = {}
    for k, w in zip(dv.get_feature_names_out(), modelo.coef_[0] * raro):
        n = int(round(float(w) * escala))
        if abs(n) >= 10:
            pesos[k] = n
    json.dump({'fecha': date.today().isoformat(), 'mensajes': len(m), 'umbral': UMBRAL, 'alto': ALTO, 'base': round(float(modelo.intercept_[0]), 4), 'escala': escala, 'pesos': pesos},
              open('listas/ia.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(len(m), 'mensajes,', len(pesos), 'de', len(dv.get_feature_names_out()), 'rasgos')

if __name__ == '__main__':
    main()
