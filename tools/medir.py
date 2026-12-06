# Mide la IA con mensajes que no ha visto. Se ejecuta desde la carpeta principal con: python3 tools/medir.py
# Parte los mensajes en diez grupos. Aprende con nueve, se examina del que falta y repite hasta pasar por todos.
# Cada pareja de parejas.txt va entera al mismo grupo, para que no se examine de un tema que acaba de ver.
# Después examina la IA publicada con las tandas de casos.json que empiezan por "examen", que nunca se usan para aprender.
import json, math
import numpy as np
from sklearn.feature_extraction import DictVectorizer
from sklearn.linear_model import LogisticRegression
from entrenar import UMBRAL, datos, rasgos

def resumen(nombre, y, aviso):
    t, n = (y == 1).sum(), (y == 0).sum()
    vp, fp = (aviso & (y == 1)).sum(), (aviso & (y == 0)).sum()
    print('%s\n  Timos detectados   %d de %d (%.0f %%)\n  Se escapan         %d\n  Falsas alarmas     %d de %d (%.1f %%)\n  De cada 100 avisos, aciertan %.0f' % (nombre, vp, t, 100 * vp / max(1, t), t - vp, fp, n, 100 * fp / max(1, n), 100 * vp / max(1, vp + fp)))

m, y, grupo = datos(con_grupo=True)
y, grupo = np.array(y), np.array(grupo)
f = DictVectorizer().fit_transform([rasgos(x) for x in m]).tocsr()
g = np.unique(grupo)
np.random.RandomState(1).shuffle(g)
parte = dict((x, i % 10) for i, x in enumerate(g))
parte = np.array([parte[x] for x in grupo])
p = np.zeros(len(m))
for k in range(10):
    tr = parte != k
    raro = np.log((tr.sum() + 1) / (np.asarray((f[tr] > 0).sum(0)).ravel() + 1)) + 1
    x = f.multiply(raro).tocsr()
    p[~tr] = LogisticRegression(C=3, class_weight='balanced', max_iter=5000).fit(x[tr], y[tr]).predict_proba(x[~tr])[:, 1]
resumen('La IA sola, sin las reglas y con mensajes que no ha visto', y, p >= UMBRAL)

examen = [x for x in json.load(open('tools/casos.json', encoding='utf-8')) if x['tanda'].startswith('examen')]
if examen:
    ia = json.load(open('listas/ia.json', encoding='utf-8'))
    nota = np.array([1 / (1 + math.exp(-ia['base'] - sum(v * ia['pesos'].get(k, 0) / ia['escala'] for k, v in rasgos(x['mensaje']).items()))) for x in examen])
    resumen('La IA publicada con las tandas de examen', np.array([int(x['tipo'] == 'timo') for x in examen]), nota >= ia['umbral'])
else:
    print('Todavía no hay ninguna tanda de examen')
