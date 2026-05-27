# Voidwatch POS Tracker

Aplicacion web local para rastrear POS, citadels, estructuras vulnerables y timers.

## Desarrollo

```bash
npm install
npm run dev
```

## Build local sin backend

```bash
npm run build
```

El build genera `dist/index.html` como archivo autocontenido. Puede abrirse localmente en el navegador o subirse a cualquier servidor estatico.

## Datos

- Persistencia local: `localStorage`
- Exportacion: JSON con estructuras, timers, configuracion, idioma, version y fecha
- Importacion: valida formato y pide confirmacion antes de reemplazar datos
- Impuestos: registro mensual local con deudores, pagos, fechas y progreso recaudado
