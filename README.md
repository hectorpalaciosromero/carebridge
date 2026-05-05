<div align="center">

<!-- ANIMATED HEADER BACKGROUND & TYPING -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=14,20,38&height=220&section=header&text=🏥%20CareBridge&fontSize=70&fontColor=ffffff&animation=fadeIn&fontAlignY=30&desc=Microservices%20·%20Spring%20Boot%203%20·%20Angular%2017&descAlignY=55&descSize=20&descColor=00E6FF" width="100%"/>

<h1>
  <img src="https://readme-typing-svg.demolab.com?font=Space+Grotesk&weight=600&size=26&pause=1000&color=00D4FF&center=true&vCenter=true&multiline=true&width=1000&height=100&lines=🏥+CareBridge+·+Sistema+de+Salud;Microservicios+%7C+Spring+Boot+3+%7C+Angular+17;Hector+Palacios+%7C+Software+Engineer+%7C+Full+Stack+Developer" alt="Typing SVG" />
</h1>

<!-- BADGES -->
<p>
  <img src="https://img.shields.io/badge/Java-17-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white"/>
  <img src="https://img.shields.io/badge/Spring_Boot-3.4.1-6DB33F?style=for-the-badge&logo=spring&logoColor=white"/>
  <img src="https://img.shields.io/badge/Spring_Cloud-2024.0-6DB33F?style=for-the-badge&logo=spring&logoColor=white"/>
  <img src="https://img.shields.io/badge/Angular-17-DD0031?style=for-the-badge&logo=angular&logoColor=white"/>
  <img src="https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white"/>
  <img src="https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white"/>
  <img src="https://img.shields.io/badge/RabbitMQ-3-FF6600?style=for-the-badge&logo=rabbitmq&logoColor=white"/>
  <img src="https://img.shields.io/badge/Redis-7-DC382D?style=for-the-badge&logo=redis&logoColor=white"/>
</p>
<p>
  <img src="https://img.shields.io/badge/Eureka-Service_Discovery-6DB33F?style=for-the-badge&logo=spring&logoColor=white"/>
  <img src="https://img.shields.io/badge/JWT-Auth-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white"/>
  <img src="https://img.shields.io/badge/Resilience4j-2.2-00897B?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/SOAP-WS_Integration-7B2FBE?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/Swagger-OpenAPI_3-85EA2D?style=for-the-badge&logo=swagger&logoColor=black"/>
</p>
<p>
  <img src="https://img.shields.io/badge/Zipkin-Tracing-FE7139?style=for-the-badge&logo=openzipkin&logoColor=white"/>
  <img src="https://img.shields.io/badge/Prometheus-Metrics-E6522C?style=for-the-badge&logo=prometheus&logoColor=white"/>
  <img src="https://img.shields.io/badge/Grafana-Dashboards-F46800?style=for-the-badge&logo=grafana&logoColor=white"/>
  <img src="https://img.shields.io/badge/TailwindCSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white"/>
  <img src="https://img.shields.io/badge/PrimeNG-17-DD0031?style=for-the-badge&logo=primeng&logoColor=white"/>
</p>
<p>
  <img src="https://img.shields.io/badge/Status-Production_Ready-00C851?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/Microservices-14_Modules-7B2FBE?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/Copyright-All_Rights_Reserved-red?style=for-the-badge"/>
</p>


<br/>

> **CareBridge** es una plataforma de gestión médica empresarial construida con arquitectura de **microservicios** sobre Spring Boot 3 + Spring Cloud 2024, con un frontend Angular 17 reactivo, **integración SOAP con aseguradoras legacy** (ACL + Resilience4j + Redis), documentación OpenAPI/Swagger y un stack de observabilidad completo (Zipkin · Prometheus · Grafana · ELK).

</div>

---

## 📋 Tabla de Contenidos

<details>
<summary><b>🗺️ Expandir tabla de contenidos completa</b></summary>

- [📐 Arquitectura del Sistema](#-arquitectura-del-sistema)
- [🧩 Microservicios — Backend](#-microservicios--backend)
- [🎨 Frontend — Angular 17](#-frontend--angular-17)
- [🛠️ Stack Tecnológico Completo](#%EF%B8%8F-stack-tecnológico-completo)
- [🚀 Inicio Rápido](#-inicio-rápido)
  - [⚙️ Prerrequisitos](#%EF%B8%8F-prerrequisitos)
  - [📦 Instalación Local (Sin Docker)](#-instalación-local-sin-docker)
  - [🐳 Dockerización — Guía Completa](#-dockerización--guía-completa)
- [🌍 Variables de Entorno](#-variables-de-entorno)
- [🗂️ Estructura del Proyecto](#%EF%B8%8F-estructura-del-proyecto)
- [🔌 API Endpoints — Guía Completa Postman](#-api-endpoints--guía-completa-postman)
  - [🔐 Auth Service](#-auth-service--puerto-8083--gateway-8001apauth)
  - [👨‍⚕️ Médicos Service](#%EF%B8%8F-médicos-service--puerto-8082--gateway-8001apimedicos)
  - [🧑 Pacientes Service](#-pacientes-service--puerto-8086--gateway-8001apipacientes)
  - [💊 Medicamentos Service](#-medicamentos-service--puerto-8081--gateway-8001apimedicamentos)
  - [📅 Citas Service](#-citas-service--puerto-8010--gateway-8001apicitas)
  - [🔔 Notificaciones Service](#-notificaciones-service--puerto-8091--gateway-8001apinotificaciones)
  - [📊 Reportes Service](#-reportes-service--puerto-8090--gateway-8001apireportes)
  - [🛡️ Seguro Integration](#%EF%B8%8F-seguro-integration--puerto-8095--gateway-8001apiseguro-)
- [📮 Importar Colección Postman](#-importar-colección-postman)
- [🔢 Enumeraciones del Dominio](#-enumeraciones-del-dominio)
- [📡 Mensajería RabbitMQ](#-mensajería-rabbitmq)
- [📊 Observabilidad y Monitoreo](#-observabilidad-y-monitoreo)
- [🔒 Seguridad y JWT](#-seguridad-y-jwt)
- [🚦 Orden de Arranque](#-orden-de-arranque)
- [❓ Troubleshooting](#-troubleshooting)

</details>

---

## 📐 Arquitectura del Sistema

```
╔══════════════════════════════════════════════════════════════════════════╗
║                    carebridge — ARQUITECTURA                             ║
╠══════════════════════════════════════════════════════════════════════════╣
║                                                                          ║
║  🌐 CLIENTE                                                              ║
║  ┌───────────────────────────────────────┐                                ║
║  │  Angular 17 SPA                       │  :4200 (dev)                   ║
║  │  PrimeNG · TailwindCSS · RxJS         │                                ║
║  │  Signals · Standalone Components      │                                ║
║  └───────────────────┬───────────────────┘                                ║
║                      │ HTTP / REST / JSON                                 ║
║  ┌───────────────────▼───────────────────────────────────────────────┐    ║
║  │                    API GATEWAY  :8001                             │    ║
║  │          Spring Cloud Gateway · JWT Filter · CORS                 │    ║
║  │                 Swagger UI: /swagger-ui.html                      │    ║
║  └──┬──────┬──────┬──────┬──────┬──────┬──────┬──────┬──────────────┘    ║
║     │      │      │      │      │      │      │      │                    ║
║  /auth  /medicos /pacs /meds /citas /notif /report /seguro                ║
║     │      │      │      │      │      │      │      │                    ║
║  :8083  :8082  :8086  :8081  :8010  :8091  :8090  :8095                   ║
║     │      │      │      │      │      │      │      │                    ║
║  ┌──▼──────▼──────▼──────▼──────▼──────▼──────▼──────┤                    ║
║  │               MySQL 8.0   :3306   (bd: salud)     │                    ║
║  └───────────────────────────────────────────────────┘                    ║
║                                                                          ║
║  ──── INTEGRACIÓN SOAP (Patrón ACL) ──────────────────────────────       ║
║  seguro-integration-ws :8095  (REST → SOAP Gateway)                      ║
║     ├── Redis Cache :6379    (TTL 2h — evita llamadas repetidas)          ║
║     ├── Circuit Breaker      (Resilience4j — aísla fallos)                ║
║     ├── Retry + TimeLimiter  (backoff exponencial, timeout 5s)            ║
║     └──→ seguro-legacy-mock-ws :9090  (SOAP/XML — solo en dev)           ║
║                                                                          ║
║  ──── MENSAJERÍA ASÍNCRONA ────────────────────────────────────          ║
║  RabbitMQ :5672/:15672 · Exchange: salud.exchange                        ║
║  Productores → medico/paciente/cita/medicamento-service                  ║
║  Consumidor  → notificaciones-service                                    ║
║                                                                          ║
║  ──── INFRAESTRUCTURA SPRING CLOUD ────────────────────────────          ║
║  Config Server  :8888  (configuración centralizada – file system)        ║
║  Eureka Server  :8761  (service discovery & load balancing)              ║
║                                                                          ║
║  ──── OBSERVABILIDAD ──────────────────────────────────────────          ║
║  Zipkin     :9411   (distributed tracing - OpenTelemetry)                ║
║  Prometheus :9090   (métricas via /actuator/prometheus)                   ║
║  Grafana    :3000   (dashboards — ${GRAFANA_ADMIN_PASSWORD})             ║
║  ELK Stack  (profile: observability) — Elastic:9200 Kibana:5601          ║
║                                                                          ║
║  ──── DOCUMENTACIÓN API ───────────────────────────────────────          ║
║  Swagger UI    :8095/swagger-ui.html  (y en cada microservicio)          ║
║  OpenAPI 3.0   :8095/v3/api-docs      (JSON spec)                        ║
╚══════════════════════════════════════════════════════════════════════════╝
```

---

### 🧠 Decisiones Arquitectónicas (ADRs)

#### Estrategia de Mapeo de Datos (Entity ↔ DTO)
En CareBridge optamos por **mapeo manual centralizado** mediante componentes en capa (`@Component Mapper`) en lugar de utilizar frameworks generativos o basados en *reflection* como MapStruct o ModelMapper.

**El Racional Técnico (Trade-offs):**
Tras evaluar la escala por módulo (que promedia 1 a 2 entidades de dominio core), introducir un motor de mapeo externo representaba puro *over-engineering*. 
La estrategia manual nos garantiza **cero overhead en runtime** (máxima performance HTTP) y **100% de validación en compile-time**. Lo más importante: nos permite declarar explícitamente y sin "cajas negras" la **Capa de Anticorrupción (ACL)**, aislando nuestro dominio moderno de los payloads XML volátiles de las aseguradoras legacy.

---

## 🧩 Microservicios — Backend

| # | Servicio | Puerto | Descripción | Tecnologías Clave |
|---|----------|--------|-------------|-------------------|
| 1 | **config-server** | `8888` | Configuración centralizada para todos los servicios | Spring Cloud Config |
| 2 | **eureka-server** | `8761` | Registro y descubrimiento de servicios | Spring Cloud Netflix Eureka |
| 3 | **api-gateway** | `8001` | Enrutamiento, filtro JWT, balanceo de carga | Spring Cloud Gateway, WebFlux |
| 4 | **auth-service-ws** | `8083` | Autenticación, registro, JWT | Spring Security, JWT, BCrypt |
| 5 | **medico-service-ws** | `8082` | CRUD Médicos + eventos RabbitMQ | JPA, RabbitMQ, Resilience4j |
| 6 | **paciente-service-ws** | `8086` | CRUD Pacientes + eventos RabbitMQ | JPA, RabbitMQ, Feign Client |
| 7 | **cita-service-ws** | `8010` | Gestión de citas médicas | JPA, RabbitMQ |
| 8 | **gestion-medicamentos-ws** | `8081` | Catálogo de medicamentos | JPA, RabbitMQ |
| 9 | **notificaciones-service-ws** | `8091` | Consumidor RabbitMQ de todos los eventos | AMQP Consumer |
| 10 | **reportes-service-ws** | `8090` | Reportes agregados del sistema | Spring MVC |
| 11 | **seguro-integration-ws** | `8095` | Gateway ACL — REST ↔ SOAP para seguros médicos | JAXB, Resilience4j, Redis, Swagger |
| 12 | **seguro-legacy-mock-ws** | `9090` | Mock SOAP de aseguradora (solo dev) | Spring WS, WSDL, XSD |
| 13 | **carebridge-entity** | — | Módulo compartido de entidades JPA + Enums | Maven Module |

---

## 🎨 Frontend — Angular 17

```
carebridge-frontend/
├── src/app/
│   ├── core/
│   │   ├── auth/          → AuthService, authGuard, roleGuard, JWT interceptor
│   │   ├── catalogs/      → Enums del backend sincronizados (TipoDocumento, etc.)
│   │   ├── http/          → HTTP interceptors (Bearer token, error handler 4xx/5xx)
│   │   └── ui/            → ToastService, componentes UI compartidos
│   ├── features/
│   │   ├── auth/          → LoginComponent, RegisterPacienteComponent
│   │   ├── dashboard/     → DashboardPacienteComponent, DashboardMedicoComponent
│   │   ├── medicos/       → MedicoListComponent, MedicoFormComponent
│   │   ├── pacientes/     → PacienteListComponent, PacienteFormComponent
│   │   ├── medicamentos/  → MedicamentoListComponent, MedicamentoFormComponent
│   │   ├── citas/         → CitaListComponent, CitaFormComponent
│   │   ├── notificaciones/→ NotificacionListComponent
│   │   ├── reportes/      → ReportesComponent
│   │   └── seguro/        → SeguroValidacionComponent + SeguroService
│   ├── layout/
│   │   └── navbar.component → Navbar con rutas dinámicas por rol
│   ├── app.routes.ts      → Lazy loading + Role Guards (ADMIN/MEDICO/PACIENTE)
│   └── app.config.ts      → provideRouter, provideHttpClient, provideAnimations
```

### 🔐 Sistema de Roles (Frontend)

| Rol | Rutas Accesibles |
|-----|-----------------|
| `ROLE_ADMIN` | `/medicos`, `/pacientes`, `/medicamentos`, `/citas`, `/notificaciones`, `/reportes`, `/seguro` |
| `ROLE_MEDICO` | `/dashboard-medico`, `/mis-citas`, `/mis-notificaciones` |
| `ROLE_PACIENTE` | `/dashboard-paciente`, `/nueva-cita`, `/mis-citas`, `/mis-notificaciones` |

---

## 🛠️ Stack Tecnológico Completo

<table>
<tr>
<th>Categoría</th><th>Tecnología</th><th>Versión</th><th>Propósito</th>
</tr>
<tr><td rowspan="9"><b>☕ Backend</b></td><td>Java</td><td>17 LTS</td><td>Lenguaje principal</td></tr>
<tr><td>Spring Boot</td><td>3.4.1</td><td>Framework base de microservicios</td></tr>
<tr><td>Spring Cloud</td><td>2024.0.0</td><td>Eureka, Config, Gateway</td></tr>
<tr><td>Spring Security</td><td>6.x</td><td>Autenticación y autorización</td></tr>
<tr><td>Spring Data JPA</td><td>3.x</td><td>ORM y acceso a datos</td></tr>
<tr><td>Resilience4j</td><td>2.2.0</td><td>Circuit Breaker, Retry, TimeLimiter</td></tr>
<tr><td>OpenFeign</td><td>4.x</td><td>HTTP entre microservicios</td></tr>
<tr><td>JAXB / Spring WS</td><td>4.x</td><td>Integración SOAP con aseguradoras legacy</td></tr>
<tr><td>Maven</td><td>3.9+</td><td>Build y gestión de módulos</td></tr>
<tr><td rowspan="5"><b>🎨 Frontend</b></td><td>Angular</td><td>17.3</td><td>SPA Framework (Standalone + Signals)</td></tr>
<tr><td>PrimeNG</td><td>17.18</td><td>Componentes UI</td></tr>
<tr><td>TailwindCSS</td><td>3.4</td><td>Estilos utilitarios</td></tr>
<tr><td>RxJS</td><td>7.8</td><td>Programación reactiva</td></tr>
<tr><td>TypeScript</td><td>5.4</td><td>Tipado estático</td></tr>
<tr><td rowspan="3"><b>🗄️ Base de Datos</b></td><td>MySQL</td><td>8.0</td><td>Persistencia principal</td></tr>
<tr><td>Redis</td><td>7</td><td>Caché distribuido (SOAP Integration)</td></tr>
<tr><td>Hibernate</td><td>6.x</td><td>ORM (via Spring Data JPA)</td></tr>
<tr><td rowspan="2"><b>📨 Mensajería</b></td><td>RabbitMQ</td><td>3.x</td><td>Broker de mensajes (AMQP)</td></tr>
<tr><td>Spring AMQP</td><td>3.x</td><td>Integración Spring ↔ RabbitMQ</td></tr>
<tr><td rowspan="4"><b>📊 Observabilidad</b></td><td>Zipkin</td><td>3.x</td><td>Distributed Tracing (OpenTelemetry)</td></tr>
<tr><td>Micrometer</td><td>1.14.x</td><td>Métricas y bridge a Prometheus</td></tr>
<tr><td>Prometheus</td><td>latest</td><td>Scraping de métricas</td></tr>
<tr><td>Grafana</td><td>latest</td><td>Dashboards de métricas</td></tr>
<tr><td rowspan="2"><b>🐳 DevOps</b></td><td>Docker</td><td>24+</td><td>Contenedores (multi-stage, non-root)</td></tr>
<tr><td>Docker Compose</td><td>v2</td><td>Orquestación local con profiles</td></tr>
<tr><td rowspan="2"><b>🔒 Seguridad</b></td><td>JWT (JJWT)</td><td>0.12.x</td><td>Tokens de autenticación</td></tr>
<tr><td>BCrypt</td><td>—</td><td>Hash de contraseñas</td></tr>
<tr><td rowspan="2"><b>📖 Documentación</b></td><td>springdoc-openapi</td><td>2.7.0</td><td>Swagger UI / OpenAPI 3.0</td></tr>
<tr><td>Bean Validation</td><td>3.x</td><td>@Valid, @NotBlank en DTOs</td></tr>
</table>

---

## 🚀 Inicio Rápido

### ⚙️ Prerrequisitos

```bash
# Verificar versiones instaladas:
java -version       # Java 17+
mvn -version        # Maven 3.8+
node -v             # Node 18+
npm -v              # npm 9+
docker -v           # Docker 24+
docker compose version # Docker Compose v2
```

| Herramienta | Mínimo | Recomendado |
|-------------|--------|-------------|
| Java JDK | 17 | 17 LTS |
| Maven | 3.8 | 3.9 |
| Node.js | 18 | 20 LTS |
| Docker | 24 | latest |
| MySQL | 8.0 | 8.0 (si ejecutas sin Docker) |
| RabbitMQ | 3 | 3.x (si ejecutas sin Docker) |
| Postman | cualquier | latest |

---

## 📦 Instalación Local (Sin Docker)

### 1️⃣ Clonar el repositorio

```bash
git clone https://github.com/hectorpalaciosromero/carebridge.git
cd carebridge
```

### 2️⃣ Configurar MySQL

```sql
-- En tu cliente MySQL (Workbench / DBeaver / CLI):
CREATE DATABASE IF NOT EXISTS salud CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

> El esquema se crea automáticamente gracias a `spring.jpa.hibernate.ddl-auto=update` en cada microservicio.

### 3️⃣ Configurar credenciales (importante)

Edita `carebridge-api/config-server/config-repo/*.properties` o los `application.properties` de cada servicio:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/salud
spring.datasource.username=root
spring.datasource.password=TU_PASSWORD
```

### 4️⃣ Compilar el proyecto (Maven Multi-módulo)

```bash
cd carebridge-api
mvn clean install -DskipTests
```

### 5️⃣ Arrancar servicios en orden

Abre **una terminal por servicio** y ejecuta en este orden:

```bash
# Terminal 1 — Config Server (primero, siempre)
cd config-server && mvn spring-boot:run

# Terminal 2 — Eureka Server (segundo)
cd eureka-server && mvn spring-boot:run

# Terminal 3 — Auth Service
cd auth-service-ws && mvn spring-boot:run

# Terminal 4 — API Gateway
cd api-gateway && mvn spring-boot:run

# Continuar con el resto de servicios...
cd medico-service-ws && mvn spring-boot:run
cd paciente-service-ws && mvn spring-boot:run
cd gestion-medicamentos-ws && mvn spring-boot:run
cd cita-service-ws && mvn spring-boot:run
cd notificaciones-service-ws && mvn spring-boot:run
cd reportes-service-ws && mvn spring-boot:run
```

### 6️⃣ Arrancar el Frontend Angular

```bash
cd carebridge-frontend
npm install
npm start
# Accede en: http://localhost:4200
```

---

## 🐳 Dockerización — Guía Completa

### 🌍 Variables de Entorno

Antes de ejecutar Docker Compose, crea el archivo `.env` en `carebridge-api/`:

```bash
cd carebridge-api
cp .env.example .env
```

Edita `.env` con tus valores:

```env
# ── MySQL (usa tu instancia local o un contenedor externo) ──────────
MYSQL_HOST=host.docker.internal   # ← para apuntar a MySQL local desde Docker
MYSQL_PORT=3306
MYSQL_DB=salud
MYSQL_USER=root
MYSQL_PASSWORD=tu_password_segura
MYSQL_ROOT_PASSWORD=tu_password_segura

# ── JWT ─────────────────────────────────────────────────────────────
# Genera uno seguro: openssl rand -hex 32
JWT_SECRET=404E635266556A586E3272357538782F413F4428472B4B6250645367566B5970

# ── Infraestructura interna Docker (no cambies estos valores) ───────
EUREKA_URI=http://eureka-server:8761/eureka
CONFIG_SERVER_URI=http://config-server:8888
RABBITMQ_HOST=rabbitmq

# ── Redis (caché para integración SOAP) ─────────────────────────────
REDIS_HOST=redis
REDIS_PORT=6379

# ── SOAP Integration Gateway ────────────────────────────────────────
SOAP_SEGURO_URL=http://seguro-legacy-mock:9090/ws

# ── Grafana (observabilidad) ────────────────────────────────────────
GRAFANA_ADMIN_PASSWORD=admin
```

> ⚠️ **NUNCA** subas el `.env` real a GitHub. Está incluido en `.gitignore`. Usa `.env.example` como plantilla pública.

### 🐳 Comandos Docker Compose

```bash
# Ir al directorio del backend
cd Backend-Microservcarebridge

# ── Arranque completo (stack principal) ────────────────────────
docker compose up --build -d

# ── Arranque con stack ELK (Elasticsearch + Logstash + Kibana) ──
docker compose --profile observability up --build -d

# ── Ver estado de todos los contenedores ───────────────────────
docker compose ps

# ── Ver logs en tiempo real de un servicio ──────────────────────
docker compose logs -f auth-service-ws
docker compose logs -f api-gateway

# ── Ver logs de todos los servicios ─────────────────────────────
docker compose logs -f

# ── Detener todos los contenedores ──────────────────────────────
docker compose down

# ── Detener y eliminar volúmenes (reset total) ──────────────────
docker compose down -v

# ── Reconstruir un servicio específico ──────────────────────────
docker compose up --build -d auth-service-ws

# ── Reiniciar un servicio sin reconstruir ───────────────────────
docker compose restart medico-service-ws

# ── Inspeccionar red interna ─────────────────────────────────────
docker network inspect backend-microservcarebridge_carebridge-net
```

### 📋 Contenedores y Puertos (Docker)

| Contenedor | Imagen | Puerto Host | Puerto Interno |
|------------|--------|-------------|----------------|
| `rabbitmq` | `rabbitmq:3-management` | `5672`, `15672` | `5672`, `15672` |
| `redis` | `redis:7-alpine` | `6379` | `6379` |
| `eureka-server` | Build local | `8761` | `8761` |
| `config-server` | Build local | `8888` | `8888` |
| `auth-service-ws` | Build local | `8083` | `8083` |
| `medico-service-ws` | Build local | `8082` | `8082` |
| `paciente-service-ws` | Build local | `8086` | `8086` |
| `gestion-medicamentos-ws` | Build local | `8081` | `8081` |
| `cita-service-ws` | Build local | `8010` | `8010` |
| `notificaciones-service-ws` | Build local | `8091` | `8091` |
| `reportes-service-ws` | Build local | `8090` | `8090` |
| `seguro-integration-ws` | Build local | `8095` | `8095` |
| `seguro-legacy-mock` *(dev)* | Build local | `9090` | `9090` |
| `api-gateway` | Build local | `8001` | `8001` |
| `zipkin` | `openzipkin/zipkin:3` | `9411` | `9411` |
| `prometheus` | `prom/prometheus:latest` | `9090` | `9090` |
| `grafana` | `grafana/grafana:latest` | `3000` | `3000` |
| `elasticsearch` *(profile)* | `8.15.3` | `9200` | `9200` |
| `logstash` *(profile)* | `8.15.3` | `5000`, `5044` | `5000`, `5044` |
| `kibana` *(profile)* | `8.15.3` | `5601` | `5601` |

### 🔢 Orden de Healthchecks en Docker

Docker Compose gestiona las dependencias automáticamente mediante healthchecks:

```
rabbitmq          → healthy
      ↓
eureka-server     → healthy
      ↓
config-server     → healthy (depende de eureka + rabbitmq)
      ↓
[todos los microservicios de negocio]  → started
      ↓
api-gateway       → started (depende de todos los microservicios)
```

### 🏗️ Estructura de Dockerfiles

Cada microservicio tiene su propio `Dockerfile` multi-stage optimizado:

```dockerfile
# Ejemplo: auth-service-ws/Dockerfile
FROM eclipse-temurin:17-jdk-alpine AS build
WORKDIR /app
COPY . .
RUN mvn clean package -DskipTests

FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8083
ENTRYPOINT ["java", "-jar", "app.jar"]
```

---

## 🗂️ Estructura del Proyecto

```
📁 carebridge/
├── 📁 carebridge-api/                      ← Raíz Maven multi-módulo
│   ├── 📄 pom.xml                           ← Parent POM (Java 17, Spring Boot 3.4.1)
│   ├── 📄 docker-compose.yml                ← Orquestación completa (14 servicios)
│   ├── 📄 .env / .env.example               ← Variables de entorno
│   ├── 📄 .dockerignore                     ← Optimización de builds Docker
│   ├── 📁 config-server/                    ← Spring Cloud Config
│   │   └── 📁 config-repo/                  ← Archivos .properties por servicio
│   ├── 📁 eureka-server/                    ← Netflix Eureka
│   ├── 📁 api-gateway/                      ← Spring Cloud Gateway + JWT Filter
│   ├── 📁 auth-service-ws/                  ← JWT · BCrypt · Spring Security
│   ├── 📁 medico-service-ws/                ← CRUD médicos · RabbitMQ producer
│   ├── 📁 paciente-service-ws/              ← CRUD pacientes · RabbitMQ producer
│   ├── 📁 cita-service-ws/                  ← Gestión de citas · RabbitMQ producer
│   ├── 📁 gestion-medicamentos-ws/          ← Catálogo medicamentos
│   ├── 📁 notificaciones-service-ws/        ← RabbitMQ consumer
│   ├── 📁 reportes-service-ws/              ← Reportes del sistema
│   ├── 📁 seguro-integration-ws/            ← Gateway ACL (REST → SOAP) + Redis + Resilience4j
│   ├── 📁 seguro-legacy-mock-ws/            ← Mock SOAP aseguradora (solo dev)
│   ├── 📁 carebridge-entity/                ← Módulo compartido: entidades JPA + Enums
│   └── 📁 monitoring/
│       ├── 📄 prometheus.yml                ← Configuración de scraping
│       └── 📁 logstash/pipeline/            ← Pipeline ELK
│
└── 📁 carebridge-frontend/                  ← Angular 17 SPA
    ├── 📄 package.json                      ← Angular 17 · PrimeNG · TailwindCSS
    ├── 📄 angular.json
    ├── 📄 tailwind.config.js
    └── 📁 src/
        ├── 📁 app/
        │   ├── 📁 core/auth/                ← AuthService · Guards · Interceptors
        │   ├── 📁 core/http/                ← Error interceptor (401/403/422/502/503)
        │   ├── 📁 features/auth/            ← Login · Register
        │   ├── 📁 features/dashboard/       ← Dashboards por rol
        │   ├── 📁 features/medicos/         ← CRUD médicos
        │   ├── 📁 features/pacientes/       ← CRUD pacientes
        │   ├── 📁 features/citas/           ← Gestión de citas
        │   ├── 📁 features/medicamentos/    ← Catálogo
        │   ├── 📁 features/notificaciones/  ← Lista de notificaciones
        │   ├── 📁 features/reportes/        ← Reportes
        │   ├── 📁 features/seguro/          ← Validación de seguro (SOAP)
        │   └── 📁 layout/navbar.component   ← Navbar dinámica
        ├── 📄 styles.scss                   ← Estilos globales + PrimeNG theme
        └── 📁 environments/                 ← environment.ts / environment.prod.ts
```

---

## 🔌 API Endpoints — Guía Completa Postman

> 🎯 **Punto de entrada único:** `http://localhost:8001` (API Gateway)
>
> Todos los requests pasan por el Gateway. Los puertos directos solo se usan para health checks y debugging.

### 📮 Importar Colección Postman

1. Abre **Postman** → **Import**
2. Selecciona: `carebridge-api/CareBridge_API.postman_collection.json`
3. La colección tiene **variables de nivel colección**:

| Variable | Valor | Descripción |
|----------|-------|-------------|
| `base_url` | `http://localhost:8001` | URL del API Gateway |
| `token` | *(auto-fill)* | JWT — se llena al hacer Login |
| `soap_url` | `http://localhost:9090` | URL directa del Mock SOAP legacy (solo dev/testing) |

> 💡 El request **Login** tiene un **Pre-request Script** que extrae y guarda el JWT en `{{token}}` automáticamente.
>
> 🧼 La colección incluye una carpeta **"SOAP Legacy — Direct XML"** con peticiones SOAP/XML crudas para probar el mock de la aseguradora directamente, sin pasar por el Integration Gateway.

---

### 🔐 Auth Service — Puerto `8083` · Gateway `/api/auth`

#### `POST /api/auth/register` — Registrar usuario

<details>
<summary>Ver ejemplos de body</summary>

**Paciente:**
```json
{
  "username": "juan.perez",
  "email": "juan.perez@example.com",
  "password": "password123",
  "role": ["paciente"],
  "nombre": "Juan",
  "apellido": "Pérez",
  "numeroIdentificacion": "1234567890",
  "fechaNacimiento": "1990-05-15",
  "telefono": "3001234567",
  "direccion": "Calle 123 # 45-67, Bogotá"
}
```

**Médico:**
```json
{
  "username": "dra.garcia",
  "email": "garcia@carebridge.com",
  "password": "medico123",
  "role": ["medico"],
  "nombre": "María",
  "apellido": "García",
  "numeroIdentificacion": "9876543210",
  "telefono": "3109876543",
  "direccion": "Av. Salud # 10-20, Medellín"
}
```

**Admin:**
```json
{
  "username": "administrador",
  "email": "admin@carebridge.com",
  "password": "Admin1234!",
  "role": ["admin"]
}
```
</details>

**Respuesta exitosa `200`:**
```json
{ "message": "¡Usuario registrado exitosamente!" }
```

| Código | Causa |
|--------|-------|
| `200` | Registro exitoso |
| `400` | Username o email ya en uso |

---

#### `POST /api/auth/login` — Iniciar sesión

```json
{
  "username": "juan.perez",
  "password": "password123"
}
```

**Respuesta `200`:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "id": 1,
  "username": "juan.perez",
  "email": "juan.perez@example.com",
  "roles": ["ROLE_PACIENTE"]
}
```

> 🔑 **Admin pre-cargado:** `username: admin` / `password: Admin1234!`

---

#### `POST /api/auth/refresh` — Renovar JWT

```
Header: Authorization: Bearer {{token}}
Body: (vacío)
```

**Respuesta `200`:** Nuevo `JwtResponse` con token renovado.
**Respuesta `400`:** Token inválido, expirado o no proporcionado.

---

### 👨‍⚕️ Médicos Service — Puerto `8082` · Gateway `/api/medicos`

> 🔒 **Control de acceso:** `GET` es público · `POST/PUT/DELETE` → solo `ROLE_ADMIN`

#### `GET /api/medicos` — Listar médicos

Sin token requerido.

**Respuesta `200`:**
```json
[
  {
    "id": 1,
    "nombre": "Carlos",
    "apellido": "Ramírez",
    "numeroLicencia": "MED-001",
    "telefono": "987654321",
    "email": "dr.carlos@carebridge.com",
    "especialidad": "CARDIOLOGIA",
    "estado": "ACTIVO",
    "disponible": true,
    "tarifaConsulta": 150.00,
    "userId": 3,
    "horarios": []
  }
]
```

#### `GET /api/medicos/{id}` — Obtener médico

```
GET /api/medicos/1
```

#### `GET /api/medicos/exists-licencia?numero=MED-001` — Verificar licencia

Devuelve `true` si ya existe, `false` si está libre.

#### `POST /api/medicos` — Crear médico 🔴 ADMIN

```json
{
  "nombre": "Carlos",
  "apellido": "Ramírez",
  "numeroLicencia": "MED-001",
  "telefono": "987654321",
  "email": "dr.carlos@carebridge.com",
  "especialidad": "CARDIOLOGIA",
  "estado": "ACTIVO",
  "disponible": true,
  "tarifaConsulta": 150.00,
  "usuario": {
    "username": "dr.carlos",
    "password": "123456"
  }
}
```

> ⚡ Crea en una sola transacción: registro en `users` + perfil en `medicos` + evento RabbitMQ.

| Código | Causa |
|--------|-------|
| `200` | Médico creado con `id` y `userId` |
| `400` | Username/email/licencia duplicados |
| `401` | Sin token |
| `403` | Rol insuficiente |

#### `PUT /api/medicos/{id}` — Actualizar médico 🔴 ADMIN

```json
{
  "telefono": "999888777",
  "estado": "VACACIONES",
  "disponible": false,
  "tarifaConsulta": 200.00
}
```

#### `DELETE /api/medicos/{id}` — Eliminar médico 🔴 ADMIN

---

### 🧑 Pacientes Service — Puerto `8086` · Gateway `/api/pacientes`

> 🔒 Todos los endpoints requieren `Authorization: Bearer {{token}}`

#### `GET /api/pacientes` — Listar pacientes

#### `GET /api/pacientes/{id}` — Obtener paciente

#### `POST /api/pacientes` — Crear paciente manual

```json
{
  "nombre": "Laura",
  "apellido": "Martínez",
  "numeroIdentificacion": "5555666677",
  "fechaNacimiento": "1995-08-20",
  "telefono": "3204445566",
  "direccion": "Carrera 50 # 12-34, Cali",
  "usuarioId": 1
}
```

> ℹ️ Normalmente el paciente se crea automáticamente al registrarse via `/api/auth/register`.

#### `PUT /api/pacientes/{id}` — Actualizar paciente

Misma estructura que POST.

#### `DELETE /api/pacientes/{id}` — Eliminar paciente

**Respuesta `204`:** No Content.

---

### 💊 Medicamentos Service — Puerto `8081` · Gateway `/api/medicamentos`

> 🔒 Requiere `Authorization: Bearer {{token}}`

#### `GET /api/medicamentos` — Listar medicamentos

```json
[
  { "id": 1, "nombre": "Ibuprofeno 400mg", "descripcion": "Analgésico AINE..." }
]
```

#### `GET /api/medicamentos/options` — Lista para dropdowns

```json
[{ "id": 1, "label": "Ibuprofeno 400mg" }]
```

#### `GET /api/medicamentos/{id}` — Obtener por ID

#### `POST /api/medicamentos` — Crear medicamento

```json
{
  "nombre": "Ibuprofeno 400mg",
  "descripcion": "Analgésico y antiinflamatorio. Dosis: 1 tableta cada 8 horas."
}
```

**Respuesta `201`:** Location header → `/api/medicamentos/{id}`

#### `PUT /api/medicamentos/{id}` — Actualizar

```json
{
  "nombre": "Ibuprofeno 600mg",
  "descripcion": "Dosis revisada: 1 tableta cada 12 horas con alimentos."
}
```

#### `DELETE /api/medicamentos/{id}` — Eliminar

**Respuesta `204`:** No Content.

---

### 📅 Citas Service — Puerto `8010` · Gateway `/api/citas`

> 🔒 Requiere JWT · ⚡ Al crear/actualizar → publica evento en RabbitMQ (`cita.creada`)

#### `GET /api/citas` — Listar citas

#### `GET /api/citas/{id}` — Obtener cita

#### `POST /api/citas` — Crear cita

```json
{
  "fecha": "2026-03-15",
  "hora": "09:00:00",
  "pacienteId": 1,
  "medicoId": 1,
  "motivo": "Consulta general por dolor de cabeza persistente"
}
```

| Campo | Tipo | Obligatorio | Formato |
|-------|------|-------------|---------|
| `fecha` | LocalDate | ✅ | `YYYY-MM-DD` |
| `hora` | LocalTime | ✅ | `HH:MM:SS` |
| `pacienteId` | Long | ✅ | ID existente |
| `medicoId` | Long | ✅ | ID existente |
| `motivo` | String | ✅ | Texto no vacío |

**Respuesta `201`:** CitaDTO con Location header.

#### `PUT /api/citas/{id}` — Actualizar cita

#### `DELETE /api/citas/{id}` — Eliminar cita

---

### 🔔 Notificaciones Service — Puerto `8091` · Gateway `/api/notificaciones`

> Este servicio **consume eventos de RabbitMQ automáticamente**. El endpoint manual es para pruebas.

#### `POST /api/notificaciones/enviar` — Enviar notificación manual

```json
{
  "destinatario": "juan.perez@example.com",
  "mensaje": "Su cita médica ha sido confirmada para el 15 de marzo a las 9:00 AM.",
  "tipo": "EMAIL"
}
```

**Respuesta `200`:** `"Proceso de notificacion iniciado correctamente"`

---

### 📊 Reportes Service — Puerto `8090` · Gateway `/api/reportes`

> 🔒 Requiere `ROLE_ADMIN`

#### `GET /api/reportes` — Reportes del sistema

Devuelve estadísticas agregadas: total médicos, pacientes, citas por estado, etc.

---

### 🛡️ Seguro Integration — Puerto `8095` · Gateway `/api/seguro` 

> 🔗 **Gateway ACL:** Traduce llamadas REST/JSON a SOAP/XML para comunicarse con la aseguradora legacy.
>
> 📖 **Swagger UI:** http://localhost:8095/swagger-ui.html

#### `POST /api/seguro/validar` — Validar seguro médico

```json
{
  "tipoDocumento": "DNI",
  "numeroIdentificacion": "12345678"
}
```

**Respuesta `200`:**
```json
{
  "estadoPoliza": "ACTIVA",
  "aseguradora": "EPS Salud Total Mock",
  "numeroPoliza": "POL-5678-2026",
  "planCobertura": "Plan Premium",
  "fechaVencimiento": "2026-12-31",
  "codigoRespuesta": "SEG-200",
  "mensaje": "Seguro médico verificado — póliza activa"
}
```

> ⚡ **Resiliencia:** Cache Redis (TTL 2h) + Circuit Breaker + Retry con backoff exponencial.
> Si la aseguradora se cae → retorna `estadoPoliza: "PENDIENTE_VERIFICACION"` (degradación elegante).

#### `POST /api/seguro/cobertura` — Consultar cobertura

```json
{
  "numeroPoliza": "POL-5678-2026",
  "codigoProcedimiento": "CON-001"
}
```

**Respuesta `200`:**
```json
{
  "porcentajeCobertura": 80,
  "montoMaximo": 5000.00,
  "procedimientoDescripcion": "Consulta General",
  "requiereAutorizacion": false,
  "codigoRespuesta": "COB-200",
  "mensaje": "Cobertura verificada para consulta general"
}
```

#### `GET /api/seguro/health` — Health check del gateway SOAP

---

### 🧼 SOAP Legacy — Testing Directo (puerto `9090`)

> 🔧 **Solo para desarrollo y debugging.** Estas peticiones van directamente al mock SOAP de la aseguradora, sin pasar por el Integration Gateway ni por el API Gateway. No requieren JWT.
>
> 📖 **WSDL:** `http://localhost:9090/ws/seguro.wsdl`
> **Namespace:** `http://carebridge.com/seguro`

#### `GET /ws/seguro.wsdl` — Obtener contrato WSDL

Descarga el contrato WSDL completo del servicio SOAP. Define las operaciones (`ValidarSeguro`, `ConsultarCobertura`), tipos XSD y binding SOAP 1.1.

#### `POST /ws` — ValidarSeguro (SOAP Envelope)

```xml
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:seg="http://carebridge.com/seguro">
   <soapenv:Header/>
   <soapenv:Body>
      <seg:validarSeguroRequest>
         <seg:tipoDocumento>DNI</seg:tipoDocumento>
         <seg:numeroIdentificacion>45678912</seg:numeroIdentificacion>
      </seg:validarSeguroRequest>
   </soapenv:Body>
</soapenv:Envelope>
```

**Header:** `Content-Type: text/xml`

**Respuesta SOAP:** XML con `estadoPoliza`, `aseguradora`, `numeroPoliza`, `planCobertura`, `fechaVencimiento`.

#### `POST /ws` — ConsultarCobertura (SOAP Envelope)

```xml
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:seg="http://carebridge.com/seguro">
   <soapenv:Header/>
   <soapenv:Body>
      <seg:consultarCoberturaRequest>
         <seg:numeroPoliza>POL-001</seg:numeroPoliza>
         <seg:codigoProcedimiento>CON-001</seg:codigoProcedimiento>
      </seg:consultarCoberturaRequest>
   </soapenv:Body>
</soapenv:Envelope>
```

**Códigos de procedimiento de ejemplo:**

| Código | Tipo | Cobertura |
|--------|------|-----------|
| `CON-001` | Consulta general | 80% |
| `CIR-001` | Cirugía menor | 60% |
| `LAB-001` | Laboratorio clínico | 70% |

**Respuesta SOAP:** XML con `porcentajeCobertura`, `montoMaximo`, `requiereAutorizacion`, `procedimientoDescripcion`.

---

## 🔢 Enumeraciones del Dominio

### `Especialidad` — Médico

```
MEDICINA_GENERAL  · CARDIOLOGIA      · DERMATOLOGIA     · ENDOCRINOLOGIA
GASTROENTEROLOGIA · GINECOLOGIA      · NEUROLOGIA        · OFTALMOLOGIA
ORTOPEDIA         · PEDIATRIA        · PSIQUIATRIA       · RADIOLOGIA
UROLOGIA          · MEDICINA_INTERNA
```

### `EstadoDoctor` — Médico

| Valor | Descripción |
|-------|-------------|
| `ACTIVO` | Disponible para consultas |
| `INACTIVO` | No disponible |
| `VACACIONES` | En período vacacional |
| `LICENCIA` | En licencia médica/personal |

### `EstadoCita` — Cita (solo en respuestas)

| Valor | Descripción |
|-------|-------------|
| `PENDIENTE` | Creada, pendiente de confirmación |
| `CONFIRMADA` | Confirmada por el médico |
| `CANCELADA` | Cancelada |
| `COMPLETADA` | Cita realizada |

### `ERole` — Roles de usuario

| Enviado en registro | Rol asignado |
|--------------------|--------------|
| `"paciente"` | `ROLE_PACIENTE` |
| `"medico"` | `ROLE_MEDICO` |
| `"admin"` | `ROLE_ADMIN` |
| *(no enviado)* | `ROLE_PACIENTE` (default) |

---

## 📡 Mensajería RabbitMQ

### Configuración del Broker

```
URL Management: http://localhost:15672
Usuario: guest  /  Contraseña: guest
Exchange principal: salud.exchange (type: direct)
```

### Tabla de Eventos

| Exchange | Routing Key | Productor | Consumidor | Trigger |
|----------|-------------|-----------|------------|---------|
| `salud.exchange` | `medico.evento` | `medico-service-ws` | `notificaciones-service-ws` | POST/PUT/DELETE médico |
| `salud.exchange` | `paciente.evento` | `paciente-service-ws` | `notificaciones-service-ws` | POST/PUT/DELETE paciente |
| `salud.exchange` | `cita.creada` | `cita-service-ws` | `notificaciones-service-ws` | POST/PUT cita |
| `salud.exchange` | `medicamento.evento` | `gestion-medicamentos-ws` | `notificaciones-service-ws` | POST/PUT médico |

### Flujo de un evento de cita

```
CitaController.POST /api/citas
       ↓
CitaService.crearCita()
       ↓
RabbitTemplate.convertAndSend("salud.exchange", "cita.creada", payload)
       ↓  (async - RabbitMQ broker)
NotificacionConsumer.@RabbitListener(queues = "cita.queue")
       ↓
NotificacionService.procesarEvento()
```

---

## 📊 Observabilidad y Monitoreo

| Servicio | URL | Credenciales | Descripción |
|----------|-----|--------------|-------------|
| **Eureka Dashboard** | http://localhost:8761 | — | Registro de servicios, estado UP/DOWN |
| **RabbitMQ Management** | http://localhost:15672 | guest/guest | Colas, exchanges, mensajes |
| **Config Server** | http://localhost:8888 | — | Configuración centralizada |
| **Zipkin** | http://localhost:9411 | — | Distributed tracing - trazas completas entre servicios |
| **Prometheus** | http://localhost:9090 | — | Scraping de métricas `/actuator/prometheus` |
| **Grafana** | http://localhost:3000 | admin/${GRAFANA_ADMIN_PASSWORD} | Dashboards de métricas visuales |
| **Swagger UI (Seguro)** | http://localhost:8095/swagger-ui.html | — | Documentación API Gateway SOAP |
| **Kibana** *(profile)* | http://localhost:5601 | — | Logs centralizados ELK Stack |

### Health Checks (Spring Actuator)

```bash
# Estado general de todos los servicios:
GET http://localhost:8001/actuator/health    ← API Gateway
GET http://localhost:8083/actuator/health    ← Auth Service
GET http://localhost:8082/actuator/health    ← Médicos
GET http://localhost:8086/actuator/health    ← Pacientes
GET http://localhost:8081/actuator/health    ← Medicamentos
GET http://localhost:8010/actuator/health    ← Citas
GET http://localhost:8091/actuator/health    ← Notificaciones
GET http://localhost:8090/actuator/health    ← Reportes
GET http://localhost:8888/actuator/health    ← Config Server
GET http://localhost:8761/actuator/health    ← Eureka

# Liveness (usado en Docker healthcheck):
GET http://localhost:8083/actuator/health/liveness

# Readiness:
GET http://localhost:8083/actuator/health/readiness

# Métricas Prometheus:
GET http://localhost:8083/actuator/prometheus
```

---

## 🔒 Seguridad y JWT

### Configuración JWT

```properties
jwt.expiration=86400000    # 24 horas en milisegundos
jwt.secret=404E635266...   # Base64 de 256-bit (HMAC-SHA256)
```

### Flujo de Autenticación

```
1. POST /api/auth/login  →  JwtUtils.generateJwtToken()
2. Response: { "token": "eyJ..." }
3. Cada request protegido:
   Header: Authorization: Bearer eyJ...
4. API Gateway → JwtFilter valida token → Reenvía a microservicio
5. Microservicio: @PreAuthorize("hasRole('ADMIN')") o @Secured(...)
```

### Niveles de acceso por endpoint

| Operación | Sin token | PACIENTE | MEDICO | ADMIN |
|-----------|-----------|----------|--------|-------|
| GET Médicos | ✅ | ✅ | ✅ | ✅ |
| POST/PUT/DELETE Médico | ❌ | ❌ | ❌ | ✅ |
| GET/POST Citas propias | ❌ | ✅ | ✅ | ✅ |
| GET todos los Pacientes | ❌ | ❌ | ❌ | ✅ |
| GET/POST Reportes | ❌ | ❌ | ❌ | ✅ |

---

## 🚦 Orden de Arranque

```
1️⃣  RabbitMQ           :5672  → debe estar healthy primero
2️⃣  Redis              :6379  → caché para integración SOAP
3️⃣  Eureka Server      :8761  → service discovery
4️⃣  Config Server      :8888  → configuración centralizada (depende de Eureka + RabbitMQ)
5️⃣  Auth Service       :8083  → autenticación (depende de Eureka)
6️⃣  Médicos Service    :8082  → (depende de Config + RabbitMQ)
7️⃣  Pacientes Service  :8086  → (depende de Config + RabbitMQ)
8️⃣  Medicamentos       :8081  → (depende de Config + RabbitMQ)
9️⃣  Citas Service      :8010  → (depende de Config + RabbitMQ)
🔟  Notificaciones     :8091  → (depende de Config + RabbitMQ)
1️⃣1️⃣ Reportes Service  :8090  → (depende de Config + RabbitMQ)
1️⃣2️⃣ SOAP Mock (dev)   :9090  → (solo con --profile development)
1️⃣3️⃣ SOAP Integration  :8095  → (depende de Redis + SOAP Mock + Config)
1️⃣4️⃣ API Gateway       :8001  → último (depende de todos los anteriores)
```

> ⏱️ **Tiempo hasta disponibilidad completa:** ~2-3 minutos con Docker Compose.
> Verifica el estado en: http://localhost:8761

---

## 🔄 Flujo de Prueba Completo (Postman)

```
Paso 1: POST /api/auth/login  (admin/Admin1234!)
        → token guardado en {{token}}

Paso 2: POST /api/medicos     (Bearer {{token}})
        → ID del médico creado

Paso 3: POST /api/auth/register (paciente)
        → paciente creado automáticamente

Paso 4: POST /api/auth/login  (juan.perez/password123)
        → token de paciente en {{token}}

Paso 5: GET  /api/pacientes   → Copiar ID del paciente
        GET  /api/medicos     → Copiar ID del médico

Paso 6: POST /api/citas       (Bearer {{token}})
        → Cita creada + evento RabbitMQ disparado

Paso 7: Verificar en http://localhost:15672
        Queue: cita.queue → mensaje recibido por notificaciones
```

---

## ❓ Troubleshooting

<details>
<summary><b>❌ 401 Unauthorized en cualquier endpoint</b></summary>

- Ejecuta `POST /api/auth/login` para obtener un token válido
- Verifica que `{{token}}` en Postman Collection Variables no esté vacío
- El JWT expira en **24 horas** — usa `POST /api/auth/refresh`
</details>

<details>
<summary><b>❌ 503 Service Unavailable desde el Gateway</b></summary>

- El microservicio de destino no está corriendo
- El servicio no se registró en Eureka todavía — espera ~15-30 segundos
- Verifica en http://localhost:8761 que aparezca como `UP`
</details>

<details>
<summary><b>❌ 500 Internal Server Error al registrar</b></summary>

- MySQL no está corriendo o las credenciales son incorrectas
- Verifica que la base de datos `salud` exista y sea accesible
- Revisa los logs: `docker compose logs auth-service-ws`
</details>

<details>
<summary><b>❌ Config Server no carga propiedades</b></summary>

- El Config Server (`:8888`) **debe arrancar antes** que los microservicios
- Los archivos están en: `config-server/config-repo/*.properties`
- Verifica: `GET http://localhost:8888/auth-service-ws/default`
</details>

<details>
<summary><b>❌ No llegan mensajes a Notificaciones</b></summary>

- Verifica que RabbitMQ esté corriendo: http://localhost:15672
- Revisa el exchange `salud.exchange` en la consola de RabbitMQ
- Revisa logs: `docker compose logs notificaciones-service-ws`
</details>

<details>
<summary><b>❌ Error: Field 'usuario_id' doesn't have a default value</b></summary>

- Al crear paciente/médico manual, incluye `usuarioId` en el body
- Al registrar via `/api/auth/register`, el campo se llena automáticamente
</details>

<details>
<summary><b>❌ Frontend: CORS error</b></summary>

- Verifica que el API Gateway tenga configurado CORS para `http://localhost:4200`
- Asegúrate de que el backend esté corriendo antes de abrir el frontend
</details>

<details>
<summary><b>❌ 502 Bad Gateway al validar seguro</b></summary>

- El mock SOAP no está corriendo: `docker compose --profile development up seguro-legacy-mock`
- Verifica la URL: `SOAP_SEGURO_URL` en `.env` debe apuntar a `http://seguro-legacy-mock:9090/ws`
- El Circuit Breaker puede estar abierto — espera 30 segundos y reintenta
- Revisa logs: `docker compose logs -f seguro-integration-ws`
</details>

<details>
<summary><b>❌ Redis connection refused</b></summary>

- Redis no está corriendo: `docker compose up -d redis`
- Verifica: `REDIS_HOST=redis` y `REDIS_PORT=6379` en `.env`
- Sin Redis, el servicio funciona pero sin caché (cada consulta va directo a SOAP)
</details>

---

## 👨‍💻 Autor

**Héctor Palacios Romero**  
*Software Engineer · Full-Stack Developer*  

### ⏳ Evolución Arquitectónica del Proyecto
Este proyecto es un caso de estudio real sobre evolución escalable:
*   **Julio 2025:** Concepción y desarrollo inicial como sistema monolítico full-stack utilizando Spring Boot y Thymeleaf.
*   **Agosto 2025:** Módulo de presentación desacoplado, migrando a una arquitectura cliente-servidor pura con API REST y **Angular**.
*   **Noviembre 2025:** Refactorización total y segmentación de dominios hacia una verdadera **Arquitectura de Microservicios** orquestada, integrando RabbitMQ, Eureka y Spring Cloud Gateway, preparando el sistema para alta disponibilidad.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/hector-palacios-romero)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/hectorpalaciosromero)

---

## 📝 Propiedad Intelectual & Licencia

**Diseño, Arquitectura y Desarrollo Full-Stack por Hector Palacios Romero**

Este ecosistema de software es **propietario y de código cerrado**. 
El código se expone públicamente de manera exclusiva con fines de **exhibición de portafolio profesional**.

Copyright © 2025-2026 **Hector Palacios Romero**. Todos los derechos reservados.
Consulta el archivo [LICENSE](LICENSE) para ver las restricciones legales completas de uso.
