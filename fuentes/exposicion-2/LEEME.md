# Fuentes de `presentacion-exposicion-2.html`

- `00_pre.html` … `10_post.html`: partes de `presentacion-emove.html` (motor, mapa, estilos) que se reutilizan.
- `deck2.html`: las 15 diapositivas, con las notas del orador (el guion) y la fuente de cada dato (`data-fuente`).
- `new.css` y `new.js`: estilos y animaciones de los componentes nuevos.
- `build2.py`: arma el HTML final. Necesita los íconos Phosphor (`npm pack @phosphor-icons/core@2.1.1`, carpeta `assets/regular`):

```
python3 -I build2.py fuentes/exposicion-2 <carpeta assets/regular> presentacion-exposicion-2.html
```

- `shoot.js`, `verify.js`, `extra.js`, `nums.js`: verificación con Playwright (capturas, tamaño de texto, desbordes, vista del orador, celular, cifras).
