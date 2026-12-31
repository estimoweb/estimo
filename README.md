# ¿Es timo?

Web gratuita para comprobar si un SMS, WhatsApp o correo es un timo. Pegas el mensaje o subes una captura y te marca lo sospechoso y cómo comprobarlo sin pinchar en nada.

Todo se analiza en el navegador de quien la usa. No hay servidor, ni cookies, ni registro, y el mensaje no se envía a ningún sitio.

- `index.html` versión en español
- `en/index.html` versión en inglés
- `manifest.webmanifest`, `sw.js` e iconos para instalarla como app en el móvil
- `og.png` y `og-en.png` imágenes para la vista previa al compartir el enlace

- `empresas.html` protocolos y ficha de incidente para empresas
- `lector/` lector de capturas Tesseract.js 5.1.1, alojado aquí para no depender de otros servidores
- `listas/` webs de phishing de phishunt.io y Phishing.Database, actualizadas cada día, y `timos-nuevos.txt` con los que añadimos a mano
- `tools/` el programa que actualiza las listas y las pruebas del detector

## Cuánto acierta

Medido entre el 6 y el 11 de diciembre de 2026 con mensajes que no se habían usado para prepararlo. Un timo cuenta como detectado si sale en rojo o como sospechoso.

| Prueba | Timos marcados | Falsas alarmas |
|---|---|---|
| 260 mensajes escritos por Mistral, Lumo y otra IA, con y sin enlace, la última prueba (11 de diciembre) | 124 de 135, 96 en rojo | 11 de 125, 3 en rojo |
| 534 mensajes escritos por Grok, Perplexity y otras IA, con llamadas, correos, SMS y WhatsApp (9 de diciembre) | 303 de 328, 247 en rojo | 39 de 206, 15 en rojo |
| 80 mensajes sin enlace en los que casi todos los timos piden datos, códigos o fotos, la última prueba (7 de diciembre) | 33 de 40 | 8 de 40 |
| Otros 80 mensajes sin enlace de otra IA, con timos que hablan como una persona normal (7 de diciembre) | 37 de 40 | 9 de 40 |
| 80 mensajes sin enlace de otra IA, con timos que hablan como una persona normal, ya con la IA (7 de diciembre) | 38 de 40 | 8 de 40 |
| 80 mensajes escritos por Gemini, ya con la IA (7 de diciembre) | 39 de 40 | 5 de 40 |
| 80 mensajes escritos por otras IA sin conocer el detector | 36 de 40 | 10 de 40 |
| 40 mensajes escritos por otra IA (ChatGPT) | 19 de 20 | 1 de 20 |
| 52 mensajes nuestros, más difíciles | 18 de 26 | 1 de 26 |
| 16 timos reales publicados por INCIBE, la Policía Nacional y la prensa | 12 de 16 | no se midió |
| 80 mensajes sin enlace, en tono de conversación normal | 7 de 40 | 0 de 40 |
| 30 mensajes normales difíciles, después de ampliar las reglas | no se midió | 4 de 30 |

En los mensajes de conversación normal quedan 10 timos sin detectar, y se ven al ejecutar las pruebas. Para esos casos la web hace cuatro preguntas a quien recibió el mensaje. En las demás pruebas se corrigió lo que falló, salvo algunas falsas alarmas de familiares que piden dinero, que siguen saliendo como sospechosas a propósito, así que esas tandas ya no sirven para medir, solo para comprobar que nada empeora. En los timos reales se sustituyó el enlace original por una web inventada, y sus textos no se incluyen aquí. Los timos sin enlace son los que más se escapan.

**La prueba del 9 de diciembre.** Se pidieron mensajes a varias IA y se juntaron 542. Se apartaron 8 que no servían para medir, como los que estaban mal etiquetados o los que podían ser timo o no. Una parte de los lotes repetía los mismos moldes con otro importe, y se dejó tal cual. Contando solo los tres lotes más variados, detectó 128 de 129 timos, y de 50 mensajes normales 2 salieron en rojo y 4 como sospechosos. Después se corrigió lo que falló: los falsos técnicos que quieren entrar en casa o en el router, las inversiones con ganancias garantizadas, los embargos de Hacienda y las amenazas de la DGT, y las falsas alarmas en rojo de familiares que piden poco dinero, de avisos reales del banco y de mensajes que te dan un código. Con esos cambios, en la misma prueba se escapan 3 timos y ningún mensaje normal sale en rojo, aunque 35 salen como sospechosos. Como se corrigió con esos mismos mensajes, esa tanda ya no sirve para medir. Está en `casos.json` como `examen-ia-2026-12-09` y la IA no aprende de ella.

**Mensajes que te dan un código.** Desde el 31 de diciembre, un mensaje como "tu código es 482913" ya no sale como sospechoso. Solo pasa si todas sus palabras son de las normales en esos mensajes. Si trae un enlace, un teléfono, una petición o algo raro, se analiza como los demás. Los mensajes con los que se afinó están en `casos.json` como `examen-codigos-2026-12-31` y no sirven para poner nota.

## La IA

La web en español lleva una IA pequeña hecha por nosotros, en `listas/ia.json`. Es un clasificador de texto que se calcula dentro del móvil. No usa ningún servicio de fuera y el mensaje no se envía a ningún sitio. Solo puede añadir un aviso, nunca quitar lo que encuentran las reglas.

Ha aprendido con 990 mensajes de ejemplo, que están en `tools/casos.json`, `tools/parejas.txt` y `tools/mas-mensajes.txt`. Se entrena con `python3 tools/entrenar.py`. No entiende una conversación como una persona. Mira qué palabras se usan y cómo se combinan.

Se mide con `python3 tools/medir.py`, examinándola siempre de mensajes que no ha visto. Ella sola, sin las reglas, detecta 266 de 417 timos y da 19 falsas alarmas en 573 mensajes normales. Casi todos los escribieron otras IA, así que con mensajes reales puede acertar menos.

Los mensajes de `casos.json` se usan para que aprenda, así que no sirven para ponerle nota. Las tandas cuyo nombre empieza por `examen` quedan fuera del aprendizaje para siempre. Las notas de la tabla de arriba son de antes de añadir la IA, menos las cuatro primeras. En la primera, las reglas solas habrían detectado 26 y dado 7 falsas alarmas. Después se añadieron dos reglas, una para datos personales y otra para fotos de llaves. En la segunda, las reglas solas habrían detectado 36 y dado 8 falsas alarmas, y después se corrigieron los timos y las falsas alarmas que se podían generalizar. En la tercera, las reglas solas habrían detectado 35 y dado 5 falsas alarmas, y después una de ellas se bajó de rojo a ámbar. En la cuarta, los timos eran bastante claros. Detectó los 20 que llevaban enlace y 19 de los 20 que no. Las reglas solas, sin la IA, habrían detectado 37 y dado 4 falsas alarmas. Después se corrigieron 3 falsas alarmas en las reglas, así que esa tanda ya no sirve para medirlas, aunque la IA no aprende de ella.

## Me llaman y no me fío

El botón rojo sirve durante una llamada sospechosa y justo después de colgar. Tocas lo que te están pidiendo, te dice que cuelgues, te da una frase para hacerlo y luego te guía para comprobarlo tú. No escucha la llamada ni guarda lo que se toca. Se abre directamente en esuntimo.es/#llamada. Los consejos siguen los avisos de INCIBE sobre vishing.

## Los códigos QR

Se leen dentro del móvil con [jsQR](https://github.com/cozmo/jsQR) 1.4.0, de código abierto con licencia Apache 2.0. Está copiado en `lector/jsqr.js`. La web enseña adónde lleva el código sin abrirlo.

El botón Escanear un QR abre la cámara y lee el código al apuntar, como cualquier escáner. Si el móvil trae lector propio se usa primero. Lo que ve la cámara no se graba ni se envía. Si no hay permiso o no hay cámara, se puede hacer una foto.

Si el navegador trae su propio lector de códigos, se usa primero. Tampoco sale nada del móvil.

No todos los códigos llevan una web. El detector distingue también wifis, contactos, llamadas, SMS, transferencias, criptomonedas y los códigos que dan acceso a tu WhatsApp, Telegram, Signal o Discord, las eSIM, las citas de calendario, los pagos de otras apps y los enlaces para pagar a una persona por PayPal o Revolut. Cuando un código lleva a una web que no conocemos lo decimos así, sin llamarla timo. Las pruebas se repiten con `node tools/probar-qr.js`.

## Revisar un archivo

El botón Revisar un archivo mira por dentro una factura, un PDF, un documento, un comprimido o una aplicación que te hayan enviado. Elegirlo en la web no lo abre. Todo se hace en el móvil y el archivo no se envía a ningún sitio.

- Qué es de verdad, mirando sus primeros bytes y no el nombre. Así se ve un programa disfrazado de PDF o de foto.
- Trucos del nombre, como la doble extensión de factura.pdf.exe o los caracteres invisibles que dan la vuelta a las letras.
- En los PDF, código que se pone en marcha solo, órdenes para abrir programas, archivos escondidos, contraseña y enlaces a webs.
- En los documentos de Office, macros, objetos incrustados y plantillas que se descargan de internet al abrirlo.
- En los ZIP, programas dentro, contraseña y comprimidos dentro de comprimidos.
- Aplicaciones de Android, accesos directos de Windows, imágenes de disco, páginas web y SVG con código.

También calcula la huella SHA-256 del archivo para buscarla en VirusTotal. Solo se envía la huella, y solo si la persona toca el botón. Solo reconoce trampas conocidas, así que nunca dice que un archivo sea seguro. Las pruebas se repiten con `node tools/probar-archivos.js` y usan archivos de mentira que imitan a los de verdad.

## Repetir las pruebas

Para repetir las pruebas hace falta Node.js

```
node tools/probar.js
node tools/probar-qr.js
node tools/probar-archivos.js
```

## Seguridad

La página lleva una CSP que solo permite su propio código y conexiones a este mismo sitio. Para avisar de un fallo, mira `SECURITY.md`.

Publicada con GitHub Pages. Las fuentes de los timos de ejemplo son los avisos de INCIBE, enlazados en la propia web.

Esta herramienta busca señales típicas de estafa, pero no puede garantizar que un mensaje sea seguro. Ante la duda, llama gratis al 017 de INCIBE.

## Uso del código

El código es público para que cualquiera pueda revisarlo y comprobar que la web hace lo que dice. No es de uso libre. © 2026 esuntimo.es, todos los derechos reservados. Si quieres usarlo, abre un aviso en GitHub.

El lector de la carpeta `lector/` es de otros autores y tiene su propia licencia, Apache 2.0. Las webs de phishing de `listas/` vienen de los proyectos citados arriba y siguen sus condiciones.
