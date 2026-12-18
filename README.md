# Hotel Aurora

Sitio web de un hotel con habitaciones, servicios, galería y reservas en línea. Proyecto integrador de **Despliegue y Operación (DevOps)**.

## Tecnologías

| Área | Herramienta |
|---|---|
| Interfaz | React 19 + TypeScript |
| Empaquetado | Vite |
| Calidad | Oxlint, Vitest |
| Contenedores | Docker (multi-etapa) + nginx, Docker Compose |
| CI/CD | GitHub Actions (`.github/workflows/ci.yml`) |
| Control de versiones | Git, GitHub, ramas `main` / `develop` / `feature/*`, tags `vX.Y.Z` |

## Entornos

| Entorno | Rama | Cómo se ejecuta |
|---|---|---|
| Desarrollo | `feature/*`, `develop` | `npm run dev` o `docker compose --profile dev up dev` |
| Pruebas | `develop` | CI en cada push/PR (lint, pruebas, build, contenedor) |
| Producción | `main` + tag | `docker compose up -d --build` |

## Pasos para ejecutarlo

```bash
git clone <URL_DEL_REPOSITORIO> && cd hotel_aurora
cp .env.example .env          # ajusta variables (sin credenciales)
docker compose up -d --build  # construye y levanta
```

Abre http://localhost:8080. Verificación post-despliegue:

```bash
docker compose ps                    # estado "healthy"
curl http://localhost:8080/healthz   # responde "ok"
docker compose logs web              # logs de nginx
```

## Desarrollo local

```bash
npm install
npm run dev     # http://localhost:5173
npm run lint
npm test
npm run build
```

El frontend consume `VITE_API_URL` y carga las habitaciones desde MySQL. Si el backend no está disponible,
mantiene habitaciones de ejemplo y permite guardar reservas localmente con una advertencia visible.

Para iniciar el backend con las credenciales de `backend/.env`:

```bash
cd backend
npm start
```

## Flujo de trabajo y versiones

1. Crear rama `feature/nombre` desde `develop`.
2. Commits con prefijo: `feat:`, `fix:`, `docs:`, `ci:`, `test:`.
3. Pull request hacia `develop`; el CI debe pasar y otro integrante revisa.
4. Para publicar: merge a `main` y `git tag v1.0.0 && git push --tags`; poner el mismo valor en `APP_VERSION`.

## Resolución de incidencias

| Síntoma | Causa probable | Solución |
|---|---|---|
| Puerto en uso | `WEB_PORT` ocupado | Cambiar `WEB_PORT` en `.env` |
| Contenedor `unhealthy` | nginx no inició | `docker compose logs web` |
| CI falla en lint o build | Error de código | Abrir el job en la pestaña Actions y leer el paso en rojo |
| Cambios no se ven | Imagen antigua | `docker compose up -d --build` |

## Notas

- Las reservas se envían a `POST /api/reservas` cuando MySQL está disponible.
- Las imágenes reales están en `src/assets` y se usan en habitaciones, hero y galería.
