# Disponibilidad Backend – Proyecto Parqueos UMG

## 1) Nombre del servicio
**Service Name (Docker/Compose):** `disponibilidad-backend`  
**Responsable:** Equipo Disponibilidad – Back End

## 2) Descripción breve
Servicio API para consultar disponibilidad de espacios de parqueo (demo inicial).

## 3) Endpoint base y rutas
**Puerto interno (obligatorio):** 3000  
**Ruta pública (Nginx):** /api/disponibilidad/

### Endpoints
| Método | Ruta | Descripción |
|---|---|---|
| GET | /health | Healthcheck del servicio |
| GET | /spaces | Demo de espacios |

✅ Obligatorio: `GET /health` debe responder 200.

## 4) Variables de entorno
Incluye `.env.example` (sin secretos).
- NODE_ENV
- PORT=3000

## 5) Docker (obligatorio)
Build:
docker build -t disponibilidad-backend:local .

Run local (solo prueba):
docker run --rm -p 3001:3000 disponibilidad-backend:local

## 6) Pruebas rápidas
curl -i http://localhost:3001/health
curl -i http://localhost:3001/spaces
