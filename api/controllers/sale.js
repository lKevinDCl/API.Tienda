const Sale = require("../models/Sale");
const Product = require("../models/Product");

const self = module.exports;

// Create: permite registrar una venta
self.create = async (req, res) => {
    try {
        const { items, _store } = req.body; // 'items' es un array de { _product, quantity }

        // Obtenemos todos los IDs de los productos que vienen en la petición
        const productIds = items.map(i => i._product);

        // Traemos todos los productos de una sola vez
        const dbProducts = await Product.find({ _id: { $in: productIds } });

        // Mapeamos los artículos solicitados para enriquecerlos con precios de la base de datos
        const processedProducts = items.map(itemRequest => {
            // Buscamos el producto correspondiente en la lista que trajimos de la DB
            const matchingProduct = dbProducts.find(dbProduct => dbProduct._id.toString() === itemRequest._product);
            const unitPrice = matchingProduct?.amount || 0;
            //const unitCont = matchingProduct?.amount || 0;

            const itemSubtotal = unitPrice * itemRequest.quantity;

            // Retornamos el objeto con el subtotal ya incluido para guardarlo en la venta
            return {
                _product: itemRequest._product,
                quantity: itemRequest.quantity,
                total: itemSubtotal 
            };
        });

        const totalSale = processedProducts.reduce((acc, curr) => acc + curr.total, 0);
        const totalQty = processedProducts.reduce((acc, curr) => acc + curr.quantity, 0);

        //  Guardamos
        const newSale = new Sale({
            products: processedProducts,
            total: totalSale,
            quantity: totalQty,
            _store,
            createdAt: new Date().getTime()
        });

        res.status(201).send(await newSale.save());
    } catch (error) {
        res.status(400).send({ message: error.message });
    }
};

// Update: permite actualizar una venta
self.update = async (req, res) => {
    try {
        const _id = req.params.SALE_ID; 
        const body = req.body;

        await Sale.updateOne(
            { _id },
            { $set: { ...body, lastUpdate: new Date().getTime() } }
        );

        const responseDetail = await Sale.findOne({ _id });

        if (!responseDetail) {
            return res.status(404).send({ message: "Venta no encontrada" });
        }

        res.status(202).send(responseDetail); 
    } catch (error) {
        console.log(error);
        res.status(400).send({ message: error.message });
    }
}

// Retrieve: permite obtener una lista de ventas con nombres de productos
self.retrive = async (req, res) => {
    try {
        const response = await Sale.find()
            .populate("products._product") 
            .lean();
            
        res.status(200).send(response); 
    } catch (error) {
        console.log(error);
        res.status(400).send({ message: error.message });
    }
}

// Paginación ventas con información de productos
self.retrivePaginate = async (req, res) => {
    try {
        const page = parseInt(req.body.page) || 1;
        const itemsPerPage = parseInt(req.body.itemsPerPage) || 10;

        const response = await Sale.find()
            .populate("products._product") 
            .skip((page - 1) * itemsPerPage)
            .limit(itemsPerPage);

        res.status(200).send(response); 
    } catch (error) {
        console.log(error);
        res.status(400).send({ message: error.message });
    }
}

// Detail: permite obtener el detalle completo de una venta
self.detail = async (req, res) => {
    try {
        const _id = req.params.SALE_ID;
        
        const response = await Sale.findOne({ _id })
            .populate("products._product") 
            .populate("_store")           
            .lean();

        if (!response) {
            return res.status(404).send({ message: "Venta no encontrada" });
        }

        res.status(200).send(response); 
    } catch (error) {
        console.log(error);
        res.status(400).send({ message: error.message });
    }
}

// Delete: permite eliminar una venta
self.delete = async (req, res) => {
    try {
        const _id = req.params.SALE_ID;
        const response = await Sale.deleteOne({ _id });
        
        res.status(200).send(response); 
    } catch (error) {
        console.log(error);
        res.status(400).send({ message: error.message });
    }
}