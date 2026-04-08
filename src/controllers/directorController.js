const directorService = require('../services/directorService');

class DirectorController {
  async getAll(req, res) {
    try {
      const directors = await directorService.getAllDirectors();
      res.json(directors);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getById(req, res) {
    try {
      const director = await directorService.getDirectorById(req.params.id);
      if (!director) {
        return res.status(404).json({ error: 'Diretor nao encontrado' });
      }
      res.json(director);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async create(req, res) {
    try {
      const director = await directorService.createDirector(req.body);
      res.status(201).json(director);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async update(req, res) {
    try {
      if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ error: 'Request nao pode estar vazio' });
      }

      const director = await directorService.updateDirector(req.params.id, req.body);
      res.json(director);
    } catch (error) {
      if (error.code === 'P2025') {
        res.status(404).json({ error: 'Diretor nao encontrado' });
      } else {
        res.status(500).json({ error: error.message });
      }
    }
  }

  async delete(req, res) {
    try {
      await directorService.deleteDirector(req.params.id);
      res.status(204).send();
    } catch (error) {
      if (error.code === 'P2025') {
        res.status(404).json({ error: 'Diretor nao encontrado' });
      } else {
        res.status(500).json({ error: error.message });
      }
    }
  }
}

module.exports = new DirectorController();