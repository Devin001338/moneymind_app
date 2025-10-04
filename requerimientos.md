# Requisitos Funcionales - Plataforma de Gestión de Préstamos

## 1. Sistema de Autenticación y Licencias

### 1.1 Gestión de Licencias

- **RF-001**: El sistema debe validar que el usuario tenga una licencia activa antes de permitir el acceso a la aplicación
- **RF-002**: El sistema debe verificar el estado de la licencia en cada inicio de sesión
- **RF-003**: El sistema debe mostrar mensaje de error y bloquear acceso si la licencia es inválida o expirada
- **RF-004**: El sistema debe permitir diferentes tipos de licencias (mensual, anual, vitalicia)
- **RF-005**: El sistema debe enviar notificaciones de vencimiento de licencia con 7 y 3 días de anticipación

### 1.2 Autenticación de Usuarios

- **RF-006**: El sistema debe permitir registro de usuarios con email y contraseña
- **RF-007**: El sistema debe permitir inicio de sesión con credenciales validadas
- **RF-008**: El sistema debe implementar recuperación de contraseña por email
- **RF-009**: El sistema debe mantener sesión activa en múltiples dispositivos simultáneamente

## 2. Gestión de Trabajadores

### 2.1 Registro de Trabajadores

- **RF-010**: El sistema debe permitir agregar nuevos trabajadores con información básica (nombre, cédula, teléfono, cargo)
- **RF-011**: El sistema debe permitir editar información de trabajadores existentes
- **RF-012**: El sistema debe permitir activar/desactivar trabajadores sin eliminar su historial
- **RF-013**: El sistema debe validar que no existan trabajadores duplicados por cédula
- **RF-014**: El sistema debe permitir agregar notas o comentarios sobre cada trabajador

### 2.2 Consulta de Trabajadores

- **RF-015**: El sistema debe mostrar listado completo de trabajadores activos
- **RF-016**: El sistema debe permitir buscar trabajadores por nombre o cédula
- **RF-017**: El sistema debe mostrar el total adeudado por cada trabajador en el listado
- **RF-018**: El sistema debe permitir filtrar trabajadores por estado (activo/inactivo)

## 3. Gestión de Préstamos

### 3.1 Registro de Préstamos

- **RF-019**: El sistema debe permitir crear nuevo préstamo asociado a un trabajador
- **RF-020**: El sistema debe registrar: monto prestado, tasa de interés, fecha del préstamo
- **RF-021**: El sistema debe calcular automáticamente el monto total a pagar (capital + interés)
- **RF-022**: El sistema debe permitir definir plazo o fecha de vencimiento del préstamo
- **RF-023**: El sistema debe permitir agregar descripción o motivo del préstamo
- **RF-024**: El sistema debe generar un número único de préstamo automáticamente

### 3.2 Gestión de Pagos

- **RF-025**: El sistema debe permitir registrar pagos parciales o totales de préstamos
- **RF-026**: El sistema debe actualizar automáticamente el saldo pendiente al registrar un pago
- **RF-027**: El sistema debe registrar fecha y hora de cada pago
- **RF-028**: El sistema debe permitir agregar notas a cada pago registrado
- **RF-029**: El sistema debe marcar el préstamo como "Pagado" cuando el saldo llegue a cero
- **RF-030**: El sistema debe mantener historial completo de todos los pagos realizados

### 3.3 Consultas de Préstamos

- **RF-031**: El sistema debe mostrar todos los préstamos activos con saldo pendiente
- **RF-032**: El sistema debe permitir ver historial de préstamos pagados
- **RF-033**: El sistema debe mostrar detalle completo de cada préstamo (montos, interés, pagos realizados)
- **RF-034**: El sistema debe permitir filtrar préstamos por trabajador
- **RF-035**: El sistema debe permitir filtrar préstamos por rango de fechas
- **RF-036**: El sistema debe mostrar suma total de dinero prestado actualmente

## 4. Control de Ingresos y Egresos

### 4.1 Registro de Transacciones

- **RF-037**: El sistema debe permitir registrar ingresos con: monto, fecha, categoría, descripción
- **RF-038**: El sistema debe permitir registrar egresos con: monto, fecha, categoría, descripción
- **RF-039**: El sistema debe clasificar automáticamente los pagos de préstamos como ingresos
- **RF-040**: El sistema debe clasificar automáticamente los préstamos otorgados como egresos
- **RF-041**: El sistema debe permitir categorías personalizadas de ingresos/egresos

### 4.2 Reportes Financieros

- **RF-042**: El sistema debe generar reporte de ingresos totales por período (diario, semanal, mensual, quincenal)
- **RF-043**: El sistema debe generar reporte de egresos totales por período
- **RF-044**: El sistema debe calcular y mostrar balance general (ingresos - egresos)
- **RF-045**: El sistema debe mostrar desglose de ingresos por categoría
- **RF-046**: El sistema debe mostrar desglose de egresos por categoría
- **RF-047**: El sistema debe generar reporte de ingresos por intereses generados

## 5. Panel de Control (Dashboard)

### 5.1 Vista Principal

- **RF-048**: El sistema debe mostrar resumen de préstamos activos vs pagados
- **RF-049**: El sistema debe mostrar total de dinero prestado actualmente
- **RF-050**: El sistema debe mostrar total de dinero por cobrar (capital + interés)
- **RF-051**: El sistema debe mostrar lista de préstamos próximos a vencer
- **RF-052**: El sistema debe mostrar trabajadores con mayor deuda
- **RF-053**: El sistema debe mostrar gráfico de evolución de préstamos en el tiempo
- **RF-054**: El sistema debe mostrar balance financiero del período actual

### 5.2 Alertas y Notificaciones

- **RF-055**: El sistema debe alertar sobre préstamos vencidos
- **RF-056**: El sistema debe notificar préstamos próximos a vencer (3 días antes)
- **RF-057**: El sistema debe mostrar contador de préstamos pendientes de cobro

## 6. Reportes de Quincena

### 6.1 Generación de Reportes

- **RF-058**: El sistema debe generar reporte quincenal automático con todos los préstamos activos
- **RF-059**: El sistema debe mostrar por trabajador: monto adeudado, pagos realizados, saldo pendiente
- **RF-060**: El sistema debe permitir exportar reporte quincenal a PDF
- **RF-061**: El sistema debe permitir exportar reporte a Excel
- **RF-062**: El sistema debe calcular totales generales del período quincenal
- **RF-063**: El sistema debe permitir generar reporte de cualquier período personalizado

### 6.2 Cálculos Automatizados

- **RF-064**: El sistema debe calcular automáticamente descuentos de nómina por préstamos
- **RF-065**: El sistema debe sugerir monto de descuento quincenal según saldo y plazo
- **RF-066**: El sistema debe proyectar fecha de pago completo según abonos regulares

## 7. Sincronización Multi-dispositivo

### 7.1 Sincronización de Datos

- **RF-067**: El sistema debe sincronizar automáticamente datos entre todos los dispositivos del usuario
- **RF-068**: El sistema debe funcionar offline y sincronizar cuando haya conexión
- **RF-069**: El sistema debe notificar al usuario cuando los datos se sincronicen exitosamente
- **RF-070**: El sistema debe resolver conflictos de sincronización priorizando el cambio más reciente
- **RF-071**: El sistema debe mantener backup automático en la nube

### 7.2 Acceso Multi-dispositivo

- **RF-072**: El sistema debe permitir acceso desde navegador web (computador)
- **RF-073**: El sistema debe ser responsive para uso en celular
- **RF-074**: El sistema debe permitir instalar como PWA en dispositivos móviles
- **RF-075**: El sistema debe mantener sesión activa en múltiples dispositivos

## 8. Panel de Administración

### 8.1 Gestión de Usuarios y Licencias

- **RF-076**: El panel debe permitir ver listado de todos los usuarios registrados
- **RF-077**: El panel debe permitir activar/desactivar usuarios
- **RF-078**: El panel debe permitir crear y asignar licencias a usuarios
- **RF-079**: El panel debe permitir renovar licencias existentes
- **RF-080**: El panel debe permitir revocar licencias activas
- **RF-081**: El panel debe mostrar dashboard con métricas de usuarios activos
- **RF-082**: El panel debe mostrar estadísticas de licencias (activas, vencidas, por vencer)

### 8.2 Gestión de Planes

- **RF-083**: El panel debe permitir crear diferentes tipos de planes de licencia
- **RF-084**: El panel debe permitir configurar duración y precio de cada plan
- **RF-085**: El panel debe permitir activar/desactivar planes
- **RF-086**: El panel debe permitir modificar características de cada plan

### 8.3 Monitoreo y Reportes Administrativos

- **RF-087**: El panel debe mostrar total de usuarios registrados
- **RF-088**: El panel debe mostrar usuarios activos vs inactivos
- **RF-089**: El panel debe generar reporte de ingresos por licencias
- **RF-090**: El panel debe permitir ver actividad de cada usuario (último acceso)
- **RF-091**: El panel debe permitir buscar usuarios por nombre o email
- **RF-092**: El panel debe mostrar alertas de licencias por vencer

### 8.4 Configuración del Sistema

- **RF-093**: El panel debe permitir configurar parámetros globales de la aplicación
- **RF-094**: El panel debe permitir enviar notificaciones masivas a usuarios
- **RF-095**: El panel debe mantener log de acciones administrativas realizadas

## 9. Búsquedas y Filtros

### 9.1 Funcionalidades de Búsqueda

- **RF-096**: El sistema debe incluir barra de búsqueda global accesible desde cualquier módulo
- **RF-097**: El sistema debe permitir búsqueda por nombre de trabajador en todo el sistema
- **RF-098**: El sistema debe permitir filtros combinados (trabajador + fecha + estado)
- **RF-099**: El sistema debe mostrar resultados de búsqueda en tiempo real

## 10. Exportación de Datos

### 10.1 Exportación de Reportes

- **RF-100**: El sistema debe permitir exportar cualquier reporte a PDF
- **RF-101**: El sistema debe permitir exportar listados a Excel
- **RF-102**: El sistema debe incluir logo y datos del negocio en reportes exportados
- **RF-103**: El sistema debe permitir imprimir directamente desde el navegador

## 11. Configuración de Usuario

### 11.1 Preferencias

- **RF-104**: El sistema debe permitir al usuario configurar su información de negocio
- **RF-105**: El sistema debe permitir configurar formato de fecha preferido
- **RF-106**: El sistema debe permitir configurar moneda y formato numérico
- **RF-107**: El sistema debe permitir al usuario cambiar su contraseña
- **RF-108**: El sistema debe permitir configurar notificaciones por email
- **RF-109**: El sistema debe permitir configurar tasas de interés predeterminadas

## 12. Seguridad y Respaldos

### 12.1 Seguridad

- **RF-110**: El sistema debe encriptar información sensible en la base de datos
- **RF-111**: El sistema debe cerrar sesión automáticamente por inactividad
- **RF-112**: El sistema debe registrar log de accesos al sistema
- **RF-113**: El sistema debe proteger rutas mediante verificación de licencia válida

### 12.2 Respaldos

- **RF-114**: El sistema debe realizar backup automático diario de toda la información
- **RF-115**: El sistema debe permitir al usuario descargar respaldo de sus datos
- **RF-116**: El sistema debe mantener historial de respaldos por al menos 30 días

# Requisitos Funcionales Adicionales - Modo Offline y Persistencia de Sesión

## 13. Persistencia de Sesión

### 13.1 Gestión de Sesión Permanente

- **RF-117**: El sistema debe mantener la sesión activa indefinidamente una vez el usuario inicie sesión
- **RF-118**: El sistema debe almacenar el token de autenticación de forma segura en el dispositivo
- **RF-119**: El sistema debe validar automáticamente la sesión al abrir la aplicación sin pedir credenciales
- **RF-120**: El sistema debe permitir al usuario cerrar sesión manualmente cuando lo desee
- **RF-121**: El sistema debe mantener sesiones independientes en cada dispositivo
- **RF-122**: El sistema debe invalidar la sesión solo si la licencia expira o el usuario cierra sesión manualmente
- **RF-123**: El sistema debe refrescar automáticamente el token de autenticación antes de que expire

### 13.2 Seguridad de Sesión Persistente

- **RF-124**: El sistema debe encriptar los tokens de sesión almacenados localmente
- **RF-125**: El sistema debe validar la integridad del token en cada operación crítica
- **RF-126**: El sistema debe detectar si el token fue manipulado y solicitar nuevo inicio de sesión

## 14. Modo Offline Completo

### 14.1 Funcionamiento Sin Conexión

- **RF-127**: El sistema debe funcionar completamente sin conexión a internet después del primer inicio de sesión
- **RF-128**: El sistema debe almacenar todos los datos localmente en IndexedDB del navegador
- **RF-129**: El sistema debe permitir crear, editar y eliminar registros en modo offline
- **RF-130**: El sistema debe almacenar en caché todos los assets necesarios (CSS, JS, imágenes)
- **RF-131**: El sistema debe mostrar indicador visual del estado de conexión (online/offline)
- **RF-132**: El sistema debe funcionar como PWA instalable en cualquier dispositivo

### 14.2 Almacenamiento Local

- **RF-133**: El sistema debe mantener una copia completa de la base de datos del usuario en IndexedDB
- **RF-134**: El sistema debe almacenar:
  - Todos los trabajadores y su información
  - Todos los préstamos activos e históricos
  - Todos los pagos registrados
  - Todos los ingresos y egresos
  - Configuración del usuario
  - Datos de la licencia
- **RF-135**: El sistema debe optimizar el almacenamiento local para soportar grandes volúmenes de datos
- **RF-136**: El sistema debe implementar límites de almacenamiento y alertar al usuario si se acerca al límite

### 14.3 Sincronización Inteligente

- **RF-137**: El sistema debe detectar automáticamente cuando hay conexión a internet
- **RF-138**: El sistema debe sincronizar todos los cambios locales con Supabase cuando se detecte conexión
- **RF-139**: El sistema debe usar cola de sincronización (queue) para operaciones pendientes
- **RF-140**: El sistema debe sincronizar en orden cronológico las operaciones realizadas offline
- **RF-141**: El sistema debe marcar operaciones como "pendientes de sincronizar" con indicador visual
- **RF-142**: El sistema debe mostrar progreso de sincronización en tiempo real
- **RF-143**: El sistema debe notificar al usuario cuando la sincronización se complete exitosamente
- **RF-144**: El sistema debe reintentar automáticamente sincronizaciones fallidas

### 14.4 Resolución de Conflictos

- **RF-145**: El sistema debe detectar conflictos cuando el mismo registro fue modificado en diferentes dispositivos
- **RF-146**: El sistema debe aplicar estrategia "último cambio gana" (Last Write Wins) por defecto
- **RF-147**: El sistema debe usar timestamps precisos para determinar qué cambio es más reciente
- **RF-148**: El sistema debe mantener log de conflictos resueltos para auditoría
- **RF-149**: El sistema debe permitir al usuario revisar y resolver conflictos manualmente si es necesario

### 14.5 Sincronización Incremental

- **RF-150**: El sistema debe sincronizar solo los cambios (delta sync), no toda la base de datos
- **RF-151**: El sistema debe mantener marca de tiempo de última sincronización
- **RF-152**: El sistema debe descargar solo registros nuevos o modificados desde la última sincronización
- **RF-153**: El sistema debe usar compresión para reducir datos transferidos durante sincronización
- **RF-154**: El sistema debe priorizar sincronización de datos críticos (préstamos, pagos) sobre datos menos importantes

## 15. Service Worker y PWA

### 15.1 Progressive Web App

- **RF-155**: El sistema debe registrar Service Worker para funcionalidad offline
- **RF-156**: El sistema debe incluir manifest.json con configuración completa de PWA
- **RF-157**: El sistema debe permitir instalación en dispositivos iOS, Android y Desktop
- **RF-158**: El sistema debe funcionar igual que una app nativa una vez instalado
- **RF-159**: El sistema debe actualizar automáticamente el Service Worker en background
- **RF-160**: El sistema debe cachear todas las rutas de la aplicación

### 15.2 Estrategias de Caché

- **RF-161**: El sistema debe usar estrategia "Cache First" para assets estáticos
- **RF-162**: El sistema debe usar estrategia "Network First" para datos dinámicos con fallback a caché
- **RF-163**: El sistema debe pre-cachear recursos críticos durante la instalación
- **RF-164**: El sistema debe limpiar caché antigua cuando se actualice la aplicación
- **RF-165**: El sistema debe permitir al usuario limpiar caché manualmente desde configuración

## 16. Gestión de Datos Offline

### 16.1 CRUD Offline

- **RF-166**: El sistema debe permitir crear trabajadores completamente offline
- **RF-167**: El sistema debe permitir crear préstamos completamente offline
- **RF-168**: El sistema debe permitir registrar pagos completamente offline
- **RF-169**: El sistema debe permitir registrar ingresos/egresos completamente offline
- **RF-170**: El sistema debe generar IDs únicos localmente (UUID) para evitar conflictos
- **RF-171**: El sistema debe validar todos los datos localmente antes de guardar

### 16.2 Búsqueda y Consultas Offline

- **RF-172**: El sistema debe permitir búsquedas instantáneas en datos locales
- **RF-173**: El sistema debe indexar datos locales para búsquedas rápidas
- **RF-174**: El sistema debe generar reportes completamente offline usando datos locales
- **RF-175**: El sistema debe calcular totales y estadísticas offline

### 16.3 Exportación Offline

- **RF-176**: El sistema debe permitir exportar reportes a PDF completamente offline
- **RF-177**: El sistema debe permitir generar Excel offline
- **RF-178**: El sistema debe permitir imprimir reportes offline

## 17. Validación de Licencia Offline

### 17.1 Caché de Licencia

- **RF-179**: El sistema debe almacenar información de licencia localmente
- **RF-180**: El sistema debe validar licencia localmente cuando no hay conexión
- **RF-181**: El sistema debe permitir uso de la aplicación offline incluso si no puede verificar licencia en línea
- **RF-182**: El sistema debe almacenar fecha de última verificación de licencia
- **RF-183**: El sistema debe sincronizar estado de licencia cuando se detecte conexión
- **RF-184**: El sistema debe bloquear acceso si la licencia local indica expiración
- **RF-185**: El sistema debe permitir período de gracia de 7 días offline antes de bloquear por falta de verificación

### 17.2 Renovación de Licencia

- **RF-186**: El sistema debe verificar y actualizar estado de licencia automáticamente cuando hay conexión
- **RF-187**: El sistema debe notificar al usuario si la licencia fue renovada mientras estaba offline
- **RF-188**: El sistema debe alertar al usuario si necesita conectarse para verificar licencia

## 18. Optimización de Rendimiento Offline

### 18.1 Rendimiento Local

- **RF-189**: El sistema debe cargar la interfaz en menos de 2 segundos en modo offline
- **RF-190**: El sistema debe responder a interacciones del usuario instantáneamente
- **RF-191**: El sistema debe paginar resultados largos para mantener rendimiento
- **RF-192**: El sistema debe usar lazy loading para componentes no críticos
- **RF-193**: El sistema debe optimizar consultas a IndexedDB

### 18.2 Gestión de Memoria

- **RF-194**: El sistema debe liberar memoria de datos no utilizados
- **RF-195**: El sistema debe implementar virtual scrolling para listas largas
- **RF-196**: El sistema debe limitar cantidad de registros en memoria simultáneamente

## 19. Indicadores de Estado

### 19.1 Feedback Visual

- **RF-197**: El sistema debe mostrar badge con número de operaciones pendientes de sincronizar
- **RF-198**: El sistema debe mostrar indicador de "Guardado localmente" al crear/editar registros offline
- **RF-199**: El sistema debe mostrar indicador de "Sincronizado" cuando la operación se suba a la nube
- **RF-200**: El sistema debe usar colores distintos para datos sincronizados vs pendientes
- **RF-201**: El sistema debe mostrar timestamp de última sincronización exitosa
- **RF-202**: El sistema debe mostrar velocidad de sincronización (registros por segundo)

### 19.2 Notificaciones

- **RF-203**: El sistema debe notificar cuando se pierda la conexión
- **RF-204**: El sistema debe notificar cuando se recupere la conexión
- **RF-205**: El sistema debe notificar cuando la sincronización falle con opción de reintentar
- **RF-206**: El sistema debe notificar cuando todos los datos estén sincronizados

## 20. Recuperación y Manejo de Errores

### 20.1 Manejo de Errores Offline

- **RF-207**: El sistema debe manejar errores de sincronización de forma elegante
- **RF-208**: El sistema debe permitir al usuario reintentar operaciones fallidas manualmente
- **RF-209**: El sistema debe mantener log de errores de sincronización
- **RF-210**: El sistema debe mostrar mensajes de error claros y accionables

### 20.2 Recuperación de Datos

- **RF-211**: El sistema debe mantener backup local automático de IndexedDB
- **RF-212**: El sistema debe permitir restaurar datos desde backup local
- **RF-213**: El sistema debe detectar corrupción de datos locales y ofrecer resincronización completa
- **RF-214**: El sistema debe validar integridad de datos locales al iniciar la aplicación

---

## Arquitectura Técnica Recomendada para Offline

### Stack Tecnológico Actualizado:

- **Frontend**: Next.js 14+ con App Router
- **Base de Datos Local**: Dexie.js (wrapper de IndexedDB) para mejor manejo de datos offline
- **Estado Global**: Zustand con persist middleware para persistir estado
- **Service Worker**: Workbox para gestión avanzada de caché
- **Sincronización**: Custom sync engine con cola de operaciones
- **PWA**: next-pwa para configuración automática
- **Backend**: Supabase con Realtime para sincronización
- **Validación**: Zod para validación de datos en cliente y servidor

### Estrategia de Sincronización:

1. **Operaciones locales primero** (Optimistic UI)
2. **Cola de sincronización** con retry automático
3. **Conflict resolution** basada en timestamps
4. **Sincronización bidireccional** (local → cloud y cloud → local)
5. **Delta sync** para eficiencia

# Requisitos Funcionales Actualizados - Multi-tenancy y Panel de Administración

## 21. Separación de Datos por Usuario (Multi-tenancy)

### 21.1 Aislamiento de Datos

- **RF-215**: El sistema debe mantener datos completamente separados entre usuarios diferentes
- **RF-216**: El sistema debe implementar Row Level Security (RLS) en Supabase para cada tabla
- **RF-217**: Cada registro debe tener un campo `user_id` que identifique al propietario
- **RF-218**: El sistema debe filtrar automáticamente todos los datos por el `user_id` del usuario autenticado
- **RF-219**: El sistema debe prevenir que un usuario acceda a datos de otro usuario
- **RF-220**: El sistema debe validar permisos a nivel de base de datos y aplicación

### 21.2 Políticas de Seguridad

- **RF-221**: Cada tabla debe tener política RLS que permita SELECT solo de registros propios
- **RF-222**: Cada tabla debe tener política RLS que permita INSERT solo con el user_id del usuario autenticado
- **RF-223**: Cada tabla debe tener política RLS que permita UPDATE solo de registros propios
- **RF-224**: Cada tabla debe tener política RLS que permita DELETE solo de registros propios
- **RF-225**: El sistema debe auditar intentos de acceso no autorizado

### 21.3 Sincronización Multi-usuario

- **RF-226**: La sincronización offline debe descargar solo datos del usuario autenticado
- **RF-227**: La sincronización debe subir cambios con el user_id correcto automáticamente
- **RF-228**: El sistema debe limpiar datos locales al cerrar sesión
- **RF-229**: El sistema debe prevenir mezcla de datos entre diferentes sesiones en el mismo dispositivo

## 22. Panel de Administración - Estructura General

### 22.1 Acceso al Panel

- **RF-230**: El panel de administración debe tener URL separada (ej: /admin)
- **RF-231**: El sistema debe validar rol de administrador antes de permitir acceso al panel
- **RF-232**: El panel debe tener autenticación separada con credenciales de administrador
- **RF-233**: El sistema debe registrar todos los accesos al panel de administración
- **RF-234**: El panel debe tener diseño responsive adaptado a gestión administrativa

### 22.2 Dashboard Administrativo Principal

- **RF-235**: El panel debe mostrar métricas clave en cards resumidos:
  - Total de usuarios registrados
  - Usuarios con licencia activa
  - Usuarios con licencia vencida
  - Usuarios sin licencia
  - Ingresos totales por licencias
  - Ingresos del mes actual
  - Licencias por vencer (próximos 7 días)
  - Nuevos registros del mes
- **RF-236**: El panel debe mostrar gráficos de tendencias:
  - Registro de usuarios por mes (últimos 12 meses)
  - Renovaciones de licencias por mes
  - Ingresos por mes
  - Distribución de tipos de licencia
- **RF-237**: El panel debe mostrar tabla de actividad reciente (últimos 50 registros)
- **RF-238**: El panel debe permitir filtrar métricas por rango de fechas

## 23. Módulo de Gestión de Usuarios

### 23.1 Listado de Usuarios

- **RF-239**: El panel debe mostrar tabla paginada con todos los usuarios registrados
- **RF-240**: La tabla debe mostrar columnas:
  - ID de usuario
  - Nombre completo
  - Email
  - Fecha de registro
  - Estado de licencia (Activa/Vencida/Sin licencia)
  - Tipo de plan
  - Fecha de vencimiento
  - Último acceso
  - Acciones
- **RF-241**: El panel debe permitir ordenar usuarios por cualquier columna
- **RF-242**: El panel debe mostrar 50 usuarios por página con paginación
- **RF-243**: El panel debe mostrar contador total de usuarios

### 23.2 Búsqueda y Filtros de Usuarios

- **RF-244**: El panel debe incluir barra de búsqueda en tiempo real por:
  - Nombre
  - Email
  - ID de usuario
- **RF-245**: El panel debe permitir filtros combinados:
  - Estado de licencia (Activa/Vencida/Sin licencia/Todas)
  - Tipo de plan (Mensual/Anual/Vitalicia/Todos)
  - Rango de fechas de registro
  - Usuarios activos/inactivos
- **RF-246**: El panel debe permitir limpiar todos los filtros con un botón
- **RF-247**: El panel debe mantener filtros aplicados al cambiar de página

### 23.3 Detalles de Usuario

- **RF-248**: El panel debe permitir ver detalle completo de cada usuario en modal o página separada
- **RF-249**: El detalle debe mostrar:
  - Información personal completa
  - Historial de licencias (todas las licencias asignadas)
  - Historial de pagos
  - Estadísticas de uso (número de préstamos, trabajadores, transacciones)
  - Dispositivos donde ha iniciado sesión
  - Log de actividad (últimos 100 accesos)
- **RF-250**: El panel debe mostrar gráfico de actividad del usuario en el tiempo

### 23.4 Acciones sobre Usuarios

- **RF-251**: El panel debe permitir editar información básica del usuario
- **RF-252**: El panel debe permitir suspender cuenta de usuario temporalmente
- **RF-253**: El panel debe permitir reactivar cuenta suspendida
- **RF-254**: El panel debe permitir eliminar usuario y todos sus datos (con confirmación)
- **RF-255**: El panel debe permitir resetear contraseña de usuario
- **RF-256**: El panel debe permitir enviar email directo al usuario
- **RF-257**: El panel debe permitir agregar notas internas sobre el usuario
- **RF-258**: El panel debe registrar todas las acciones administrativas en log de auditoría

## 24. Módulo de Gestión de Licencias

### 24.1 Dashboard de Licencias

- **RF-259**: El módulo debe mostrar métricas de licencias:
  - Total de licencias activas
  - Total de licencias vencidas
  - Licencias por vencer esta semana
  - Licencias por vencer este mes
  - Tasa de renovación
  - Ingresos totales por licencias
- **RF-260**: El módulo debe mostrar gráfico de distribución de tipos de licencia
- **RF-261**: El módulo debe mostrar gráfico de vencimientos proyectados (próximos 3 meses)

### 24.2 Listado de Licencias

- **RF-262**: El panel debe mostrar tabla con todas las licencias del sistema
- **RF-263**: La tabla debe mostrar:
  - ID de licencia
  - Usuario asignado
  - Tipo de plan
  - Fecha de inicio
  - Fecha de vencimiento
  - Estado (Activa/Vencida/Suspendida)
  - Días restantes
  - Precio pagado
  - Acciones
- **RF-264**: El panel debe permitir filtrar licencias por:
  - Estado
  - Tipo de plan
  - Rango de fechas de vencimiento
  - Usuario específico
- **RF-265**: El panel debe permitir ordenar por cualquier columna
- **RF-266**: El panel debe resaltar licencias próximas a vencer en color naranja
- **RF-267**: El panel debe resaltar licencias vencidas en color rojo

### 24.3 Crear Nueva Licencia

- **RF-268**: El panel debe permitir crear licencia manualmente desde formulario
- **RF-269**: El formulario debe solicitar:
  - Selección de usuario (autocompletado)
  - Tipo de plan
  - Duración (días) o fecha de vencimiento específica
  - Precio (opcional)
  - Notas internas
- **RF-270**: El sistema debe validar que el usuario existe antes de crear licencia
- **RF-271**: El sistema debe generar código único de licencia automáticamente
- **RF-272**: El sistema debe enviar email de confirmación al usuario al crear licencia
- **RF-273**: El sistema debe activar la licencia inmediatamente al crearla

### 24.4 Renovar Licencia

- **RF-274**: El panel debe permitir renovar licencia existente
- **RF-275**: Al renovar, el sistema debe:
  - Extender fecha de vencimiento desde la fecha actual de vencimiento
  - Mantener historial de renovaciones
  - Generar nuevo registro de pago si aplica
  - Enviar email de confirmación
- **RF-276**: El panel debe permitir renovación masiva de múltiples licencias seleccionadas
- **RF-277**: El sistema debe calcular automáticamente nueva fecha de vencimiento según tipo de plan

### 24.5 Modificar Licencia

- **RF-278**: El panel debe permitir editar licencia existente:
  - Cambiar tipo de plan
  - Extender o reducir días
  - Modificar fecha de vencimiento manualmente
  - Actualizar precio
  - Agregar notas
- **RF-279**: El sistema debe mantener historial de modificaciones de licencia
- **RF-280**: El sistema debe validar que cambios no resulten en estado inconsistente

### 24.6 Suspender y Revocar Licencias

- **RF-281**: El panel debe permitir suspender licencia temporalmente
- **RF-282**: Al suspender licencia:
  - Usuario no puede acceder a la aplicación
  - Se mantienen todos los datos del usuario
  - Se puede reactivar posteriormente
- **RF-283**: El panel debe permitir revocar licencia permanentemente
- **RF-284**: El panel debe solicitar confirmación antes de revocar
- **RF-285**: El sistema debe notificar al usuario por email al suspender/revocar licencia

### 24.7 Historial de Licencias

- **RF-286**: El panel debe mostrar historial completo de cada licencia
- **RF-287**: El historial debe registrar:
  - Fecha de creación
  - Renovaciones (fechas y duración agregada)
  - Modificaciones (qué cambió y cuándo)
  - Suspensiones/reactivaciones
  - Revocaciones
  - Administrador que realizó cada acción
- **RF-288**: El panel debe permitir exportar historial de licencias a Excel/PDF

## 25. Módulo de Planes y Precios

### 25.1 Gestión de Planes

- **RF-289**: El panel debe mostrar listado de todos los planes de licencia disponibles
- **RF-290**: Cada plan debe tener:
  - Nombre del plan
  - Descripción
  - Duración en días
  - Precio
  - Características incluidas
  - Estado (Activo/Inactivo)
  - Orden de visualización
- **RF-291**: El panel debe permitir crear nuevos planes de licencia
- **RF-292**: El panel debe permitir editar planes existentes
- **RF-293**: El panel debe permitir activar/desactivar planes sin eliminarlos
- **RF-294**: El panel debe prevenir eliminación de planes con licencias activas asociadas

### 25.2 Configuración de Características

- **RF-295**: El panel debe permitir definir características por plan:
  - Número máximo de trabajadores (o ilimitado)
  - Número máximo de préstamos activos (o ilimitado)
  - Acceso a exportación de reportes
  - Acceso a gráficos avanzados
  - Soporte prioritario
- **RF-296**: El sistema debe validar estas limitaciones en la aplicación principal
- **RF-297**: El panel debe permitir crear planes personalizados para usuarios específicos

## 26. Módulo de Pagos e Ingresos

### 26.1 Registro de Pagos

- **RF-298**: El panel debe permitir registrar pagos de licencias manualmente
- **RF-299**: Cada pago debe registrar:
  - Usuario que pagó
  - Licencia asociada
  - Monto
  - Método de pago (Transferencia/Efectivo/Tarjeta/Otro)
  - Fecha de pago
  - Referencia o número de transacción
  - Notas adicionales
- **RF-300**: El sistema debe vincular automáticamente pago con renovación de licencia

### 26.2 Listado de Pagos

- **RF-301**: El panel debe mostrar tabla con todos los pagos registrados
- **RF-302**: La tabla debe ser filtrable por:
  - Rango de fechas
  - Usuario
  - Método de pago
  - Monto mínimo/máximo
- **RF-303**: El panel debe permitir ordenar por fecha, monto, usuario
- **RF-304**: El panel debe mostrar totales: suma de pagos filtrados

### 26.3 Reportes Financieros Administrativos

- **RF-305**: El panel debe generar reporte de ingresos por período:
  - Diario
  - Semanal
  - Mensual
  - Trimestral
  - Anual
  - Personalizado
- **RF-306**: El reporte debe mostrar:
  - Total de ingresos
  - Número de transacciones
  - Ingreso promedio por transacción
  - Desglose por método de pago
  - Desglose por tipo de plan
- **RF-307**: El panel debe mostrar gráfico de ingresos en el tiempo
- **RF-308**: El panel debe permitir exportar reportes financieros a Excel/PDF
- **RF-309**: El panel debe calcular proyección de ingresos basada en renovaciones esperadas

### 26.4 Facturación

- **RF-310**: El panel debe permitir generar facturas para pagos registrados
- **RF-311**: El sistema debe asignar número de factura correlativo automáticamente
- **RF-312**: El panel debe permitir enviar factura por email al usuario
- **RF-313**: El panel debe mantener registro de todas las facturas generadas

## 27. Módulo de Notificaciones Administrativas

### 27.1 Notificaciones Automáticas

- **RF-314**: El sistema debe enviar automáticamente emails de:
  - Licencia creada
  - Licencia renovada
  - Licencia próxima a vencer (7 días antes)
  - Licencia próxima a vencer (3 días antes)
  - Licencia vencida (día del vencimiento)
  - Licencia suspendida
  - Licencia reactivada
- **RF-315**: El panel debe permitir configurar plantillas de email para cada tipo de notificación
- **RF-316**: El panel debe permitir activar/desactivar cada tipo de notificación automática

### 27.2 Notificaciones Manuales

- **RF-317**: El panel debe permitir enviar email a usuario individual desde su perfil
- **RF-318**: El panel debe permitir enviar emails masivos a grupos de usuarios:
  - Todos los usuarios
  - Usuarios con licencia activa
  - Usuarios con licencia vencida
  - Usuarios de un plan específico
- **RF-319**: El panel debe incluir editor WYSIWYG para componer emails
- **RF-320**: El panel debe permitir previsualizar email antes de enviar
- **RF-321**: El panel debe mantener historial de emails enviados

### 27.3 Notificaciones Internas del Panel

- **RF-322**: El panel debe mostrar notificaciones en tiempo real de:
  - Nuevos registros de usuarios
  - Licencias vencidas hoy
  - Licencias próximas a vencer
  - Errores del sistema
- **RF-323**: El panel debe mostrar badge con contador de notificaciones no leídas
- **RF-324**: El panel debe permitir marcar notificaciones como leídas

## 28. Módulo de Reportes y Analíticas

### 28.1 Reportes de Usuarios

- **RF-325**: El panel debe generar reporte de:
  - Nuevos usuarios por período
  - Usuarios activos vs inactivos
  - Tasa de retención de usuarios
  - Usuarios por región/país (si se recopila)
- **RF-326**: Los reportes deben ser visualizables en gráficos y tablas
- **RF-327**: Los reportes deben ser exportables a Excel/PDF

### 28.2 Reportes de Uso de la Aplicación

- **RF-328**: El panel debe mostrar estadísticas agregadas de uso:
  - Total de préstamos creados en el sistema
  - Total de trabajadores registrados
  - Total de pagos procesados
  - Promedio de préstamos por usuario
  - Promedio de trabajadores por usuario
- **RF-329**: El panel debe mostrar usuarios más activos (top 10)
- **RF-330**: El panel debe mostrar métricas de engagement

### 28.3 Reportes de Licencias

- **RF-331**: El panel debe generar reporte de:
  - Licencias vendidas por período
  - Tasa de renovación
  - Distribución de tipos de planes
  - Predicción de churn (usuarios que no renovarán)
- **RF-332**: El panel debe identificar usuarios en riesgo de no renovar

### 28.4 Dashboard Ejecutivo

- **RF-333**: El panel debe tener vista ejecutiva con KPIs principales:
  - MRR (Monthly Recurring Revenue)
  - ARR (Annual Recurring Revenue)
  - Churn Rate
  - Customer Lifetime Value
  - Costo de adquisición por usuario (si aplica)
- **RF-334**: El dashboard debe mostrar comparación con período anterior
- **RF-335**: El dashboard debe mostrar tendencias (↑↓)

## 29. Módulo de Configuración del Sistema

### 29.1 Configuración General

- **RF-336**: El panel debe permitir configurar:
  - Nombre de la aplicación
  - Logo de la empresa
  - Información de contacto
  - URL base de la aplicación
  - Email de soporte
- **RF-337**: El panel debe permitir configurar parámetros de licencias:
  - Días de gracia después de vencimiento
  - Días de antelación para notificaciones de vencimiento
  - Permitir o no uso sin licencia (modo trial)
  - Duración de trial

### 29.2 Configuración de Email

- **RF-338**: El panel debe permitir configurar servidor SMTP para envío de emails
- **RF-339**: El panel debe permitir probar envío de email de prueba
- **RF-340**: El panel debe mostrar estado de conectividad con servidor de email

### 29.3 Gestión de Roles y Permisos

- **RF-341**: El panel debe permitir crear diferentes roles de administrador:
  - Super Admin (acceso completo)
  - Admin Financiero (solo pagos y licencias)
  - Admin de Soporte (solo usuarios y licencias)
  - Viewer (solo lectura)
- **RF-342**: El panel debe permitir asignar roles a administradores
- **RF-343**: El panel debe validar permisos antes de cada acción administrativa

### 29.4 Logs y Auditoría

- **RF-344**: El panel debe mantener log de auditoría de todas las acciones administrativas
- **RF-345**: El log debe registrar:
  - Fecha y hora
  - Administrador que realizó la acción
  - Tipo de acción
  - Entidad afectada (usuario, licencia, etc.)
  - Valores anteriores y nuevos (si aplica)
  - IP desde donde se realizó la acción
- **RF-346**: El panel debe permitir buscar y filtrar logs
- **RF-347**: El panel debe permitir exportar logs a Excel
- **RF-348**: Los logs deben conservarse por al menos 12 meses

## 30. Módulo de Soporte y Tickets

### 30.1 Sistema de Tickets (Opcional)

- **RF-349**: El panel puede incluir sistema de tickets de soporte
- **RF-350**: Los usuarios pueden crear tickets desde la aplicación principal
- **RF-351**: El panel debe mostrar todos los tickets con estados:
  - Abierto
  - En progreso
  - Resuelto
  - Cerrado
- **RF-352**: El panel debe permitir responder tickets
- **RF-353**: El panel debe permitir asignar tickets a administradores específicos
- **RF-354**: El panel debe notificar al usuario cuando su ticket reciba respuesta

### 30.2 FAQ y Documentación

- **RF-355**: El panel debe permitir crear base de conocimiento con artículos de ayuda
- **RF-356**: Los artículos deben ser categorizados
- **RF-357**: Los artículos deben ser buscables desde la aplicación principal
- **RF-358**: El panel debe mostrar estadísticas de artículos más consultados

## 31. Seguridad del Panel de Administración

### 31.1 Autenticación de Administradores

- **RF-359**: El panel debe requerir autenticación separada de usuarios regulares
- **RF-360**: El panel debe implementar autenticación de dos factores (2FA) obligatoria para admins
- **RF-361**: El panel debe solicitar re-autenticación para acciones críticas
- **RF-362**: El panel debe cerrar sesión automáticamente después de inactividad (15 minutos)

### 31.2 Control de Acceso

- **RF-363**: El sistema debe prevenir acceso al panel a usuarios sin rol de administrador
- **RF-364**: El sistema debe validar permisos en cada endpoint de la API administrativa
- **RF-365**: El sistema debe registrar intentos de acceso no autorizado

money_mind/
├── app/
│ ├── (auth)/
│ │ ├── login/
│ │ ├── register/
│ │ ├── forgot-password/
│ │ └── reset-password/
│ ├── (dashboard)/
│ │ ├── loans/
│ │ │ ├── new/
│ │ │ └── [id]/
│ │ ├── workers/
│ │ │ ├── new/
│ │ │ └── [id]/
│ │ ├── income-expenses/
│ │ ├── reports/
│ │ │ ├── biweekly/
│ │ │ └── financial/
│ │ └── settings/
│ ├── admin/
│ │ ├── dashboard/
│ │ ├── users/
│ │ │ └── [id]/
│ │ ├── licenses/
│ │ │ └── new/
│ │ ├── plans/
│ │ ├── payments/
│ │ ├── notifications/
│ │ ├── reports/
│ │ └── settings/
│ └── api/
│ ├── auth/
│ │ ├── login/
│ │ ├── register/
│ │ ├── logout/
│ │ └── refresh/
│ ├── sync/
│ │ ├── up/
│ │ └── down/
│ ├── loans/
│ ├── workers/
│ ├── payments/
│ ├── income-expenses/
│ ├── licenses/
│ └── users/
├── lib/
│ ├── supabase/
│ ├── db/
│ │ └── schemas/
│ ├── stores/
│ ├── sync/
│ ├── utils/
│ ├── validations/
│ └── hooks/
├── components/
│ ├── auth/
│ ├── dashboard/
│ │ ├── loans/
│ │ ├── workers/
│ │ └── reports/
│ ├── admin/
│ │ ├── users/
│ │ └── licenses/
│ ├── forms/
│ ├── tables/
│ ├── charts/
│ ├── layouts/
│ └── ui/ (componentes de shadcn)
├── public/
│ ├── icons/
│ └── images/
├── types/
└── config/
