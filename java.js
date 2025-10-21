const productos = [
    {
      nombre: 'Casa numero 1',
      descripcion: 'Esta casa se ubica en Tijuana',
      precio: 2000 ,
      imagen: 'casa1.jpeg'
    },
    {
      nombre: 'Casa numero 2',
      descripcion: 'Esta casa se ubica en Mexicali',
      precio: 5000 ,
      imagen: 'casa2.jpeg'
    },
    {
      nombre: 'Casa numero 3',
      descripcion: 'Esta casa se ubica en Ciudad de Maxico',
      precio: 9999 ,
      imagen: 'casa3.jpeg'
    },
    {
      nombre: 'Casa numero 4',
      descripcion: 'Esta casa se ubica en Cuernavaca',
      precio: 60000 ,
      imagen: 'casa4.jpeg'
    }
  ];
  
  const catalogo = document.getElementById('catalogo');
  
  function crearTarjetaProducto(producto) {
    const card = document.createElement('div');
    card.className = 'producto-card';
  
    const imagen = document.createElement('img');
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;
  
    const titulo = document.createElement('h2');
    titulo.textContent = producto.nombre;
  
    const descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;
  
    const precio = document.createElement('span');
    precio.className = 'precio';
    precio.textContent = `$${producto.precio.toFixed(2)}`;
  
    const boton = document.createElement('button');
    boton.className = 'btn-comprar';
    boton.textContent = 'Comprar';
  
    // Ensamblar la tarjeta
    card.appendChild(imagen);
    card.appendChild(titulo);
    card.appendChild(descripcion);
    card.appendChild(precio);
    card.appendChild(boton);
  
    return card;
  }
  
  function renderizarCatalogo() {
    productos.forEach(producto => {
      const tarjeta = crearTarjetaProducto(producto);
      catalogo.appendChild(tarjeta);
    });
  }
  
  window.onload = renderizarCatalogo;