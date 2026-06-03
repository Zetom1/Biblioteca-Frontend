<script setup>
import { ref, onMounted } from 'vue';
import bookService from '../services/bookServices'; // Asegúrate de que la ruta coincida con tu carpeta

// Estado reactivo
const libros = ref([]);
const cargando = ref(true);
const mensajeError = ref('');

// Función para traer los datos del backend
const cargarCatalogo = async () => {
  try {
    cargando.value = true;
    libros.value = await bookService.getLibros();
  } catch (error) {
    mensajeError.value = 'Error al conectar con la biblioteca.';
    console.error(error);
  } finally {
    cargando.value = false;
  }
};

// Se ejecuta automáticamente al cargar la página
onMounted(() => {
  cargarCatalogo();
});
</script>

<template>
  <div class="contenedor">
    <h1 class="titulo">Catálogo de la Biblioteca</h1>
    
    <div v-if="cargando" class="mensaje">Cargando catálogo...</div>
    <div v-if="mensajeError" class="mensaje error">{{ mensajeError }}</div>

    <div v-if="!cargando && libros.length > 0" class="grilla-libros">
      
      <div v-for="libro in libros" :key="libro.id" class="tarjeta-libro">
        
        <div class="imagen-contenedor">
          <img 
            :src="libro.url || 'https://via.placeholder.com/150x200?text=Sin+Portada'" 
            :alt="'Portada de ' + libro.titulo"
            class="portada"
          />
        </div>

        <div class="info-libro">
          <h3>{{ libro.titulo }}</h3>
          <p class="stock" :class="{ 'sin-stock': libro.cantidad === 0 }">
            Disponibles: <strong>{{ libro.cantidad }}</strong>
          </p>
          
          <div class="acciones">
            <button :disabled="libro.cantidad === 0" class="btn prestar">Prestar</button>
            <button class="btn devolver">Devolver</button>
          </div>
        </div>

      </div>
    </div>
    
    <div v-if="!cargando && libros.length === 0" class="mensaje">
      No hay libros registrados en el inventario.
    </div>
  </div>
</template>

<style scoped>
/* Estilos básicos para que parezca una biblioteca profesional */
.contenedor {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  font-family: Arial, sans-serif;
}

.titulo {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 30px;
}

.grilla-libros {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
}

.tarjeta-libro {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  transition: transform 0.2s;
  background-color: white;
}

.tarjeta-libro:hover {
  transform: translateY(-5px);
}

.portada {
  width: 100%;
  height: 300px;
  object-fit: cover;
  border-bottom: 1px solid #eee;
}

.info-libro {
  padding: 15px;
  text-align: center;
}

.info-libro h3 {
  margin: 0 0 10px 0;
  font-size: 1.2rem;
  color: #333;
}

.stock {
  margin-bottom: 15px;
  color: #28a745;
}

.sin-stock {
  color: #dc3545;
}

.acciones {
  display: flex;
  justify-content: space-between;
  gap: 10px;
}

.btn {
  flex: 1;
  padding: 8px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
  color: white;
}

.prestar { background-color: #007bff; }
.prestar:hover { background-color: #0056b3; }
.prestar:disabled { background-color: #ccc; cursor: not-allowed; }

.devolver { background-color: #6c757d; }
.devolver:hover { background-color: #5a6268; }

.mensaje { text-align: center; font-size: 1.2rem; margin-top: 20px; }
.error { color: #dc3545; }
</style>