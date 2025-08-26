const express = require('express');
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');
const PORT = require('./config/server');

const app = express();