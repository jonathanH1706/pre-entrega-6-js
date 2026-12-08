// Simulador de stock para materiales pre-entrega-6

class Material {
    constructor(id, nombre, precio, stock) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }
}

const materialesEnStock = [
    new Material(1, "Cemento", 8500, 25),
    new Material(2, "Cal", 4200, 18),
    new Material(3, "Arena", 3500, 0),
    new Material(4, "Ladrillos", 220, 150),
    new Material(5, "Hierro", 12000, 12)
];

function mostrarMensaje(texto) {
    alert(texto);
    console.log(texto);
}

function listarMateriales(lista) {
    let reporte = "--- MATERIALES EN STOCK ---\n";
    for (const material of lista) {
        reporte +=
            "ID: " + material.id +
            " | Producto: " + material.nombre +
            " | Precio: $" + material.precio +
            " | Stock: " + material.stock + "\n";
    }
    reporte += "\nTotal de materiales: " + lista.length;
    mostrarMensaje(reporte);
}

function buscarMaterialPorId(lista) {
    const entrada = prompt("Ingrese el ID del material a buscar:");
    if (entrada !== null && entrada !== "") {
        const idBuscado = parseInt(entrada);
        const buscado = lista.find((material) => material.id === idBuscado);
        if (buscado) {
            console.log(buscado);
            mostrarMensaje(
                "Material encontrado: " + buscado.nombre +
                " | Precio: $" + buscado.precio +
                " | Stock: " + buscado.stock
            );
        } else {
            mostrarMensaje("No se encontro un material con el ID " + entrada + ".");
        }
    } else {
        mostrarMensaje("Dato no valido para la busqueda.");
    }
}

function filtrarConStock(lista) {
    const disponibles = lista.filter((material) => material.stock > 0);
    console.log(disponibles);

    if (disponibles.length === 0) {
        mostrarMensaje("No hay materiales con stock disponible.");
        return;
    }

    let reporte = "--- MATERIALES CON STOCK ---\n";
    for (const item of disponibles) {
        reporte += "ID: " + item.id + " | Producto: " + item.nombre + " | Stock: " + item.stock + "\n";
    }
    mostrarMensaje(reporte);
}

function calcularTotalStock(lista) {
    const total = lista.reduce((acc, material) => acc + material.precio * material.stock, 0);
    mostrarMensaje("Total en stock: $" + total);
}

function iniciarSimulador(nombreDeposito) {
    mostrarMensaje("Bienvenido al sistema de stock de: " + nombreDeposito);

    let opcion = "";

    while (opcion !== "5") {
        opcion = prompt(
            "=== " + nombreDeposito.toUpperCase() + " ===\n" +
            "1. Listar materiales\n" +
            "2. Buscar material por ID\n" +
            "3. Filtrar materiales con stock\n" +
            "4. Calcular total en stock\n" +
            "5. Salir\n\n" +
            "Ingrese una opcion (1 al 5):"
        );

        switch (opcion) {
            case "1":
                listarMateriales(materialesEnStock);
                break;
            case "2":
                buscarMaterialPorId(materialesEnStock);
                break;
            case "3":
                filtrarConStock(materialesEnStock);
                break;
            case "4":
                calcularTotalStock(materialesEnStock);
                break;
            case "5":
                mostrarMensaje("Gracias por usar el sistema de " + nombreDeposito + ".");
                break;
            default:
                mostrarMensaje("Opcion invalida. Por favor ingrese un numero del 1 al 5.");
                break;
        }
    }
}

iniciarSimulador("DEPOSITO CENTRAL");