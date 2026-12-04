# Palacio Ferreyra

Sitio del **Museo Superior de Arte Evita — Palacio Ferreyra** (TFI). App Vite con React, armada desde el archivo de Figma [museo--palacio-ferreyra](https://www.figma.com/design/UmFY2mB6Vxsm3JmxoAjU6X/museo--palacio-ferreyra): home, login de mentira y compra de entradas en 4 pasos. No hay pagos reales; el estado queda en `localStorage`.

Versión online: [palacio-ferreyra.vercel.app](https://palacio-ferreyra.vercel.app/)

El código está en GitHub. Para verlo también en `github.io` hay que activar Pages en [Settings → Pages](https://github.com/pipimarquez/Palacioferreyra/settings/pages) y elegir **GitHub Actions** como fuente.

## Cómo correrlo

Requisitos: Node.js 22 o superior.

```bash
npm install
npm run dev
```

El servidor de desarrollo queda en `http://localhost:5173`.

Para la build de producción:

```bash
npm run build
npm run preview
```

## Demo de login

Cualquier correo válido y una contraseña con mayúscula, minúscula y número (por ejemplo `Museo123`). Para forzar un error usá `error@demo.com`.
