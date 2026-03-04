const productos = [
    { id: 1, nombre: "Laptop", precio: 800 },
    { id: 2, nombre: "Mouse", precio: 20 },
    { id: 3, nombre: "Teclado", precio: 50 },
    { id: 4, nombre: "Monitor", precio: 200 },
    { id: 5, nombre: "Impresora", precio: 150 }
];

const contenedor = document.getElementById("contenedor");
const buscador = document.getElementById("buscador");
const total = document.getElementById("total");
const filtrados = document.getElementById("filtrados");

console.log("Productos cargados:", productos);

function renderizar(lista) {
    contenedor.innerHTML = "";
    lista.forEach(producto => {
        contenedor.innerHTML += `
            <div class="card">
                <h3>${producto.nombre}</h3>
                <p>Precio: $${producto.precio}</p>
                <button>Comprar</button>
            </div>
        `;
    });

    filtrados.textContent = lista.length;
}

total.textContent = productos.length;
renderizar(productos);

buscador.addEventListener("input", () => {
    const texto = buscador.value.toLowerCase();
    const resultado = productos.filter(p =>
        p.nombre.toLowerCase().includes(texto)
    );
    renderizar(resultado);
});