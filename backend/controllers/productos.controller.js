import {TablaProductos} from "../models/productos.models.js";

TablaProductos.create({
    Producto: "Cuaderno",
    Stock: 50,
    Precio: 30,
});

TablaProductos.create({
    Producto: "Carpeta",
    Stock: 20,
    Precio: 25,
});

TablaProductos.create({
    Producto: "Lapiz",
    Stock: 100,
    Precio: 10,
});

export const test =  ()=> console.log("Si se esta llamando al controlador correcto")
