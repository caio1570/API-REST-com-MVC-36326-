const prisma = require('../prisma/client');

class MovieService {
  async getAllMovies() {
    return await prisma.movie.findMany({
      include: { director: true },
    });
  }

  async getMovieById(id) {
    return await prisma.movie.findUnique({
      where: { id: parseInt(id) },
      include: { director: true },
    });
  }

  async createMovie(data) {
    return await prisma.movie.create({
      data,
      include: { director: true },
    });
  }

  async updateMovie(id, data) {
    return await prisma.movie.update({
      where: { id: parseInt(id) },
      data,
      include: { director: true },
    });
  }

  async deleteMovie(id) {
    return await prisma.movie.delete({
      where: { id: parseInt(id) },
    });
  }
}

module.exports = new MovieService();