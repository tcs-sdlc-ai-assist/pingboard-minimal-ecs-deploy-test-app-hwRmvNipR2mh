# PingBoard

Minimal full-stack web app for validating AWS ECS Express deployment.

## Tech Stack

- **Backend:** Node.js 20 + Express
- **Frontend:** React + Vite

## API Endpoints

| Method | Path             | Description                |
| ------ | ---------------- | -------------------------- |
| GET    | `/health`        | Health check               |
| GET    | `/api/messages`  | Retrieve all messages      |
| POST   | `/api/messages`  | Create a new message       |

## How to Run

### Backend

```bash
cd backend
npm install
node server.js
```

### Frontend

```bash
cd frontend
npm install
npm run build
```

## Docker

```bash
docker build -t pingboard .
docker run -p 80:80 pingboard
```

## License

This project is private and proprietary.
