const lista = document.getElementById('lista');
const formulario = document.getElementById('formulario');

// GET: obtiene y muestra los productos
async function cargarProductos() {
  const respuesta = await fetch('/productos');
  const productos = await respuesta.json();
  lista.innerHTML = '';

  productos.forEach(p => {
    const li = document.createElement('li');

    const id = document.createElement('span');
    id.className = 'id';
    id.textContent = p.id;

    const info = document.createElement('div');
    info.className = 'info';

    const nombre = document.createElement('span');
    nombre.className = 'nombre';
    nombre.textContent = p.nombre;

    const categoria = document.createElement('span');
    categoria.className = 'categoria';
    categoria.textContent = p.categoria;

    info.appendChild(nombre);
    info.appendChild(categoria);

    const precio = document.createElement('span');
    precio.className = 'precio';
    precio.textContent = `$${p.precio}`;

    // DELETE: botón para eliminar el producto
    const boton = document.createElement('button');
    boton.className = 'eliminar';
    boton.textContent = 'Eliminar';
    boton.addEventListener('click', async () => {
      await fetch(`/productos/${p.id}`, { method: 'DELETE' });
      cargarProductos();
    });

    li.appendChild(id);
    li.appendChild(info);
    li.appendChild(precio);
    li.appendChild(boton);
    lista.appendChild(li);
  });
}

// POST: envía el formulario a la API
formulario.addEventListener('submit', async (e) => {
  e.preventDefault();
  await fetch('/productos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      nombre: document.getElementById('nombre').value,
      precio: document.getElementById('precio').value,
      categoria: document.getElementById('categoria').value
    })
  });
  formulario.reset();
  cargarProductos();
});

cargarProductos();
