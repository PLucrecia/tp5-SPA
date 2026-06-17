# 🦸 Superheroes SPA — Práctica 6

SPA de personajes de Marvel y DC con MongoDB, Node.js/Express, React + Vite, todo sobre Docker.

## Stack

| Capa       | Tecnología                    |
|------------|-------------------------------|
| Frontend   | React 18 + Vite + React Router |
| Backend    | Node.js + Express             |
| Base de datos | MongoDB 7 (Docker)         |
| Contenedores | Docker + Docker Compose     |
| Web server | Nginx (producción)            |

## Requisitos

- Docker Desktop (o Docker Engine + Compose v2)

## Levantar el proyecto

```bash
# 1. Clonar / acceder al directorio
cd superheroes-spa

# 2. Levantar todos los servicios (MongoDB, backend, frontend)
docker compose up --build

# 3. Acceder a la aplicación
#    Frontend:  http://localhost:3000
#    API REST:  http://localhost:4000/api/superheroes
```

El seed de MongoDB carga automáticamente **41 superhéroes y villanos** (21 Marvel + 20 DC) al primer arranque.

## Rutas del frontend

| Ruta         | Vista                        |
|--------------|------------------------------|
| `/`          | Todos los superhéroes        |
| `/marvel`    | Solo personajes Marvel       |
| `/dc`        | Solo personajes DC           |
| `/hero/:id`  | Detalle del personaje        |

## API REST

| Método | Endpoint                     | Descripción           |
|--------|------------------------------|-----------------------|
| GET    | `/api/superheroes`           | Todos                 |
| GET    | `/api/superheroes?house=marvel` | Filtrar por casa   |
| GET    | `/api/superheroes/:id`       | Detalle               |
| POST   | `/api/superheroes`           | Crear nuevo           |
| PUT    | `/api/superheroes/:id`       | Actualizar            |
| DELETE | `/api/superheroes/:id`       | Eliminar              |

## Estructura del proyecto

```
superheroes-spa/
├── docker-compose.yml
├── docker/
│   └── mongo-init.js          # Seed inicial (41 personajes)
├── backend/
│   ├── Dockerfile
│   ├── server.js
│   ├── models/Superhero.js
│   ├── controllers/
│   └── routes/
└── frontend/
    ├── Dockerfile
    ├── nginx.conf
    └── src/
        ├── components/        # Navbar, HeroCard, Carousel, HeroForm, ConfirmDialog
        ├── pages/             # HeroesPage, HeroDetailPage
        ├── context/           # ToastContext
        └── hooks/             # useApi
```

## Funcionalidades

- ✅ Cards con nombre, identidad real y bio truncada
- ✅ Vista detalle con carrusel de imágenes (cuando hay más de 1)
- ✅ Logo de casa Marvel/DC en vista detalle
- ✅ CRUD completo (crear, editar, eliminar) con confirmación
- ✅ Toast de éxito/error en cada operación
- ✅ Rutas `/`, `/marvel`, `/dc`
- ✅ Filtro por nombre del lado del cliente
- ✅ 41 personajes precargados (Marvel + DC, incluye villanos)
- ✅ Validaciones en backend (nombre, año, casa, mínimo 1 imagen)
- ✅ Responsive mobile
