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