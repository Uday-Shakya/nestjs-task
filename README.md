# Nest.js API with PostgreSQL & JWT Auth

A comprehensive Nest.js API featuring PostgreSQL integration, TypeORM, JWT Authentication, and a specific implementation for Users and Tasks.

## Features

- **Database**: PostgreSQL with TypeORM.
- **Authentication**: JWT-based auth with `passport-jwt`.
- **User Management**: Sign up, Login, and CRUD operations.
- **Task Management**: Create, Read, Delete, and Update Tasks (with user ownership).
- **Validation**: Global validation pipes using `class-validator`.
- **Testing**: Unit tests for Services and Controllers.

## Project Setup

### Prerequisites

- Node.js (v18+)
- PostgreSQL Database
- npm

### Installation

1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Configure Environment Variables:
    - Copy `env.example` to `.env`.
    - Update `.env` with your database credentials.

    ```bash
    cp env.example .env
    ```

### Running the App

```bash
# development
npm run start:dev

# production mode
npm run start:prod
```

### Running Tests

```bash
# unit tests
npm run test

# e2e tests
npm run test:e2e
```

## API Endpoints

### Auth
- `POST /auth/login`: Login and receive access token.

### Users
- `POST /users`: Register a new user.
- `GET /users`: Get all users (Protected).
- `GET /users/:id`: Get user by ID (Protected).
- `DELETE /users/:id`: Delete user (Protected).

### Tasks
- `POST /tasks`: Create a new task (Protected).
- `GET /tasks`: Get all tasks for current user (Protected).
- `GET /tasks/:id`: Get task by ID (Protected).
- `DELETE /tasks/:id`: Delete task (Protected).
- `PATCH /tasks/:id/status`: Update task status (Protected).

## License

[MIT](LICENSE)
