# WhatsApp CRM

Plataforma CRM colaborativa con integración a WhatsApp Business Cloud API. Incluye backend en Node.js/Express + Prisma y frontend en React (Vite) con Chakra UI.

## Estructura

- `server/`: API REST, autenticación JWT, roles, leads, conversaciones, analytics, flujos.
- `client/`: Aplicación React con dashboard, inbox, flujo conversacional, analítica y configuración.
- `docs/`: Arquitectura y notas técnicas.

## Requisitos

- Node.js 18+
- PostgreSQL 14+
- Redis 6+
- Cuenta o sandbox de WhatsApp Business Cloud API

## Backend (`server/`)

```bash
cd server
npm install
npx prisma generate
cp .env.example .env # Actualiza secretos y credenciales
npm run dev
```

Endpoints clave:

- `POST /api/auth/signup | signin | refresh | signout`
- `GET /api/leads` (filtros por estado) y `POST /api/leads`
- `GET /api/conversations` + `POST /api/conversations/:id/messages` + `POST /api/conversations/:id/internal-notes`
- `GET /api/analytics/overview | operators | funnels`
- `GET /api/flows` + `POST /api/flows` + `POST /api/flows/:id/toggle`
- `POST /api/webhooks/whatsapp` (webhook entrante)

## Frontend (`client/`)

```bash
cd client
npm install
npm run dev
```

El Vite dev server está configurado para hacer proxy a `http://localhost:4000/api`.

## Integración WhatsApp

1. Configura en Meta Developer el webhook apuntando a `https://<tu-dominio>/api/webhooks/whatsapp` con el verify token definido en `.env`.
2. Registra plantillas en el panel de WhatsApp Business y usa `WhatsAppService` para enviar mensajes template.
3. El flujo de mensajes entrantes se enruta al servicio de conversaciones, creando notas internas invisibles para el cliente.

## Próximos pasos

- Implementar ejecución real del motor de flujos (worker BullMQ) y nodos condicionales.
- Añadir tests (unitarios con Jest, e2e con Playwright/Postman).
- Internacionalización UI y soporte multitenant completo.
- Gestionar archivos medios (adjuntos) y plantillas multimedia.
- Despliegue con Docker Compose (PostgreSQL + Redis + API + Frontend) y CI/CD.
