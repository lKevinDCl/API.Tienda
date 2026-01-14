const Product = require("../models/Product");

const self = module.exports;

// Create: permite crear un producto
self.create = async (req, res) => {
    try {
        const product = new Product(req.body);

        product.createdAt = new Date().getTime();
        const response = await product.save();

        res.status(201).send(response); 
    } catch (error) {
        console.log(error);
        res.status(400).send({ message: error.message });
    }
};

// Update: permite actualizar un producto
self.update = async (req, res) => {
    try {
        const _id = req.params.PRODUCT_ID; 
        const body = req.body;

        await Product.updateOne(
            { _id },
            { $set: { ...body, lastUpdate: new Date().getTime() } }
        );

        const responseDetail = await Product.findOne({ _id });

        if (!responseDetail) {
            return res.status(404).send({ message: "Producto no encontrado" });
        }

        res.status(202).send(responseDetail); 
    } catch (error) {
        console.log(error);
        res.status(400).send({ message: error.message });
    }
}

// Retrieve: permite obtener una lista de productos con su tienda
self.retrive = async (req, res) => {
    try {
        const response = await Product.find()
            .populate("_store") 
            .lean();
            
        res.status(200).send(response); 
    } catch (error) {
        console.log(error);
        res.status(400).send({ message: error.message });
    }
}

// Paginación productos con información de tienda
self.retrivePaginate = async (req, res) => {
    try {
        const page = parseInt(req.body.page) || 1;
        const itemsPerPage = parseInt(req.body.itemsPerPage) || 10;

        const response = await Product.find()
            .populate("_store")
            .skip((page - 1) * itemsPerPage)
            .limit(itemsPerPage);

        res.status(200).send(response); 
    } catch (error) {
        console.log(error);
        res.status(400).send({ message: error.message });
    }
}

// Detail: permite obtener el detalle de un producto y su tienda
self.detail = async (req, res) => {
    try {
        const _id = req.params.PRODUCT_ID;
        const response = await Product.findOne({ _id })
            .populate("_store")
            .lean();

        if (!response) {
            return res.status(404).send({ message: "Producto no encontrado" });
        }

        res.status(200).send(response); 
    } catch (error) {
        console.log(error);
        res.status(400).send({ message: error.message });
    }
}

// Delete: permite eliminar un producto
self.delete = async (req, res) => {
    try {
        const _id = req.params.PRODUCT_ID;
        const response = await Product.deleteOne({ _id });
        
        res.status(200).send(response); 
    } catch (error) {
        console.log(error);
        res.status(400).send({ message: error.message });
    }
}