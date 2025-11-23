require('dotenv').config();
const express = require('express');
const app = express();
const db = require('./db');
const authRoutes = require('./routes/auth');
const employeeRoutes = require('./routes/employees');
const teamRoutes = require('./routes/teams');
const logRoutes = require('./routes/logs');

app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/teams', teamRoutes);
app.use('/api/logs', logRoutes);

const PORT = process.env.PORT || 5000;
db.authenticate()
  .then(() => db.sync()) // sync models (safe for dev)
  .then(() => {
    app.listen(PORT, () => console.log('Server started on port', PORT));
  })
  .catch(err => {
    console.error('DB connection failed:', err);
    process.exit(1);
  });
