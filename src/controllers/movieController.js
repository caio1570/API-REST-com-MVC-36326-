const movieService = require('../services/movieService');

class MovieController {
  async getAll(req, res) {
    try {
      const movies = await movieService.getAllMovies();
      res.json(movies);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getById(req, res) {
    try {
      const movie = await movieService.getMovieById(req.params.id);
      if (!movie) {
        return res.status(404).json({ error: 'Filme nao encontrado' });
      }
      res.json(movie);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async create(req, res) {
    try {
      const movie = await movieService.createMovie(req.body);
      res.status(201).json(movie);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async update(req, res) {
    try {
      if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ error: 'Request nao pode estar vazio' });
      }

      const movie = await movieService.updateMovie(req.params.id, req.body);
      res.json(movie);
    } catch (error) {
      if (error.code === 'P2025') {
        res.status(404).json({ error: 'Filme nao encontrado' });
      } else {
        res.status(500).json({ error: error.message });
      }
    }
  }

  async delete(req, res) {
    try {
      await movieService.deleteMovie(req.params.id);
      res.status(204).send();
    } catch (error) {
      if (error.code === 'P2025') {
        res.status(404).json({ error: 'Filme nao encontrado' });
      } else {
        res.status(500).json({ error: error.message });
      }
    }
  }
}

module.exports = new MovieController();