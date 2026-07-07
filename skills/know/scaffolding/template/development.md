# Development: {PROJECT_NAME}

> **Note:** For shared setup, testing frameworks, and contribution guidelines, link to your team docs here, e.g.:
> - {Link to your getting-started guide} - Prerequisites, toolchain basics, IDE setup
> - {Link to your contributing guide} - Git workflow, commit standards, MR/PR process
> - {Link to your frontend testing guide} - Unit, component, and visual test patterns
> - {Link to your backend testing guide} - Unit and integration test patterns
> - {Link to your backend style guide} - Code patterns, service structure
> - {Link to your frontend style guide} - Component patterns, structure

---

## Access Requirements

Request access to:

- [ ] Git repository
- [ ] Secrets vault: `{vault-name}`
- [ ] Team channel: #{team-channel}
- [ ] Issue tracker: {PROJECT} board

---

## Project Structure

```
{Sketch your repo's directory layout here}

Example:
{apps-or-services}/
├── {layer}/{app}/            # Backend service
└── {context}/{app}/          # Frontend (if applicable)

{libs-or-packages}/
├── {context}-fe/             # Frontend libraries
└── {context}-be/             # Backend libraries
```

| Component | Location | Purpose |
|-----------|----------|---------|
| Backend | `{path/to/backend/app}` | {Purpose} |
| Frontend | `{path/to/frontend/app}` | {Purpose} |
| Libraries | `{path/to/shared/libs}` | Shared code |

---

## Local Setup

### Environment Files

**Frontend:**
```bash
cp {path/to/frontend/app}/.env.template {path/to/frontend/app}/.env.local
```

| Variable | Description | Source |
|----------|-------------|--------|
| `{VAR_1}` | {Description} | {Secrets vault / Generate / etc.} |

**Backend:**
```bash
cp {path/to/backend/app}/{config-template} \
   {path/to/backend/app}/{local-config}
```

| Variable | Description | Source |
|----------|-------------|--------|
| `{VAR_1}` | {Description} | {Secrets vault / Generate / etc.} |

### Secrets

Vault: `{vault-name}`

| Secret | Vault Item | Usage |
|--------|------------|-------|
| {Secret 1} | {Item name} | {Where to put it} |

### Database

```bash
# Start local database
docker-compose -f {path/to/docker-compose.yml} up -d
```

| Property | Value |
|----------|-------|
| Host | localhost |
| Port | {port} |
| Database | {database-name} |

---

## Running the Application

> Replace the commands below with your toolchain's commands (build system, package scripts, etc.).

### Backend

```bash
{dev server command} {backend-app}
```

URL: http://localhost:{port}

### Frontend

```bash
{dev server command} {frontend-app}

# With any additional dev options (e.g. dev remotes, mock mode)
{dev server command} {frontend-app} {--option=value}
```

URL: http://localhost:{port}

---

## Testing

### Running Tests

> Replace the commands below with your toolchain's commands.

```bash
# Backend unit tests
{test command} {backend-app}

# Frontend unit tests
{test command} {frontend-lib}

# Component tests
{component test command} {frontend-lib}

# E2E tests (requires backend running)
{e2e test command} {app}-e2e
```

### Project-Specific Test Data

**Fixtures:**
```
// Location: {path-to-fixtures}
import { mock{Entity} } from '{fixture-path}';
```

**Test Users:**

| User | Role | Credentials |
|------|------|-------------|
| {test-user-1} | {Role} | {How to get creds} |

### E2E Test Scenarios

Key user flows with E2E coverage:

| Scenario | Test File |
|----------|-----------|
| {Scenario 1} | `{file}.{test-ext}` |
| {Scenario 2} | `{file}.{test-ext}` |

### Coverage Requirements

| Metric | Target |
|--------|--------|
| Line coverage | {X}% |
| Branch coverage | {X}% |

---

## Contributing

### Issue Tracker & Communication

- **Project Key:** `{PROJECT_KEY}`
- **Team Channel:** #{team-channel}
- **Team Lead:** {name}

### Code Locations

| Type of Change | Location |
|----------------|----------|
| UI Components | `{path/to/ui/components}` |
| Feature Logic | `{path/to/feature/logic}` |
| API Endpoints | `{path/to/api/controllers}` |
| Business Logic | `{path/to/business/logic}` |

### Code Review Focus Areas

For this project, reviewers should pay attention to:

- [ ] {Project-specific concern 1}
- [ ] {Project-specific concern 2}
- [ ] {Project-specific concern 3}

---

## Common Issues

### {Issue 1}

**Symptom:** {What you see}

**Solution:** {How to fix}

---

## Useful Commands

> Replace with your toolchain's commands.

| Command | Purpose |
|---------|---------|
| `{dev server command} {app}` | Start application |
| `{test command} {app}` | Run tests |
| `{lint command} {app}` | Lint code |
| `{dependency graph command} {app}` | View dependencies |

---

## Related Documents

- [Application Structure](./application-structure.md) - Architecture and C4 diagrams
- [Technical Considerations](./technical-considerations.md) - Integrations and data models
- [Mission and Value](./2_business-context/1_mission-and-value.md) - Business context

---
