# Notes API

A RESTful Notes API built with Node.js, Express, and MongoDB. The API supports user authentication and persistent CRUD operations for notes.

## Live Links

- **GitHub Repository:** https://github.com/adigson/notes-api
- **Render Deployment:** [live API URL](https://notes-api-yg9c.onrender.com/health)

## Features

- User registration and login
- Password hashing with bcrypt
- JWT-based authentication
- Create, read, update, and delete notes
- MongoDB data persistence with Mongoose
- JSON request and response bodies
- Centralized API error handling

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens
- bcryptjs
- dotenv
- cors

## Project Structure

```text
notes-api/
|-- config/
|   `-- db.js
|-- controllers/
|   |-- authController.js
|   `-- noteController.js
|-- middleware/
|   |-- authMiddleware.js
|   `-- errorHandler.js
|-- models/
|   |-- User.js
|   `-- Note.js
|-- routes/
|   |-- authRoutes.js
|   `-- noteRoutes.js
|-- screenshots/
|   `-- .gitkeep
|-- .env
|-- .env.example
|-- .gitignore
|-- package.json
|-- README.md
`-- server.js
```

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm
- A MongoDB Atlas account or a local MongoDB instance

### Installation

```bash
git clone <repository-url>
cd notes-api
npm install
cp .env.example .env
```

On Windows Command Prompt, use:

```bash
copy .env.example .env
```

### Environment Variables

Configure `.env` with the following values:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
```

| Variable | Description |
|---|---|
| `PORT` | Port used by the local server. Defaults to `5000`. |
| `MONGODB_URI` | MongoDB Atlas or local MongoDB connection string. |
| `JWT_SECRET` | Secret key used to sign and verify JWT access tokens. |

Keep `.env` private and never commit real credentials.

### Run Locally

Development mode:

```bash
npm run dev
```

Production-style local mode:

```bash
npm start
```

The server will be available at `http://localhost:5000`.

## API

### Health Check

Returns the current server status.

```http
GET /health
```

Example response:

```json
{
  "status": "ok",
  "environment": "development"
}
```

### Authentication

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| `POST` | `/api/auth/register` or `/api/auth/signup` | Register a new user | No |
| `POST` | `/api/auth/login` | Authenticate a user and return a JWT | No |

### Notes

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| `GET` | `/api/notes` | Retrieve notes for the authenticated user | Yes |
| `POST` | `/api/notes` | Create a note | Yes |
| `GET` | `/api/notes/:id` | Retrieve one note | Yes |
| `PUT` | `/api/notes/:id` | Update a note | Yes |
| `DELETE` | `/api/notes/:id` | Delete a note | Yes |

Send the JWT with protected requests:

```http
Authorization: Bearer <jwt-token>
```

## Deployment on Render

1. Push the project to GitHub.
2. Create a new **Web Service** in Render and connect the repository.
3. Use `npm install` as the build command.
4. Use `npm start` as the start command.
5. Add `MONGODB_URI`, `JWT_SECRET`, and `NODE_ENV=production` as environment variables.
6. Deploy the service and copy its HTTPS URL.

## Testing the Deployment

Open or request the deployed health endpoint:

```text
https://<your-render-service>.onrender.com/health
```

Example successful response:

```json
{
  "status": "ok",
  "environment": "production"
}
```

## Screenshot

Save a Postman screenshot showing a successful request to the deployed health endpoint as:

```text
screenshots/render-health-check.png
```

The screenshot should show `GET https://notes-api-yg9c.onrender.com/health`, a `200 OK` response, and the JSON response body. Do not include passwords, tokens, or other credentials.

![Postman health check](screenshots/render-health-check.png)
![Postman bearer token check](screenshots/render-protected-notes-request-with-bearer-token.png)
![Postman without bearer token check](screenshots/render-protected-notes-request-without-bearer-token.png)

```markdown
![Postman health check](screenshots/render-health-check.png)
```