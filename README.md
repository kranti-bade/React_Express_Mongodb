# TodoApp

A full-stack Todo application built with React, Express, and MongoDB.

## Features

- Add new todo items
- Update todo text and completion status
- Delete todo items
- Persist todos in MongoDB
- Initial seed items: `eat`, `play`, `code`, `sleep`

## Setup

1. Install dependencies:
   ```bash
   npm install
   npm --prefix client install
   ```
2. Start MongoDB locally or configure a connection string in `.env`:
   ```bash
   MONGO_URI=mongodb://127.0.0.1:27017/todoapp
   ```
3. Run in development mode:
   ```bash
   npm run dev
   ```

The backend runs on `http://localhost:3000` and the React frontend runs on `http://localhost:5173`.

## Production build

1. Build frontend:
   ```bash
   npm --prefix client run build
   ```
2. Start server:
   ```bash
   npm start
   ```
