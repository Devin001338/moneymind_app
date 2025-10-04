# Plan de Implementación - Money Mind Web

Este documento describe el plan de implementación por fases para el desarrollo de la plataforma `money_mind_web`, basado en los requerimientos funcionales y técnicos definidos.

## Fase 0: Configuración del Proyecto y Arquitectura Base

**Objetivo:** Establecer una base sólida y escalable para el proyecto, configurando las herramientas esenciales y la estructura inicial.

- **Hito 0.1: Inicialización del Proyecto**
  - [x] Inicializar proyecto Next.js 14 con App Router.
  - [x] Configurar TypeScript con modo estricto (`tsconfig.json`).
  - [x] Configurar ESLint y Prettier para mantener la calidad del código.
  - [x] Instalar dependencias clave: `supabase`, `prisma`, `zod`, `tailwind-css`, `shadcn/ui`.

- **Hito 0.2: Configuración del Backend (Supabase)**
  - [x] Crear proyecto en Supabase.
  - [x] Definir el esquema completo de la base de datos usando Prisma (`schema.prisma`).
  - [x] Aplicar el esquema a la base de datos de Supabase (`prisma db push`).
  - [x] Implementar la instancia singleton del cliente de Prisma (`lib/prisma.ts`).

- **Hito 0.3: Estructura y UI Base**
  - [x] Definir la estructura de carpetas del proyecto (`@/components`, `@/lib`, `@/app`, etc.).
  - [x] Configurar Tailwind CSS y `shadcn/ui`.
  - [x] Crear layouts principales para la aplicación y el panel de administración.

---

## Fase 1: MVP del Backend y Panel de Administración

**Objetivo:** Construir el núcleo del sistema de gestión para administradores, permitiendo la administración de usuarios y licencias.

- **Hito 1.1: Autenticación y Roles (Admin)**
  - [x] Implementar API para registro, inicio de sesión y recuperación de contraseña usando Supabase Auth.
  - [x] Crear middleware para proteger las rutas del panel de administración (`/admin`), validando el rol de administrador.
  - [x] Implementar la lógica de roles en el backend.

- **Hito 1.2: Panel de Administración (CRUDs Esenciales)**
  - [x] **Gestión de Usuarios:**
    - API y UI para listar, buscar y filtrar usuarios (RF-239 a RF-247).
    - UI para ver detalles de un usuario (RF-248 a RF-250).
    - API y UI para suspender/reactivar usuarios (RF-252, RF-253).
  - [x] **Gestión de Planes:**
    - API y UI para el CRUD completo de planes de licencia (RF-289 a RF-294).
  - [x] **Gestión de Licencias:**
    - API y UI para crear y asignar licencias manualmente a los usuarios (RF-268 a RF-273).
    - API y UI para ver el listado de licencias y su estado (RF-262 a RF-267).
    - API y UI para gestionar licencias existentes (renovar, suspender, modificar).

- **Hito 1.3: Implementación de Multi-tenancy (RLS)**
  - [x] Aplicar políticas de Row Level Security (RLS) en Supabase para las tablas principales (`Worker`, `Loan`, `Payment`, `Transaction`) para aislar los datos por `user_id` (RF-215 a RF-224).
  - [x] Validar que las políticas RLS funcionen correctamente en las APIs.
  - [x] Crear suite completa de pruebas con Jest para validar RLS.
  - [x] Implementar scripts de setup y validación de RLS.

---

## Fase 2: Funcionalidad Principal para el Usuario (Online-First)

**Objetivo:** Desarrollar las características clave que el usuario final utilizará para gestionar sus finanzas, asumiendo que siempre hay conexión a internet.

- **Hito 2.1: Autenticación de Usuario Final**
  - [x] Implementar UI para registro e inicio de sesión de usuarios finales.
  - [x] Crear middleware para proteger las rutas de la aplicación del cliente.

- **Hito 2.2: Gestión de Trabajadores**
  - [x] API y UI para el CRUD de trabajadores (RF-010 a RF-014).
  - [x] UI para listar, buscar y filtrar trabajadores (RF-015 a RF-018).

- **Hito 2.3: Gestión de Préstamos y Pagos**
  - [x] API y UI para el CRUD de préstamos (RF-019 a RF-024).
  - [x] API y UI para registrar pagos y actualizar saldos (RF-025 a RF-030).
  - [x] UI para consultar el historial de préstamos y pagos (RF-031 a RF-036).

- **Hito 2.4: Gestión de Ingresos y Egresos**
  - [ ] API y UI para el CRUD de categorías y transacciones (RF-037, RF-038, RF-041).
  - [ ] Implementar la lógica de backend para registrar préstamos y pagos como transacciones automáticas (RF-039, RF-040).

---

## Fase 3: Dashboards, Reportes y Personalización

**Objetivo:** Enriquecer la experiencia del usuario con visualizaciones de datos, reportes y opciones de configuración.

- **Hito 3.1: Dashboard de Usuario**
  - [ ] Implementar los componentes del dashboard con las métricas principales (RF-048 a RF-054).
  - [ ] Crear sistema de alertas para préstamos vencidos y por vencer (RF-055, RF-056).

- **Hito 3.2: Reportes y Exportación**
  - [ ] Lógica de backend para generar los datos de los reportes quincenales y financieros (RF-042 a RF-047, RF-058, RF-059).
  - [ ] Implementar la exportación a PDF y Excel usando librerías como `jspdf` y `xlsx` (RF-060, RF-061).

- **Hito 3.3: Configuración de Usuario**
  - [ ] UI y API para que el usuario configure su perfil, negocio y preferencias (RF-104 a RF-109).

---

## Fase 4: Implementación del Modo Offline y PWA

**Objetivo:** Transformar la aplicación en una PWA con capacidad offline completa, implementando la persistencia local y el motor de sincronización. Esta es la fase más compleja.

- **Hito 4.1: Arquitectura del Cliente para Offline**
  - [ ] Integrar `Dexie.js` para la gestión de la base de datos local (IndexedDB).
  - [ ] Definir los esquemas de las tablas locales que reflejen los de Prisma, añadiendo campos de estado de sincronización (`syncStatus`, `localId`).
  - [ ] Implementar un "repositorio" o capa de abstracción de datos que decida si leer/escribir en Dexie o en la API de Next.js según el estado de la conexión.

- **Hito 4.2: Service Worker y PWA**
  - [ ] Configurar `next-pwa` para generar el Service Worker y el `manifest.json` (RF-155, RF-156).
  - [ ] Implementar estrategias de caché con Workbox:
    - `CacheFirst` para assets estáticos (CSS, JS, fuentes) (RF-161).
    - `NetworkFirst` con fallback a caché para las llamadas a la API (RF-162).

- **Hito 4.3: Motor de Sincronización**
  - [ ] Crear una cola de operaciones (Sync Queue) en IndexedDB para almacenar todas las mutaciones (Crear, Actualizar, Eliminar) realizadas offline (RF-139).
  - [ ] Implementar un proceso en background (usando el Service Worker o un Web Worker) que:
    - Detecte la recuperación de la conexión (RF-137).
    - Procese la cola de operaciones, enviándolas a la API de Supabase en orden (RF-140).
    - Maneje reintentos automáticos en caso de fallo (RF-144).
  - [ ] Implementar la lógica de sincronización "delta" para descargar solo los datos cambiados desde el servidor.
  - [ ] Implementar la estrategia de resolución de conflictos "Last Write Wins" (RF-146).

- **Hito 4.4: UI para el Estado Offline**
  - [ ] Implementar los indicadores visuales de estado (online/offline, pendiente de sincronizar, sincronizado) (RF-131, RF-197 a RF-202).
  - [ ] Implementar notificaciones de estado de la sincronización (RF-203 a RF-206).

---

## Fase Optimización: Rendimiento y Escalabilidad

**Objetivo:** Optimizar el rendimiento del sistema para manejar mayor carga de usuarios y mejorar la experiencia general. Implementar mejoras críticas de rendimiento identificadas en producción.

**Contexto:** Se han identificado problemas de rendimiento críticos incluyendo consultas N+1, falta de índices, carga excesiva de datos y componentes no optimizados. Esta fase debe implementarse antes de la Fase 5.

### **Problemas Críticos Identificados:**

- Consultas N+1 en APIs de usuarios y licencias
- Falta de índices en campos de búsqueda frecuentes
- Carga de datos masivos en componentes (historial completo, logs)
- Falta de memoización en componentes React
- Consultas secuenciales en lugar de paralelas
- Ausencia de caché para datos frecuentes

### **Métricas de Éxito:**

- Tiempo de carga inicial: < 2 segundos
- Tiempo de búsqueda: < 500ms
- Tiempo de paginación: < 300ms
- Reducción de consultas DB: 60%
- Reducción de uso de memoria: 40%

### **Hito Opt-1: Optimización Crítica de Base de Datos (Día 1-2)**

**Objetivo:** Resolver problemas de rendimiento más críticos en la capa de datos.

- **Tarea Opt-1.1: Añadir Índices Estratégicos**
  - [ ] Crear índices para búsquedas frecuentes:
    ```sql
    CREATE INDEX CONCURRENTLY idx_users_email_active ON users(email, is_active);
    CREATE INDEX CONCURRENTLY idx_users_role_active ON users(role, is_active);
    CREATE INDEX CONCURRENTLY idx_users_created_at_desc ON users(created_at DESC);
    CREATE INDEX CONCURRENTLY idx_licenses_user_status ON licenses(user_id, status);
    CREATE INDEX CONCURRENTLY idx_licenses_end_date ON licenses(end_date);
    CREATE INDEX CONCURRENTLY idx_license_history_license_created ON license_history(license_id, created_at DESC);
    CREATE INDEX CONCURRENTLY idx_auth_logs_user_timestamp ON auth_logs(user_id, timestamp DESC);
    ```
  - [ ] Validar mejora en consultas de búsqueda
  - **Tiempo estimado:** 2 horas
  - **Riesgo:** Bajo (índices pueden crearse concurrentemente)

- **Tarea Opt-1.2: Optimizar Consultas N+1 en APIs**
  - [ ] Refactorizar `/api/admin/users` para usar joins eficientes
  - [ ] Optimizar `/api/admin/users/[userId]` para cargar datos en paralelo
  - [ ] Implementar lazy loading para secciones pesadas (historial, logs)
  - [ ] Reducir includes innecesarios en consultas principales
  - **Tiempo estimado:** 4 horas
  - **Dependencias:** Opt-1.1 completado

- **Tarea Opt-1.3: Implementar Paginación Inteligente**
  - [ ] Añadir cursor-based pagination para listas grandes
  - [ ] Implementar virtual scrolling en componentes de tabla
  - [ ] Optimizar límites de paginación por defecto
  - **Tiempo estimado:** 3 horas

### **Hito Opt-2: Optimización de APIs y Caché (Día 3-4)**

**Objetivo:** Mejorar la eficiencia de las APIs y añadir estrategias de caché.

- **Tarea Opt-2.1: Implementar Caché de Aplicación**
  - [ ] Configurar Redis/Upstash para caché de datos frecuentes
  - [ ] Implementar `unstable_cache` de Next.js para datos estáticos
  - [ ] Crear wrapper de caché para consultas de planes y configuraciones
  - **Tiempo estimado:** 4 horas
  - **Prerrequisitos:** Configurar Redis en entorno

- **Tarea Opt-2.2: Optimizar Serialización de Respuestas**
  - [ ] Implementar transformación selectiva de datos en APIs
  - [ ] Reducir payload de respuestas eliminando campos innecesarios
  - [ ] Comprimir respuestas JSON grandes
  - **Tiempo estimado:** 2 horas

- **Tarea Opt-2.3: Implementar API Lazy Loading**
  - [ ] Crear endpoints segmentados para datos de usuario
  - [ ] Implementar carga bajo demanda para historiales extensos
  - [ ] Añadir prefetching inteligente para navegación
  - **Tiempo estimado:** 3 horas

### **Hito Opt-3: Optimización de Frontend (Día 5-6)**

**Objetivo:** Mejorar el rendimiento del lado cliente.

- **Tarea Opt-3.1: Implementar Memoización React**
  - [ ] Añadir `React.memo` a componentes de lista
  - [ ] Implementar `useMemo` para cálculos costosos
  - [ ] Optimizar re-renders en componentes de tabla
  - **Tiempo estimado:** 3 horas

- **Tarea Opt-3.2: Optimizar Gestión de Estado**
  - [ ] Implementar caché local para búsquedas recientes
  - [ ] Mejorar debouncing en inputs de búsqueda
  - [ ] Añadir invalidación inteligente de caché
  - **Tiempo estimado:** 2 horas

- **Tarea Opt-3.3: Implementar Virtualización**
  - [ ] Configurar `react-window` para listas grandes
  - [ ] Implementar virtual scrolling en tablas de usuarios
  - [ ] Optimizar renderizado de componentes pesados
  - **Tiempo estimado:** 3 horas

### **Hito Opt-4: Monitoreo y Validación (Día 7)**

**Objetivo:** Establecer métricas de rendimiento y monitoreo continuo.

- **Tarea Opt-4.1: Implementar Logging de Rendimiento**
  - [ ] Añadir middleware para medir tiempos de respuesta
  - [ ] Configurar logging de consultas lentas
  - [ ] Implementar alertas para degradación de rendimiento
  - **Tiempo estimado:** 2 horas

- **Tarea Opt-4.2: Crear Suite de Pruebas de Rendimiento**
  - [ ] Tests de carga para APIs críticas
  - [ ] Benchmarks de componentes React
  - [ ] Validación de métricas de éxito
  - **Tiempo estimado:** 3 horas

- **Tarea Opt-4.3: Documentar Optimizaciones**
  - [ ] Actualizar guías de mejores prácticas
  - [ ] Documentar estrategias de caché implementadas
  - [ ] Crear checklist de mantenimiento de rendimiento
  - **Tiempo estimado:** 1 hora

### **Estrategia de Implementación y Rollback**

#### **Orden de Implementación:**

1. **Comenzar con Opt-1.1** (índices) - Menor riesgo, mayor impacto
2. **Opt-1.2** (consultas) - Requiere índices previos
3. **Opt-2.1** (caché) - Puede implementarse en paralelo
4. **Opt-3.1** (memoización) - Mejora UX inmediata
5. **Opt-4.1** (monitoreo) - Para validar mejoras

#### **Plan de Rollback:**

- **Índices:** `DROP INDEX CONCURRENTLY` (sin downtime)
- **Código:** Git revert commits individuales
- **Configuración:** Variables de entorno para deshabilitar caché
- **Base de datos:** Scripts de rollback preparados

#### **Testing Strategy:**

- **Pre-implementación:** Baseline de métricas actuales
- **Por hito:** Tests de regresión y benchmarks
- **Post-optimización:** Validación de métricas objetivo
- **Monitoreo continuo:** Alertas en degradación >10%

#### **Timeline Detallado:**

```
Día 1: Opt-1.1 (Índices) + Opt-1.3 (Paginación)
Día 2: Opt-1.2 (Consultas N+1)
Día 3: Opt-2.1 (Caché) + Opt-2.2 (Serialización)
Día 4: Opt-2.3 (Lazy Loading) + Opt-3.1 (Memoización)
Día 5: Opt-3.2 (Estado) + Opt-3.3 (Virtualización)
Día 6: Opt-4.1 (Logging) + Opt-4.2 (Tests)
Día 7: Opt-4.3 (Documentación) + Validación Final
```

#### **Riesgos y Mitigación:**

- **Riesgo:** Índices ralentizan writes temporalmente
  - **Mitigación:** Crear `CONCURRENTLY`, monitorear impacto
- **Riesgo:** Caché sirve datos stale
  - **Mitigación:** TTLs cortos, invalidación manual
- **Riesgo:** Optimizaciones rompen funcionalidad
  - **Mitigación:** Tests exhaustivos, feature flags

#### **Recursos Necesarios:**

- **Equipo:** 1 desarrollador backend, 1 frontend
- **Infraestructura:** Redis/Upstash para caché
- **Herramientas:** Monitoring (Vercel Analytics, custom logging)
- **Tiempo:** 1 semana dedicada

---

## Fase 5: Post-Lanzamiento y Mantenimiento

**Objetivo:** Añadir funcionalidades avanzadas, optimizar y mantener la plataforma.

- **Hito 5.1: Funcionalidades Avanzadas del Panel de Admin**
  - [ ] Implementar dashboard ejecutivo y reportes analíticos (RF-325 a RF-335).
  - [ ] Desarrollar el módulo de logs y auditoría (RF-344 a RF-348).
  - [ ] Implementar el sistema de tickets de soporte (RF-349 a RF-354).

- **Hito 5.2: Seguridad y Respaldos**
  - [ ] Implementar 2FA para administradores (RF-360).
  - [ ] Configurar backups automáticos en Supabase (RF-114).

- **Hito 5.3: Optimización y Pruebas**
  - [ ] Realizar pruebas de carga y estrés.
  - [ ] Optimizar rendimiento de la base de datos con índices adicionales.
  - [ ] Escribir pruebas unitarias y de integración para las lógicas críticas.

```

```
