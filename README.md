# Ismael Mayar Portfolio

A full-stack portfolio application for Ismael Mayar with a React/TypeScript frontend and a Spring Boot/PostgreSQL backend contact API.

## Tech Stack

Frontend:

- React + TypeScript
- Tailwind CSS
- shadcn/ui-style reusable components
- HeroUI components
- Framer Motion
- Vite

Backend:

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

## Project Structure

```text
.
  frontend/
    src/
      components/
      context/
      data/
      lib/
      pages/
      sections/
      services/
      types/
    public/
  backend/
    src/main/java/com/ismaelmayar/portfolio/
      config/
      contact/
        controller/
        dto/
        entity/
        repository/
        service/
      auth/
      admin/
      user/
      exception/
```

## Local PostgreSQL

PostgreSQL must be installed and running locally.

Create the database:

```bash
psql -U postgres -c "CREATE DATABASE ismael_portfolio;"
```

Or:

```bash
createdb -U postgres ismael_portfolio
```

If `psql` is not available on your PATH, open pgAdmin or your PostgreSQL SQL tool and run:

```sql
CREATE DATABASE ismael_portfolio;
```

Update backend credentials in `backend/src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/ismael_portfolio
spring.datasource.username=postgres
spring.datasource.password=YOUR_PASSWORD
```

## Run Backend

```bash
cd backend
mvn spring-boot:run
```

Backend API:

```text
http://localhost:8080/api/contact
```

## Run Frontend

Install dependencies:

```bash
cd frontend
npm.cmd install
```

Start the development server:

```bash
cd frontend
npm.cmd run dev
```

Build for production:

```bash
cd frontend
npm.cmd run build
```

The frontend contact service defaults to:

```text
http://localhost:8080/api/contact
```

Optional `.env` override:

```bash
VITE_API_BASE_URL=http://localhost:8080/api
```

## Admin Dashboard

Admin URL:

```text
http://127.0.0.1:5173/admin/login
```

Default credentials:

```text
Email: admin@ismaelmayar.com
Password: Admin@12345
```

The backend seeds this admin user on startup if no admin user exists. The password is hashed with BCrypt before it is saved.

Optional backend environment variables:

```bash
JWT_SECRET=replace-with-a-long-random-secret
ADMIN_NAME=Ismael Mayar
ADMIN_EMAIL=admin@ismaelmayar.com
ADMIN_PASSWORD=Admin@12345
```

## Test Contact API

Postman:

- Method: `POST`
- URL: `http://localhost:8080/api/contact`
- Body type: `raw JSON`

```json
{
  "name": "Visitor Name",
  "email": "visitor@example.com",
  "subject": "Project inquiry",
  "message": "Hello from the portfolio contact form."
}
```

curl:

```bash
curl -X POST http://localhost:8080/api/contact \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Visitor Name\",\"email\":\"visitor@example.com\",\"subject\":\"Project inquiry\",\"message\":\"Hello from the portfolio contact form.\"}"
```

Login and get a JWT:

```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"admin@ismaelmayar.com\",\"password\":\"Admin@12345\"}"
```

Then call protected admin APIs with:

```text
Authorization: Bearer YOUR_TOKEN
```

Protected endpoints:

- `GET /api/auth/me`
- `GET /api/admin/dashboard/stats`
- `GET /api/admin/messages`
- `GET /api/admin/messages/{id}`
- `PATCH /api/admin/messages/{id}/read`
- `PATCH /api/admin/messages/{id}/unread`
- `DELETE /api/admin/messages/{id}`

## Frontend Customization

- Update projects in `frontend/src/data/projects.ts`
- Update skills in `frontend/src/data/skills.ts`
- Update services in `frontend/src/data/services.ts`
- Update the timeline in `frontend/src/data/journey.ts`
- Replace `frontend/public/Ismael-Mayar-Resume.pdf` with the final resume
- Replace social links in `frontend/src/data/navigation.ts`
