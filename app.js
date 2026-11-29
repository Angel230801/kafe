// Estructura JSON válida (comillas dobles) con 4 productos de la cafetería "kafe"
const menuCafeteriaJson = `[
  {
    "id": 1,
    "titulo": "Espresso Doble de Origen ($2.50)",
    "descripcion": "Extracción concentrada de granos arábica de tueste medio con notas a cacao amargo y crema avellana, ideal para empezar el día.",
    "imagen": "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": 2,
    "titulo": "Cappuccino Vainilla Artesanal ($3.80)",
    "descripcion": "Espresso doble combinado con leche vaporizada sedosa, microespuma cremosa y un toque suave de vainilla natural.",
    "imagen": "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": 3,
    "titulo": "Cold Brew Cítrico ($4.00)",
    "descripcion": "Café infusionado en frío durante 16 horas, servido sobre hielo con baja acidez, refrescante y con un sutil toque cítrico.",
    "imagen": "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": 4,
    "titulo": "Croissant de Mantequilla Horneado ($3.20)",
    "descripcion": "Hojaldre francés crujiente por fuera y tierno por dentro, horneado cada mañana para acompañar tu bebida favorita.",
    "imagen": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80"
  }
]`;

/**
 * Convierte el JSON en arreglo, recorre cada producto con .map()
 * para armar tarjetas Bootstrap e inserta el HTML en el DOM.
 */
function renderizarMenuCafeteria() {
  const contenedor = document.getElementById("contenedor-menu");

  if (!contenedor) {
    console.error("No se encontró el elemento #contenedor-menu en el DOM.");
    return;
  }

  try {
    const productos = JSON.parse(menuCafeteriaJson);

    const tarjetasHtml = productos
      .map((producto) => {
        return `
          <div class="col-12 col-sm-6 col-lg-3">
            <div class="card h-100 shadow-sm">
              <img
                src="${producto.imagen}"
                class="card-img-top"
                alt="${producto.titulo}"
                style="height: 180px; object-fit: cover;"
              />
              <div class="card-body d-flex flex-column">
                <h5 class="card-title">${producto.titulo}</h5>
                <p class="card-text">${producto.descripcion}</p>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    contenedor.innerHTML = tarjetasHtml;
  } catch (error) {
    console.error("Error al parsear el JSON del menú:", error);
    contenedor.innerHTML = `
      <div class="col-12">
        <div class="alert alert-danger" role="alert">
          Error al cargar los productos del menú. Revisa el formato JSON.
        </div>
      </div>
    `;
  }
}

// Ejecutar al cargar la página
document.addEventListener("DOMContentLoaded", renderizarMenuCafeteria);
