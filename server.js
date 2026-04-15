const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const Todo = require('./models/Todo');
const todosRouter = require('./routes/todos');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/todoapp';

app.use(cors());
app.use(express.json());
app.use('/api/todos', todosRouter);

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'client', 'dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'client', 'dist', 'index.html'));
  });
}

async function seedTodos() {
  const count = await Todo.countDocuments();
  if (count === 0) {
    const defaultTodos = [
      { text: 'eat' },
      { text: 'play' },
      { text: 'code' },
      { text: 'sleep' }
    ];
    await Todo.insertMany(defaultTodos);
    console.log('Seeded default todos:', defaultTodos.map((todo) => todo.text).join(', '));
  }
}

async function startServer() {
  try {
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('Connected to MongoDB');
    await seedTodos();
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
