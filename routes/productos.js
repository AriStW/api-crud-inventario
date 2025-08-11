const express = require('express');
const router = express.Router();
const ModelProducto = require('../models/productomodel');
const { param } = require('express/lib/application');

//listar todos los productos
router.get('/productos', async (req, res) => {
    try {
        const productos = await ModelProducto.find();
        res.status(200).send(productos);
    } catch (error) {
        res.status(500).send({ Mensaje: 'Error al obtener productos', error });

    }
});

//listar productor por id
router.get('/productos/:id', async (req, res) => {
    try {
        const productos = await ModelProducto.findById(req.params.id);
        if (!productos) {
            return res.status(404).send({ Mensaje: 'Error producto inexistente', error });
        }
        res.status(200).send(productos);
    } catch (error) {
        res.status(500).send({ Mensaje: 'Error al obtener productos', error });

    }
});

//crear producto
router.post('/productos', async (req, res) => {
    const body = req.body;
    try {
        const newProducto = await ModelProducto.create(body);
        res.status(201).send(newProducto);
    } catch (error) {
        res.status(400).send(error);
    }
});

//actualizar
router.put('/productos/:id', async (req, res) => {
    const body = req.body;
    try {
        const productoActualizado = await ModelProducto.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!productoActualizado) {
            return res.status(404).send({ Mensaje: 'Error producto no actualizado', error });
        }
        res.status(200).send(productoActualizado);
    } catch (error) {
        res.status(400).send({ Mensaje: 'Error al actualizar productos', error });
    }
});

//eliminar producto por id
router.delete('/productos/:id', async (req, res) => {
    try {
        const productoEliminado = await ModelProducto.findById(req.params.id);
        if (!productoEliminado) {
            return res.status(404).send({ Mensaje: 'Error producto no encontrado', error });
        }
        res.status(200).send({ Mensaje: 'producto eliminado correctamente', error });
    } catch (error) {
        res.status(500).send({ Mensaje: 'Error al eliminar productos', error });

    }
});
module.exports = router;

/*------cambiar estado de productos a inventario --------
-Cuando ingresan mas productos aumenta cantidad a los ya existentes
-Cuando se dañan no afecta la cantidad 
sin embargo si es igual o menor a 3 diferencia entre cantidad de producto
y cantidad de producto dañado lanzar aviso
-Cuando es vendido se decrementa la cantidad*/

router.put('/productos/:id/nuevoIngreso', async (req, res) => {
    try {
        const producto = await ModelProducto.findById(req.params.id);
        if (!producto) {
            return res.status(404).send({ Mensaje: 'Producto no encontrado' });
        }

        const cantidadIngresada = req.body.cantidad;
        if (typeof cantidadIngresada !== 'number' || cantidadIngresada <= 0) {
            return res.status(400).send({ Mensaje: 'Cantidad inválida' });
        }

        producto.cantidad += cantidadIngresada;
        await producto.save();

        res.status(200).send({ Mensaje: 'Cantidad actualizada correctamente', producto });
    } catch (error) {
        res.status(400).send({ Mensaje: 'Error al ingresar productos', error });
    }
});