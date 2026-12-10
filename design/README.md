# Sacramento Software — sitio estático

Sitio exportado del diseño. No tiene paso de build: se sirve tal cual.

- `index.html`: la página.
- `support.js`: el runtime que dibuja la página en el navegador.
- `vendor/`: React 18.3.1, ReactDOM 18.3.1 y Babel standalone 7.29.0, incluidos localmente (no depende de unpkg). `support.js` los carga con verificación de integridad (SRI).
- `_ds/`: sistema de diseño (tokens, tipografías, componentes).
- `assets/`: logo y logos de proyectos.

## Probar en local

```bash
npx serve .
```

## Desplegar en Vercel

### Opción A: desde la terminal

```bash
npm i -g vercel
cd sacramento-site
vercel          # crea el proyecto y genera una URL de preview
vercel --prod   # publica en producción
```

En las preguntas del asistente: sin framework ("Other"), sin comando de build, directorio de salida `.`.

### Opción B: desde GitHub

1. Subí esta carpeta a un repo nuevo.
2. En Vercel: Add New → Project → importá el repo.
3. Framework Preset: **Other**. Build Command: vacío. Output Directory: `.`.
4. Deploy. Cada push a `main` vuelve a publicar.

### Dominio propio

Project → Settings → Domains → agregá el dominio y cargá en tu proveedor DNS los registros que indica Vercel.
