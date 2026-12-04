# Palacio Ferreyra — web demo

Sitio web del **Museo Superior de Arte Evita — Palacio Ferreyra**, implementado a partir del archivo de Figma [`museo--palacio-ferreyra`](https://www.figma.com/design/UmFY2mB6Vxsm3JmxoAjU6X/museo--palacio-ferreyra).

## Qué incluye

- Home responsive: layout desktop (1280) desde el wireframe de Avance 2 + componentes del diseño en alta
- Exposiciones vigentes del Bloque 3 y muestras que continúan (Mondongo, Azul de ultramar, etc.)
- Login de mentira con validación de contraseña del diseño
- Compra de entradas de mentira en 4 pasos: Fecha → Cantidad → Datos → Pagar
- Confirmación con stub de ticket (localStorage, sin pagos reales)

## Tokens de diseño (Figma)

- Acento `#B50A0A`
- Marca `#0C1A1E`
- Footer `#CFC6B8`
- Celeste de progreso `#C9D8EC`
- Tipografías: Raleway + Libre Baskerville
- Botones y campos con esquinas vivas (`border-radius: 0`)

## Desarrollo

```bash
npm install
npm run dev
```

## Demo de login

Cualquier correo válido + contraseña con mayúscula, minúscula y número (ej. `Museo123`).  
Para forzar error: `error@demo.com`.
