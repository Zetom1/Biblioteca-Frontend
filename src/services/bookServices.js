import axios from 'axios';

// Configuramos la URL base de tu backend de Spring Boot
const API_URL = 'http://localhost:8080/api/libros';

export default {
  // 1. Obtener todos los libros del catálogo
  getLibros() {
    return axios.get(API_URL)
      .then(response => response.data);
  },

  // 2. Procesar el préstamo de un libro
  prestarLibro(id) {
    return axios.post(`${API_URL}/${id}/prestar`)
      .then(response => response.data);
  },

  // 3. Procesar la devolución de un libro
  devolverLibro(id) {
    return axios.post(`${API_URL}/${id}/devolver`)
      .then(response => response.data);
  }
};