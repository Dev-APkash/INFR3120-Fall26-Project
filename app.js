// Load variables from the .env file (MONGO_URI, JWT_SECRET, CLIENT_URL) into process.env
require('dotenv').config({ quiet: true });

// Treat dates as Toronto time. Render's servers run in UTC, so without
// this a session entered for 3:00 PM would be saved and shown as the wrong time.
process.env.TZ = 'America/Toronto';

var createError = require('http-errors');
var express = require('express');
var logger = require('morgan');
var mongoose = require('mongoose');
var cors = require('cors');

var authRouter = require('./routes/auth');
// TODO (Avanish): add the sessions router here once routes/sessions.js exists:
// var sessionsRouter = require('./routes/sessions');

// Connect to MongoDB Atlas using the connection string from .env
if (!process.env.MONGO_URI) {
  console.log('MONGO_URI is missing. Create a .env file (see .env.example).');
} else {
  mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.log('MongoDB connection error:', err.message));
}

var app = express();

// CORS: the Angular app runs on a different address (localhost:4200 or Netlify),
// so the browser only lets it call this API if we allow that address here.
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:4200' }));

app.use(logger('dev'));
app.use(express.json()); // reads JSON request bodies into req.body

// Home URL: a simple message so we can see the API is running
app.get('/', function(req, res) {
  res.json({ message: 'StudySpot API' });
});

// API routes
app.use('/api/auth', authRouter);
// TODO (Avanish): app.use('/api/sessions', sessionsRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler: send errors back as JSON (the Angular app shows the message)
app.use(function(err, req, res, next) {
  // Mongoose validation errors (e.g. a required field is empty) are the user's fault: 400
  var status = err.name === 'ValidationError' ? 400 : (err.status || 500);
  res.status(status).json({ message: err.message });
});

module.exports = app;
