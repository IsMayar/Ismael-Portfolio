# Portfolio Backend

Spring Boot backend for the Ismael Mayar portfolio contact form.

## Tech Stack

- Java 21
- Spring Boot
- Spring Data JPA
- Spring Security
- JWT Authentication
- BCrypt
- PostgreSQL local database
- Maven
- Bean Validation
- REST API

## Local PostgreSQL Setup

PostgreSQL should run locally on your machine, not in Docker.

Create the database:

```bash
psql -U postgres -c "CREATE DATABASE ismael_portfolio;"
```

Or, if `createdb` is available:

```bash
createdb -U postgres ismael_portfolio
```

If `psql` is not available on your PATH, open pgAdmin or your PostgreSQL SQL tool and run:

```sql
CREATE DATABASE ismael_portfolio;
```

Update credentials in `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/ismael_portfolio
spring.datasource.username=postgres
spring.datasource.password=YOUR_PASSWORD
```

Optional auth/admin environment variables:

```bash
JWT_SECRET=replace-with-a-long-random-secret
ADMIN_NAME=Ismael Mayar
ADMIN_EMAIL=admin@ismaelmayar.com
ADMIN_PASSWORD=Admin@12345
```

## Run Backend

```bash
cd backend
mvn spring-boot:run
```

The API runs at:

```text
http://localhost:8080
```

## API Endpoints

Submit a contact message:

```http
POST /api/contact
```

Example curl request:

```bash
curl -X POST http://localhost:8080/api/contact \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Test User\",\"email\":\"test@example.com\",\"subject\":\"Project inquiry\",\"message\":\"Hello from the portfolio form.\"}"
```

Public compatibility endpoint:

```http
GET /api/contact
```

Admin authentication:

```http
POST /api/auth/login
GET /api/auth/me
```

Default admin credentials:

```text
Email: admin@ismaelmayar.com
Password: Admin@12345
```

The admin user is seeded on startup if no admin exists. The password is saved as a BCrypt hash.

Protected admin endpoints:

```http
GET /api/admin/dashboard/stats
GET /api/admin/messages
GET /api/admin/messages/{id}
PATCH /api/admin/messages/{id}/read
PATCH /api/admin/messages/{id}/unread
DELETE /api/admin/messages/{id}
```

Login test:

```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"admin@ismaelmayar.com\",\"password\":\"Admin@12345\"}"
```

Use the returned token on protected requests:

```bash
curl http://localhost:8080/api/admin/messages \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## CORS

The backend allows frontend requests from:

- `http://localhost:5173`
- `http://127.0.0.1:5173`

Update `app.cors.allowed-origins` in `application.properties` if your frontend uses a different local port.
