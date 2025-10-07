import { conectar, desconectar } from './config/db.js';
import ProductoDAO from './dao/ProductoDAO.js';
import VentaDAO from './dao/VentaDAO.js';

async function main() {

    try {
        await conectar().then(() => console.log('Conección establecida con exito')).catch((err) => console.log(err));

        let respCreate = await ProductoDAO.agregarProducto({ nombre: 'Galletas', precio: 17.90, cantidad: 1000 });
        console.log('Producto isnertado', respCreate);

        await ProductoDAO.agregarProducto({ nombre: 'Sabritas', precio: 20.90, cantidad: 1000 });
        await ProductoDAO.agregarProducto({ nombre: 'Coca cola', precio: 15.90, cantidad: 1000 });
        await ProductoDAO.agregarProducto({ nombre: 'Paleta', precio: 1, cantidad: 1000 });

        let producto = await ProductoDAO.obtenerProductoPorId(respCreate._id);
        console.log('Producto encontrado:', producto);

        let productos = await ProductoDAO.obtenerProductos();
        console.log('Listado de productos:', productos);

        const venta = await VentaDAO.crearVenta({ total: 0, iva: 0, productosventa: [] });
        console.log('Venta creada:', venta);

        const ventaConProductos = await VentaDAO.agregaProductoAVenta(venta._id, [
            {idProducto: respCreate._id, nombre: respCreate.nombre, precioVenta: respCreate.precio, cantidad: 2}
        ]);

        console.log('Venta con productos:', ventaConProductos);


        await desconectar().then(() => console.log('Conección finalizada con exito')).catch((err) => console.log(err));


    } catch (error) {
        console.error(error);
    }
}

main();