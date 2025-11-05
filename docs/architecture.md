## Arquitectura del CRM con Integración de WhatsApp

### Objetivos Clave
- **CRM colaborativo** multiusuario con roles jerárquicos (Administrador, Supervisor, Operador, Analista).
- **Gestión integral de leads** con segmentación, estados personalizados y embudo configurable.
- **Flujos conversacionales** para automatizar respuestas (bot inicial + handoff a operador).
- **Integración con WhatsApp Business Cloud API** para sincronizar mensajes entrantes/salientes y soportar notas internas invisibles al cliente.
- **Analítica operativa y comercial** con métricas de conversión, tiempos de respuesta y productividad por operador.

### Stack Tecnológico Propuesto
- **Frontend**: React (Vite) + TypeScript, Zustand para estado global, React Query para datos, Chakra UI para UI, React Router.
- **Backend**: Node.js + Express + TypeScript. Autenticación JWT + Refresh Tokens, class-validator para DTOs, Prisma como ORM.
- **Base de Datos**: PostgreSQL.
- **Infraestructura y Mensajería**: Webhooks de WhatsApp Business Cloud API, colas (BullMQ sobre Redis) para procesar mensajes y disparar flujos.
- **Observabilidad**: Winston + Pino-pretty para logs, Prometheus métricas (a futuro).

### Módulos Principales
1. **Auth y Gestión de Usuarios**
   - Registro de compañías (multi-tenant opcional, configurable).
   - Roles y permisos basados en ACL.
   - MFA opcional con TOTP.

2. **Gestión de Leads**
   - Modelo Lead con estados personalizables.
   - Campos personalizados (custom fields) por compañía.
   - Actividades y tareas asociadas.

3. **Inbox Omnicanal (WhatsApp)**
   - Sincronización bidireccional de mensajes.
   - Panel de conversaciones en tiempo real.
   - Notas internas invisibles al cliente (`internalNotes`).
   - Asignación automática/manual de conversaciones.

4. **Constructor de Flujos**
   - Editor visual basado en nodos (guardado como JSON DSL).
   - Motor de ejecución que procesa eventos y envía mensajes/template.

5. **Analítica**
   - Dashboards de conversiones, SLA, actividad por operador.
   - Exposición de endpoints agregados para BI.

### Arquitectura Lógica
- **Frontend** consume API REST/GraphQL y WebSocket para eventos.
- **Backend API** maneja recursos CRUD, autenticación, analytics.
- **Servicio de Webhooks** recibe eventos de WhatsApp y encola trabajos.
- **Worker/Flow Engine** procesa jobs: automatizaciones, métricas, notificaciones.
- **DB** centraliza entidades (usuarios, leads, mensajes, flujos, roles).
- **Cache/Queues** con Redis para sesiones, throttling, jobs.

### Integraciones WhatsApp
- Uso de `messages` endpoint para envíos.
- Webhook `/webhooks/whatsapp` para mensajes entrantes.
- Manejo de plantillas preaprobadas para proactividad.
- Rotación de tokens y refresco programado.

### Seguridad y Cumplimiento
- Tokens firmados (RSA) y refresh stores.
- Rate limiting por IP y por usuario.
- Auditorías y logging de acciones críticas.

### Roadmap Inicial
1. Scaffold backend y frontend.
2. Implementar auth básica + roles.
3. CRUD de leads + pipeline.
4. Inbox con notas internas.
5. Integración webhook y envío WA (sandbox).
6. Dashboards iniciales.
7. Hardening y despliegue.
