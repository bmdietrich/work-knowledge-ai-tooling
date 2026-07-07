# C4 Diagram Templates

Reusable C4 diagram patterns for project documentation.

Reference: [C4 Model](https://c4model.com/) | [Mermaid C4 Syntax](https://mermaid.js.org/syntax/c4.html)

---

## Standard System Context

Use this template for the System Context diagram, customizing users and external systems.

```mermaid
C4Context
    title System Context Diagram - {PROJECT_NAME}

    %% Users - customize based on your project
    Person(user1, "{User Role 1}", "{What they do with the system}")
    Person(user2, "{User Role 2}", "{What they do with the system}")

    %% Your system
    System(system, "{PROJECT_NAME}", "{One-line description of system purpose}")

    %% External systems - common ones shown, customize as needed
    System_Ext(auth, "Auth Service", "User authentication and authorization")
    System_Ext(dataplatform, "Data Platform", "Domain metadata and event sync")
    %% Add more: System_Ext(id, "Name", "Description")

    %% Relationships
    Rel(user1, system, "{Action}", "HTTPS")
    Rel(user2, system, "{Action}", "HTTPS")
    Rel(system, auth, "Authenticates via", "JSON/HTTPS")
    Rel(system, dataplatform, "{Action}", "JSON/HTTPS")

    UpdateLayoutConfig($c4ShapeInRow="3", $c4BoundaryInRow="1")
```

---

## Standard Container Diagram (Full Stack)

Standard container layout for a typical application with a frontend, one or more backend services, and a database.

```mermaid
C4Container
    title Container Diagram - {PROJECT_NAME}

    Person(user, "{Primary User}", "{Description}")

    System_Boundary(system, "{PROJECT_NAME}") {
        Container(spa, "Web Frontend", "{frontend tech}", "Provides {feature} functionality via web browser")
        Container(api, "API Service", "{backend tech}", "Business logic and data access")
        Container(backend2, "Backend Service", "{backend tech}", "Additional service: {responsibility}")
        ContainerDb(db, "Database", "{database}", "Stores {domain entities}")
        ContainerQueue(queue, "Message Queue", "{message queue}", "Async event processing")
    }

    System_Ext(auth, "Auth Service", "Authentication")
    System_Ext(dataplatform, "Data Platform", "External data")

    Rel(user, spa, "Uses", "HTTPS")
    Rel(spa, api, "API calls", "JSON/HTTPS")
    Rel(api, backend2, "Calls", "JSON/HTTPS")
    Rel(api, db, "Reads/writes", "{ORM/data layer}")
    Rel(api, queue, "Publishes events", "{messaging protocol}")
    Rel(api, auth, "Validates tokens", "JSON/HTTPS")
    Rel(api, dataplatform, "Syncs data", "JSON/HTTPS")

    UpdateLayoutConfig($c4ShapeInRow="3", $c4BoundaryInRow="1")
```

---

## Standard Container Diagram (Simple)

Simplified version for projects with a single backend service.

```mermaid
C4Container
    title Container Diagram - {PROJECT_NAME}

    Person(user, "{Primary User}", "{Description}")

    System_Boundary(system, "{PROJECT_NAME}") {
        Container(spa, "Web Frontend", "{frontend tech}", "User interface")
        Container(api, "API Service", "{backend tech}", "Business logic and data access")
        ContainerDb(db, "Database", "{database}", "Data persistence")
    }

    System_Ext(ext, "{External System}", "{Description}")

    Rel(user, spa, "Uses", "HTTPS")
    Rel(spa, api, "API calls", "JSON/HTTPS")
    Rel(api, db, "Reads/writes", "{ORM/data layer}")
    Rel(api, ext, "{Action}", "{Protocol}")

    UpdateLayoutConfig($c4ShapeInRow="3", $c4BoundaryInRow="1")
```

---

## Standard Frontend Component Diagram

Internal structure of a typical web frontend following standard patterns.

```mermaid
C4Component
    title Component Diagram - Frontend [Container: Web Frontend]

    Container_Boundary(spa, "Web Frontend") {
        Component(shell, "App Shell", "{module system}", "Host application with routing")
        Component(auth, "Auth State", "{state}", "Authentication state and permissions")
        Component(router, "Protected Routes", "{router}", "Route guards based on permissions")

        Component(pages, "Page Components", "{frontend tech}", "Feature-specific page layouts")
        Component(features, "Feature Libraries", "{shared libraries}", "Domain components")
        Component(shared, "Shared Components", "{shared libraries}", "Common UI components")

        Component(hooks, "Data Hooks", "{data-fetching}", "Server state management")
        Component(api, "API Client", "{http client}", "HTTP client for backend calls")
    }

    Rel(shell, auth, "Provides")
    Rel(shell, router, "Contains")
    Rel(router, pages, "Routes to")
    Rel(pages, features, "Composes")
    Rel(features, shared, "Uses")
    Rel(features, hooks, "Fetches via")
    Rel(hooks, api, "Calls")

    UpdateLayoutConfig($c4ShapeInRow="3", $c4BoundaryInRow="1")
```

---

## Standard Backend Component Diagram

Internal structure of a typical layered backend service. Adjust the layers to match your
stack and architecture — not every service needs an event publisher or security filter.

```mermaid
C4Component
    title Component Diagram - Backend Service [Container: {backend tech}]

    Container_Boundary(api, "Backend Service") {
        Component(controllers, "Controllers", "{web framework}", "HTTP endpoints")
        Component(services, "Services", "{service layer}", "Business logic and validation")
        Component(repositories, "Repositories", "{ORM/data layer}", "Data access layer")
        Component(models, "Models", "{model type}", "Entities and DTOs")
        Component(events, "Event Publisher", "{messaging library}", "Publishes events (optional)")
        Component(security, "Security Filter", "{security layer}", "Request authentication (optional)")
    }

    ContainerDb(db, "Database", "{database}")
    ContainerQueue(queue, "Message Queue", "{message queue}")

    Rel(controllers, security, "Protected by")
    Rel(controllers, services, "Delegates to")
    Rel(services, repositories, "Persists via")
    Rel(services, models, "Maps to")
    Rel(services, events, "Publishes to")
    Rel(repositories, db, "Reads/writes")
    Rel(events, queue, "Sends events")

    UpdateLayoutConfig($c4ShapeInRow="3", $c4BoundaryInRow="1")
```

---

## C4 Element Reference

### Shapes

| Element | Syntax | Use For |
|---------|--------|---------|
| Person | `Person(id, "Name", "Description")` | Users/actors |
| System | `System(id, "Name", "Description")` | Your system |
| External System | `System_Ext(id, "Name", "Description")` | External systems |
| Container | `Container(id, "Name", "Tech", "Description")` | Apps, services |
| Database | `ContainerDb(id, "Name", "Tech", "Description")` | Databases |
| Queue | `ContainerQueue(id, "Name", "Tech", "Description")` | Message queues |
| Component | `Component(id, "Name", "Tech", "Description")` | Internal components |

### Boundaries

| Element | Syntax | Use For |
|---------|--------|---------|
| System Boundary | `System_Boundary(id, "Name") { ... }` | Group containers |
| Container Boundary | `Container_Boundary(id, "Name") { ... }` | Group components |
| Enterprise Boundary | `Enterprise_Boundary(id, "Name") { ... }` | Organization scope |

### Relationships

| Element | Syntax |
|---------|--------|
| Basic | `Rel(from, to, "Label")` |
| With protocol | `Rel(from, to, "Label", "Protocol")` |
| Bidirectional | `BiRel(a, b, "Label")` |

---

## Tips for Good Diagrams

1. **Keep descriptions brief** - Use format "Does X using Y"
2. **Show 5-10 elements max** - More becomes hard to read
3. **Use consistent naming** - Match names across diagram levels
4. **Focus on communication** - Relationships are most important
5. **Add protocols** - Show HTTPS, the messaging protocol, etc. for clarity
