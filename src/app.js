const express = require('express');
const directorRoutes = require('./routes/directorRoutes');
const movieRoutes = require('./routes/movieRoutes');

const app = express();


app.use(express.json());


app.use('/api/directors', directorRoutes);
app.use('/api/movies', movieRoutes);

module.exports = app;