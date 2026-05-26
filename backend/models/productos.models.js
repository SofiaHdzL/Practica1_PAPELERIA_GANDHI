import { Schema, model } from "mongoose";

const EsquemaProductos = new Schema({
    Producto: String,
    Stock: Number,
    Precio: Number
}); //Esqueleto o campos de una tabla

export const TablaProductos = new model("Tabla de productos", EsquemaProductos); //Creacion de tabla en BD
