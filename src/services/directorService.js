const prisma = require('../prisma/client');

class DirectorService {
  async getAllDirectors() {
    return await prisma.director.findMany({
      include: { movies: true },
    });
  }

  async getDirectorById(id) {
    return await prisma.director.findUnique({
      where: { id: parseInt(id) },
      include: { movies: true },
    });
  }

  async createDirector(data) {
    return await prisma.director.create({
      data,
    });
  }

  async updateDirector(id, data) {
    return await prisma.director.update({
      where: { id: parseInt(id) },
      data,
    });
  }

  async deleteDirector(id) {
    return await prisma.director.delete({
      where: { id: parseInt(id) },
    });
  }
}

module.exports = new DirectorService();