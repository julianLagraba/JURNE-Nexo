# NEXO — demo de frontend

Producto digital de **Jurne Studio** para agencias y estudios creativos. Permite
**compartir entregables, recibir devoluciones y registrar aprobaciones por versión**.

Demo funcional de frontend, responsive y navegable. Todos los datos son ficticios,
viven en un estado compartido y se persisten en `localStorage`.

## Stack

- **Next.js** (App Router) + **TypeScript**
- **Tailwind CSS**
- **Lucide** (iconos)
- Fuentes **Syne** y **Urbanist** (Google Fonts)

## Cómo ejecutar

```bash
npm install
npm run dev
```

Abrí **http://localhost:3000/acceso** (o `http://localhost:3000`, redirige solo).

## Desde dónde empezar la demo

1. **Acceso** (`/acceso`): entrá como estudio o abrí el portal del cliente.
2. **Panel del estudio** (`/estudio/inicio`): proyectos, entregables, clientes,
   actividad y configuración.
3. **Portal del cliente** (`/portal`): filtrado por el cliente seleccionado.
4. **Revisión directa** (`/revision/[token]`): aprobá o pedí cambios desde el celular.

### Recorrido sugerido

1. Entrar como estudio y abrir un proyecto.
2. Crear un entregable, guardarlo como **borrador** y publicar `v1`.
3. Abrir su enlace de revisión como cliente (ancho móvil).
4. **Solicitar cambios** y verificar devolución y estado en el panel.
5. Publicar `v2` y comprobar que `v1` conserva su historial.
6. **Aprobar `v2`** y verificar el resultado en portal, detalle, Inicio y Actividad.
7. Recargar: el estado se conserva (`localStorage`).
8. Probar filtros, rutas directas y **Restablecer demo** (en Configuración).

## Rutas

| Ruta | Pantalla |
|---|---|
| `/acceso` | Acceso / demo |
| `/estudio/inicio` | Inicio del estudio |
| `/estudio/proyectos` | Proyectos |
| `/estudio/proyectos/[id]` | Detalle de proyecto |
| `/estudio/entregables` | Entregables |
| `/estudio/entregables/[id]` | Detalle de entregable |
| `/estudio/clientes` | Clientes |
| `/estudio/actividad` | Actividad |
| `/estudio/configuracion` | Configuración |
| `/portal` | Inicio del cliente |
| `/portal/proyectos/[id]` | Detalle de proyecto (cliente) |
| `/revision/[token]` | Revisión directa |

## Alcance

Esta iteración es **solo frontend**. Quedan fuera: backend, base de datos,
autenticación real, almacenamiento remoto, notificaciones, integraciones,
suscripciones y pagos. También se dejan para más adelante el chat, las anotaciones
sobre piezas, la comparación visual de versiones y la gestión avanzada de tareas.

> Nota: Next.js se sirve solo como runtime del frontend. Los avisos de `npm audit`
> sobre el paquete `next` refieren a características de servidor (image optimizer,
> server actions, middleware) que esta demo no utiliza.
