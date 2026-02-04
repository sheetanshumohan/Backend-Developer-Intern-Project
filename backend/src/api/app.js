const express = require('express');
const cors = require('cors');
const morgan=require('morgan')
const fs = require('fs');
const path = require('path');


const connectDB = require('./config/db');
const authRoutes = require('../api/v1/routes/authRoutes');
const taskRoutes = require('../api/v1/routes/taskRoutes');


const accessLogStream = fs.createWriteStream(
  path.join(__dirname, 'access.log'), 
  { flags: 'a' }
);

const app = express();
connectDB();

app.use(cors()); 
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(morgan('combined', { stream: accessLogStream }));
app.use(morgan('dev'));


app.use('/api/v1/auth', authRoutes)
app.use('/api/v1/tasks', taskRoutes);

module.exports = app;