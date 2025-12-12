 // CATALOGO DE PRODUCTOS TIENDA DE TECNOLOGIA EN FORMATO JSON

const productos=[
    //seccion de Blusas
    {
        id:"1",
        titulo:"Blusa en tejido suave con hombros descubiertos. Cómoda, elegante y perfecta para un look casual chic",
        imagen:"https://i.pinimg.com/1200x/69/3b/fb/693bfbcda6c0c49602bd71fb41913a82.jpg",
        categoria:{
            nombre:"Blusas",
            id:"blusas"  //palbra clave  ser igual
        },
        precio:79.900
    },

{
        id:"2",
        titulo:"Blusa de punto elástico con escote off-shoulder. Ideal para días frescos con un toque sofisticado.",
        imagen:"https://i.pinimg.com/1200x/db/b0/bd/dbb0bdce223204aaa67e2913cd58dbcd.jpg",
        categoria:{
            nombre:"Blusas",
            id:"blusas"  //palbra clave  ser igual al index button en index_car.html
        },
        precio:84.900
    },

{
        id:"3",
        titulo:"Diseño envolvente que realza la figura. Moderna y versátil, perfecta para día o noche",
        imagen:"https://i.pinimg.com/1200x/ac/f3/0c/acf30caf10ef98cf86bf9975307b4875.jpg",
        categoria:{
            nombre:"Blusas",
            id:"blusas"  //palbra clave  ser igual al index button en index_car.html
        },
        precio:89.900
    },

    {
        id:"4",
        titulo:"Blusa de manga larga con textura suave y escote en V. Estilo cálido y femenino para cualquier ocasión",
        imagen:"https://i.pinimg.com/1200x/91/d1/6d/91d16dd6c14092f3f139e273c98cf4f4.jpg",
        categoria:{
            nombre:"Blusas",
            id:"blusas"  //palbra clave  ser igual al index button en index_car.html
        },
        precio:82.900
    },

       {
        id:"5",
        titulo:"Top ajustado con escote pronunciado. Ideal para outfits atrevidos y modernos.",
        imagen:"https://i.pinimg.com/736x/1c/46/f8/1c46f8fde2e63a87b177bf57e4e8aa27.jpg",
        categoria:{
            nombre:"Blusas",
            id:"blusas"  //palbra clave  ser igual al index button en index_car.html
        },
        precio:74.900
    },

      

     {
        id:"6",
        titulo:"Blusa corta con detalle cruzado al frente. Ligera y fresca, perfecta para días soleados.",
        imagen:"https://i.pinimg.com/736x/07/9f/e4/079fe4c984ea1fadbb98eaca434e46b6.jpg",
        categoria:{
            nombre:"Blusas",
            id:"blusas"  //palbra clave  ser igual al index button en index_car.html
        },
        precio:72.900
    },


    ///faldas

    {
        id:"7",
        titulo:"Falda de corte amplio con vuelo elegante. Ideal para combinar con suéteres o blusas ajustadas",
        imagen:"https://i.pinimg.com/1200x/ae/c5/b0/aec5b0d66e00cc6b424dbdb3ce4d89c2.jpg",
        categoria:{
            nombre:"faldas",
            id:"faldas"  //palbra clave  ser igual al index button en index_car.html
        },
        precio:104.900
    },

    {
        id:"8",
        titulo:"Falda larga con vuelo ligero y textura suave. Perfecta para días soleados y looks veraniegos",
        imagen:"https://i.pinimg.com/1200x/f8/4d/60/f84d6018e17ee1643cf5c1447fee0385.jpg",
        categoria:{
            nombre:"faldas",
            id:"faldas"  //palbra clave  ser igual al index button en index_car.html
        },
        precio:114.900
    },

    {
        id:"9",
        titulo:"Falda tipo skater de talle alto. Cómoda y moderna, ideal para outfits juveniles",
        imagen:"https://i.pinimg.com/1200x/dd/96/f2/dd96f2d126d7108c0ec563b176436d36.jpg",
        categoria:{
            nombre:"faldas",
            id:"faldas"  //palbra clave  ser igual al index button en index_car.html
        },
        precio:89.900
    },

    {
        id:"10",
        titulo:"Falda fluida con caída ligera y estilo clásico. Perfecta para un look femenino y sofisticado",
        imagen:"https://i.pinimg.com/1200x/51/e0/42/51e04263b67053a02201d25edbd7fd47.jpg",
        categoria:{
            nombre:"faldas",
            id:"faldas"  //palbra clave  ser igual al index button en index_car.html
        },
        precio:102.900
    },

     {
        id:"11",
        titulo:"Falda con pliegues suaves y cintura alta. Ligera y fresca, ideal para el día a día",
        imagen:"https://i.pinimg.com/1200x/bc/95/a3/bc95a33932b2dc26d42be60562f2e267.jpg",
        categoria:{
            nombre:"faldas",
            id:"faldas"  //palbra clave  ser igual al index button en index_car.html
        },
        precio:92.900
    },
     {
        id:"12",
        titulo:"Diseño moderno con corte en A. Perfecta para un look casual con botas o sneakers",
        imagen:"https://i.pinimg.com/1200x/57/70/c2/5770c21108c06a8fb65f19aa6ee545f9.jpg",
        categoria:{
            nombre:"faldas",
            id:"faldas"  //palbra clave  ser igual al index button en index_car.html
        },
        precio:94.900
    },
//ACCESORIOS
 {
        id:"13",
        titulo:"Vestido corto en tejido elástico con hombros descubiertos. Ideal para looks elegantes y frescos",
        imagen:"https://i.pinimg.com/736x/fe/23/b3/fe23b3b495921f1f3c92be8d7a0fecba.jpg",
        categoria:{
            nombre:"vestido",
            id:"vestidos"  //palbra clave  ser igual al index button en index_car.html
        },
        precio:109.900
    },

     {
        id:"14",
        titulo:"Diseño ajustado con paneles translúcidos. Perfecto para noches modernas con un toque atrevido",
        imagen:"https://i.pinimg.com/736x/b0/98/f3/b098f3e84b975149c330f0f3ca2bb8da.jpg",
        categoria:{
            nombre:"vestido",
            id:"vestidos"  //palbra clave  ser igual al index button en index_car.html
        },
        precio:119.900
    },

     {
        id:"15",
        titulo:"Vestido corto de malla con fondo sólido. Sensual y cómodo para ocasiones especiales",
        imagen:"https://i.pinimg.com/736x/62/a4/7a/62a47a339cafac29c0efe656bd306f5f.jpg",
        categoria:{
            nombre:"vestido",
            id:"vestidos"  //palbra clave  ser igual al index button en index_car.html
        },
        precio:114.900 
    },

     {
        id:"16",
        titulo:"Vestido ajustado con escote fino y abertura lateral. Minimalista y sofisticado para noches de encanto",
        imagen:"https://i.pinimg.com/736x/83/39/72/8339720aa1d07ab4694cc135d4d10469.jpg",
        categoria:{
            nombre:"Accesorios",
            id:"vestidos"  //palbra clave  ser igual al index button en index_car.html
        },
        precio:112.900
    },

         {
        id:"17",
        titulo:"Vestido tejido con hombros descubiertos. Resalta la silueta y ofrece un toque de elegancia atemporal",
        imagen:"https://i.pinimg.com/736x/02/0a/17/020a17d7b3f3a387ff0691a9e2d1b8aa.jpg",
        categoria:{
            nombre:"Vestidos",
            id:"vestidos"  //palbra clave  ser igual al index button en index_car.html
        },
        precio:118.900
    },

    
];

//código Js
const contenedorProductos = document.querySelector("#contenedor-productos");
const botonesCategorias = document.querySelectorAll(".boton-categoria");
const tituloPrincipal = document.querySelector("#titulo-principal");
let botonesAgregar = document.querySelectorAll(".producto-agregar");
const numerito = document.querySelector("#numerito");


function cargarProductos(productosElegidos) {


    contenedorProductos.innerHTML = "";


    productosElegidos.forEach(producto => {


        const div = document.createElement("div");
        div.classList.add("producto");
        div.innerHTML = `
            <img class="producto-imagen" src="${producto.imagen}" alt="${producto.titulo}">
            <div class="producto-detalles">
                <h3 class="producto-titulo">${producto.titulo}</h3>
                <p class="producto-precio">$${producto.precio}</p>
                <button class="producto-agregar" id="${producto.id}">Agregar</button>
            </div>
        `;


        contenedorProductos.append(div);
    })


    actualizarBotonesAgregar();
}


cargarProductos(productos);


botonesCategorias.forEach(boton => {
    boton.addEventListener("click", (e) => {


        botonesCategorias.forEach(boton => boton.classList.remove("active"));
        e.currentTarget.classList.add("active");


        if (e.currentTarget.id != "todos") {
            const productoCategoria = productos.find(producto => producto.categoria.id === e.currentTarget.id);
            tituloPrincipal.innerText = productoCategoria.categoria.nombre;
            const productosBoton = productos.filter(producto => producto.categoria.id === e.currentTarget.id);
            cargarProductos(productosBoton);
        } else {
            tituloPrincipal.innerText = "Todos los productos";
            cargarProductos(productos);
        }


    })
});


function actualizarBotonesAgregar() {
    botonesAgregar = document.querySelectorAll(".producto-agregar");


    botonesAgregar.forEach(boton => {
        boton.addEventListener("click", agregarAlCarrito);
    });
}


let productosEnCarrito;


let productosEnCarritoLS = localStorage.getItem("productos-en-carrito");


if (productosEnCarritoLS) {
    productosEnCarrito = JSON.parse(productosEnCarritoLS);
    actualizarNumerito();
} else {
    productosEnCarrito = [];
}


function agregarAlCarrito(e) {
    const idBoton = e.currentTarget.id;
    const productoAgregado = productos.find(producto => producto.id === idBoton);


    if(productosEnCarrito.some(producto => producto.id === idBoton)) {
        const index = productosEnCarrito.findIndex(producto => producto.id === idBoton);
        productosEnCarrito[index].cantidad++;
    } else {
        productoAgregado.cantidad = 1;
        productosEnCarrito.push(productoAgregado);
    }


    actualizarNumerito();


    localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito));
}


function actualizarNumerito() {
    let nuevoNumerito = productosEnCarrito.reduce((acc, producto) => acc + producto.cantidad, 0);
    numerito.innerText = nuevoNumerito;
}