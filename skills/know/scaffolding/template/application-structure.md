# Application Structure

This document describes the architecture of {PROJECT_NAME} using [C4 model](https://c4model.com/) diagrams.

---

## Standard Architecture Reference

This project follows the standard project architecture. See these docs for common patterns:

| Topic | Reference |
|-------|-----------|
| C4 Diagram Templates | [shared/c4-templates.md](../../../shared/c4-templates.md) |

---

## Project Classification

| Attribute | Value |
|-----------|-------|
| **Service Role** | {what this service is responsible for} |
| **Bounded Context** | {context-name} |
| **Frontend Type** | {web app / none} |
| **Database** | {database / none} |

---

## Level 1: System Context

Shows {PROJECT_NAME} and its relationships with users and external systems.

```mermaid
C4Context
    title System Context Diagram - {PROJECT_NAME}

    Person(user1, "{User Type 1}", "{Description}")
    Person(user2, "{User Type 2}", "{Description}")

    System(system, "{PROJECT_NAME}", "{Brief description}")

    System_Ext(auth, "Auth Service", "User authentication and authorization")
    System_Ext(ext1, "{External System}", "{Description}")

    Rel(user1, system, "{Action}", "HTTPS")
    Rel(user2, system, "{Action}", "HTTPS")
    Rel(system, auth, "Authenticates via", "JSON/HTTPS")
    Rel(system, ext1, "{Action}", "{Protocol}")

    UpdateLayoutConfig($c4ShapeInRow="3", $c4BoundaryInRow="1")
```

---

## Level 2: Container Diagram

Shows the high-level technical building blocks.

```mermaid
C4Container
    title Container Diagram - {PROJECT_NAME}

    Person(user, "{Primary User}", "{Description}")

    System_Boundary(system, "{PROJECT_NAME}") {
        Container(spa, "Web Frontend", "{frontend tech}", "{Description}")
        Container(api, "API Service", "{backend tech}", "{Description}")
        ContainerDb(db, "Database", "{database}", "Stores {entities}")
    }

    System_Ext(ext, "{External System}", "{Description}")

    Rel(user, spa, "Uses", "HTTPS")
    Rel(spa, api, "API calls", "JSON/HTTPS")
    Rel(api, db, "Reads/writes", "{ORM/data layer}")
    Rel(api, ext, "{Action}", "{Protocol}")

    UpdateLayoutConfig($c4ShapeInRow="3", $c4BoundaryInRow="1")
```

---

## Level 3: Component Diagrams

### Frontend Components

{Include if project has a frontend}

```mermaid
C4Component
    title Component Diagram - Frontend [Container: Web Frontend]

    Container_Boundary(spa, "Web Frontend") {
        Component(router, "Router", "{router}", "Navigation and route guards")
        Component(pages, "Pages", "{frontend tech}", "Page layouts")
        Component(features, "Feature Libraries", "{shared libraries}", "Domain components")
        Component(hooks, "Data Hooks", "{data-fetching}", "API integration")
        Component(api, "API Client", "{http client}", "HTTP client")
    }

    Rel(router, pages, "Routes to")
    Rel(pages, features, "Uses")
    Rel(features, hooks, "Fetches via")
    Rel(hooks, api, "Calls")

    UpdateLayoutConfig($c4ShapeInRow="3", $c4BoundaryInRow="1")
```

### Backend Components

```mermaid
C4Component
    title Component Diagram - Backend [Container: {backend tech}]

    Container_Boundary(api, "API Service") {
        Component(controllers, "Controllers", "{web framework}", "REST endpoints")
        Component(services, "Services", "{service layer}", "Business logic")
        Component(repositories, "Repositories", "{ORM/data layer}", "Data access")
        Component(integration, "Integration", "{integration layer}", "External systems")
    }

    ContainerDb(db, "Database", "{database}")
    System_Ext(ext, "{External System}", "{Description}")

    Rel(controllers, services, "Uses")
    Rel(services, repositories, "Persists via")
    Rel(repositories, db, "Reads/writes")
    Rel(integration, ext, "Calls")

    UpdateLayoutConfig($c4ShapeInRow="3", $c4BoundaryInRow="1")
```

---

## Project-Specific Details

### Applications

| Application | Location | Role | Purpose |
|-------------|----------|------|---------|
| `{backend-app}` | `{path/to/app}` | {backend service} | {Purpose} |
| `{frontend-app}` | `{path/to/app}` | {frontend app} | {Purpose} |

### Libraries

| Library | Import Path | Purpose |
|---------|-------------|---------|
| `{lib-name}` | `{import-path}` | {Purpose} |
| `{lib-name}` | `{import-path}` | {Purpose} |

### External Integrations

| System | Purpose | Direction | Protocol |
|--------|---------|-----------|----------|
| Auth Service | Authentication | Outbound | REST |
| {System} | {Purpose} | {In/Out/Both} | {Protocol} |

### Data Stores

| Table / Collection | Purpose |
|--------------------|---------|
| `{table-or-collection}` | {What it stores} |

---

## Deviations from Standard

{Document any ways this project differs from standard project patterns. If none, state "This project follows all standard patterns."}

| Aspect | Standard | This Project | Reason |
|--------|----------|--------------|--------|
| {aspect} | {standard approach} | {what we do} | {why} |

---

## Related Documents

- [Application Interactions](../3_technical-considerations/1_application-interactions.md) - Data flows and APIs
- [Data Overview](../3_technical-considerations/3_data-overview.md) - Domain models
- [Overview](./1_overview.md) - Documentation index
