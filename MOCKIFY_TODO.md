# Mockify — Project TODO

This file is the working project checklist. Update it as tasks are completed.

## How we use this list

- **At the start of a session:** review the current status and choose one small next task.
- **At the end of a session:** mark completed work, record decisions, and note the next step.
- Keep the work incremental. Do not move to the next item until the current one is understood and verified.

## Current milestone: Backend foundation

### Completed
- [x] Create the parent Git repository for the full project.
- [x] Set up the Angular frontend.
- [x] Set up the Spring Boot backend (Java 21, Maven).
- [x] Open the parent project in IntelliJ, with frontend and backend under one repository.
- [x] Configure the root `.gitignore` for frontend, backend build output, IDE files, environment files, and OS files.
- [x] Configure and verify Maven in IntelliJ.
- [x] Commit and push the full-stack project setup.
- [x] Add Spring Boot Actuator.
- [x] Configure Actuator health at `/api/v1/health`.
- [x] Create the generic `ApiResponse<T>` DTO.
- [x] Create the custom `MockifyHealthIndicator` to add a Mockify-specific health message.

### In progress / verify
- [ ] Verify `/api/v1/health` includes the custom `mockify` component and message.
- [ ] Keep Actuator's standard health response; do not wrap it in `ApiResponse<T>`.
- [ ] Use `show-details=always` and `show-components=always` during development.
- [ ] Later, configure production settings to hide health details/components (`never`) and review endpoint access/security.
- [ ] Remove the temporary `InfoController` if it was created; Actuator owns operational health/info endpoints.

## Next development milestones

### Backend foundation
- [ ] Review and settle package responsibilities (`config`, `controller`, `dto`, `exception`, `health`, `model`, `repository`, `service`).
- [ ] Add centralized exception handling when the first business API is introduced.
- [ ] Add application-specific API endpoints only for Mockify functionality, not operational health checks.

### Frontend/backend integration
- [ ] Create a small backend business/API endpoint when its purpose is defined.
- [ ] Configure Angular to call the Spring Boot API.
- [ ] Verify local frontend-to-backend communication.

### Shared data definition
- [ ] Design a common, destination-independent data definition model.
- [ ] Support manual field definitions.
- [ ] Plan schema-derived definitions for existing databases.
- [ ] Represent field types, providers, constraints, and relationships.

### Generation engine
- [ ] Add Datafaker.
- [ ] Generate records dynamically from the shared data definition.
- [ ] Add preview functionality using the shared generation engine.

### Database output
- [ ] Implement database connection configuration.
- [ ] Inspect schemas, tables, columns, types, primary keys, and foreign keys.
- [ ] Map generated data to database columns.
- [ ] Insert generated records in batches.

### File output
- [ ] Add CSV and JSON export.
- [ ] Consider SQL and Parquet export later.

## Architecture decisions to preserve

- One parent Git repository contains both frontend and backend.
- Spring Boot serves as the backend; Angular is the frontend.
- The application is local-first initially.
- Manual definitions and database-schema-derived definitions should normalize into one common internal data definition.
- The generation engine is independent of the output destination.
- Database and file output are separate delivery paths.
- Actuator is for operational monitoring (health/metrics/info); custom application APIs are for Mockify business functionality.
- Keep Actuator's native health response and enrich it with custom health contributors rather than wrapping it in `ApiResponse<T>`.
