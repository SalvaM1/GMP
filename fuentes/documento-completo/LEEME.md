# Fuentes de `TPI_GMP_E-MOVE_Completo.docx`

Documento Word con el formato del documento de mejora (`referencias/TPI_GMP_E-MOVE_Etapa4_8.pdf`): portada UTN, índice, las matrices del Miro de las etapas 1 a 4 y, al final, el documento de mejora (puntos 4 a 6).

## Cómo se armó

1. **Miro → `raw/*.json`.** Las 16 tablas se leyeron con el conector de Miro (`canvas_read_as_svg`) el 26/11/2026. El Cuadro 1 anterior de la Matriz 4 (reemplazado) no se incluye.
2. **`parse.py`** convierte cada tabla a celdas → `grids.json`.
3. **`normalize.py`** arma los bloques de las matrices → `miro_doc.json`.
   - El texto no se modifica.
   - Solo se restituyen los saltos de renglón que el Miro pierde al exportar listas (por ejemplo «…horarios picoReducir…»). Son 52 cortes.
4. **`mejora_parse.py`** extrae del PDF del documento de mejora los títulos, párrafos, listas y tablas → `mejora.json`. Las tablas se leen por las líneas y los rellenos del PDF.
5. **`build.js`** genera el `.docx` con docx-js. **`toc.py`** toma del render las páginas de cada título para que el índice salga completo (es necesaria una segunda pasada).

```
python3 -I parse.py raw/m123.json raw/m4a.json raw/m4b.json
python3 -I normalize.py
python3 -I mejora_parse.py ../../referencias/TPI_GMP_E-MOVE_Etapa4_8.pdf
node build.js salida.docx                     # 1.ª pasada
soffice --headless --convert-to pdf salida.docx && python3 -I toc.py salida.pdf
node build.js salida.docx                     # 2.ª pasada con el índice
```

## Verificación

- Los 1.123 párrafos de las tablas del Miro están en el Word.
- Los 507 bloques del documento de mejora también.
- La comparación se hizo sin espacios, para que los saltos restituidos no cuenten como diferencia.

## Qué no se incluye del tablero

- Los comentarios del docente y las notas adhesivas («Revisión finalizada», etc.).
- El Cuadro 1 anterior.
- El BPMN anterior, que está tachado con una X.
- La imagen de referencia «Mapa de tendencias».
- La fila de íconos del SIPOC.

## Imágenes

`build.js` usa `img/fig1`, `img/fig2` e `img/fig3` (.png o .jpg) si existen; si no, deja el recuadro para pegarlas. Ya están cargadas las tres: `img/fig1.jpg` (Mapa de Procesos), `img/fig2.png` (BPMN corregido) e `img/fig3.png` (esquema de IT, recortado de la página 11 del PDF original a 300 ppp).

Recuadros:

1. Mapa de Procesos (Etapa 1).
2. BPMN corregido (Etapa 2).
3. Esquema de IT (la Figura 1 del PDF original, que en este documento pasa a ser la Figura 3).

## PDF

`TPI_GMP_E-MOVE_Completo.pdf` se exporta del mismo `.docx` con LibreOffice. Para que pagine igual que Word, Georgia se reemplaza por Gelasio (misma métrica; `npm pack @fontsource/gelasio`, convertida a TTF), con un alias de fontconfig `Georgia → Gelasio`. Arial se reemplaza por Liberation Sans, que también tiene la misma métrica.
