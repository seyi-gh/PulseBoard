<div align="center">

# PulseBoard Frontend

Frontend de PulseBoard, un dashboard de analitica e-commerce en tiempo real con graficas, filtros, exportacion CSV y soporte para cold start en Render Free.

<p>
	<img src="https://img.shields.io/badge/Status-Active-16a34a?style=for-the-badge" alt="Status Active">
	<img src="https://img.shields.io/badge/Project-Production%20Ready-2563eb?style=for-the-badge" alt="Project Ready">
	<img src="https://img.shields.io/badge/Realtime-WebSocket-0ea5e9?style=for-the-badge" alt="Realtime">
</p>

<p>
	<img src="https://img.shields.io/badge/Vite-8.x-646cff?style=flat-square&logo=vite&logoColor=white" alt="Vite 8.x">
	<img src="https://img.shields.io/badge/React-19.x-149eca?style=flat-square&logo=react" alt="React 19.x">
	<img src="https://img.shields.io/badge/TypeScript-6.x-3178c6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 6.x">
	<img src="https://img.shields.io/badge/Tailwind%20CSS-4.x-38bdf8?style=flat-square&logo=tailwindcss&logoColor=0b1120" alt="Tailwind CSS 4.x">
	<img src="https://img.shields.io/badge/Axios-1.15.x-5a29e4?style=flat-square" alt="Axios 1.15.x">
	<img src="https://img.shields.io/badge/Recharts-3.8.x-22c55e?style=flat-square" alt="Recharts 3.8.x">
</p>

</div>

## Demo

- Frontend desplegable en cualquier proveedor estatico (Render, Vercel, Netlify).
- En produccion necesita apuntar al backend real con `VITE_API_URL` y, opcionalmente, `VITE_WS_URL`.
- En local usa el proxy de Vite hacia `http://localhost:4000`.

## Tabla de contenido

1. [Vision del proyecto](#vision-del-proyecto)
2. [Que muestra el dashboard](#que-muestra-el-dashboard)
3. [Stack y versiones](#stack-y-versiones)
4. [Arquitectura frontend](#arquitectura-frontend)
5. [Cold start en Render Free](#cold-start-en-render-free)
6. [Integracion con backend](#integracion-con-backend)
7. [Ejecucion local](#ejecucion-local)
8. [Scripts disponibles](#scripts-disponibles)
9. [Estructura del proyecto](#estructura-del-proyecto)
10. [Buenas practicas de seguridad](#buenas-practicas-de-seguridad)

## Vision del proyecto

PulseBoard Frontend fue construido para visualizar metricas de negocio con enfoque operativo:

- Vista clara de KPIs principales.
- Visualizaciones por fecha, region y categoria.
- Actualizacion en tiempo real por WebSocket.
- Exportacion de series en CSV.
- Manejo de backend dormido en planes gratuitos.

## Que muestra el dashboard

- Total de ventas.
- Usuarios activos.
- Total de ordenes.
- Ingresos por region (bar chart).
- Ingresos por categoria (pie chart).
- Ventas por fecha (line chart).

## Stack y versiones

| Tecnologia | Version | Uso principal |
| --- | --- | --- |
| Vite | 8.x | Tooling y bundling |
| React | 19.x | UI declarativa |
| TypeScript | 6.x | Tipado estatico |
| Tailwind CSS | 4.x | Estilos utilitarios |
| Axios | 1.15.x | Consumo de API REST |
| Recharts | 3.8.x | Visualizacion de datos |
| ESLint | 9.x | Calidad de codigo |

## Arquitectura frontend

### Capa de datos

- Cliente HTTP centralizado en `src/lib/api.ts`.
- Hook `useMetrics` para carga y refetch de metricas.
- Exportacion CSV con endpoint dedicado.

### Capa realtime

- Hook `useWebSocket` para recibir `metrics_update`.
- Reconexion automatica controlada.
- Activacion condicional de WS para evitar ruido durante cold start.

### Capa de interfaz

- `App.tsx` orquesta filtros, KPIs y charts.
- Componentes desacoplados por tipo de grafica.
- Feedback visual de estados (loading, error, wake, success).

## Cold start en Render Free

La UI incluye soporte nativo para cuando el backend entra en sleep:

- Aviso temporal abajo a la izquierda al abrir la app.
- Boton **Despertar servidor** cuando la API no responde.
- Reintentos automaticos contra `/health`.
- Recarga de metricas al detectar que el servidor desperto.

Esto evita que el usuario piense que la pagina esta rota cuando en realidad el backend esta iniciando.

## Integracion con backend

Endpoints utilizados por el frontend:

- `GET /api/metrics`
- `GET /api/metrics/export`
- `GET /health`
- `WS /ws`

## Variables de entorno

Define estas variables en tu proveedor de despliegue:

- `VITE_API_URL` para el backend HTTP, por ejemplo `https://tu-backend.onrender.com/api`
- `VITE_WS_URL` para el WebSocket, por ejemplo `wss://tu-backend.onrender.com/ws`

Si `VITE_WS_URL` no se define, el frontend lo deriva automaticamente desde `VITE_API_URL`.

## Ejecucion local

### Requisitos

- Node.js 20+
- npm 10+

### 1) Instalar dependencias

```bash
npm install
```

### 2) Ejecutar en desarrollo

```bash
npm run dev
```

Abrir: `http://localhost:5173`

## Scripts disponibles

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

## Estructura del proyecto

```text
src/
	components/
		charts/
			SalesLineChart.tsx
			RegionBarChart.tsx
			CategoryPieChart.tsx
		ui/
			Filters.tsx
			StatCard.tsx
	hooks/
		useMetrics.ts
		useWebSocket.ts
	lib/
		api.ts
	types/
		index.ts
	App.tsx
	main.tsx
```

## Buenas practicas de seguridad

- No almacenar secretos en el frontend.
- Consumir backend por HTTPS en produccion.
- Reforzar CORS y origin checks en backend.
- Evitar exponer `.env` en el repositorio.

## Autor

Desarrollado como proyecto de portafolio y producto real por Seyi.

