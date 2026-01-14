const Store = require("../models/Store");

const self = module.exports;

//create
//permite crear una tienda
self.create = async (req, res) => {
    try {
        const store = new Store(req.body);

        store.createdAt = new Date().getTime();
        const response = await store.save();

        res.status(201).send(response); 

    } catch (error) {
        console.log(error);
        res.status(400, error.message);
    }
};

//Permite actualizar una tienda
self.update  = async (req, res) => {
    try {
        const _id = req.params.STORE_ID;
        const body = req.body;

        await Store.updateOne(
            { _id },
            { $set: body, lastUpdate: new Date().getTime() }
        );

        const responseDetail = await Store.findOne({ _id });

        res.status(202).send(responseDetail); 
    } catch (error) {
        console.log(error);
        res.status(400, error.message);
    }
}

//Permite obtener una lista de escuelauna tienda
self.retrive  = async (req, res) => {
    try {
        const response = await Store.find().lean();
        res.status(201).send(response); 
    } catch (error) {
        console.log(error);
        res.status(400, error.message);
    }
}

//Paginacion tiendas
self.retrivePaginate  = async (req, res) => {
    try {
        const page = req.body.page
        const itemsPerPage = req.body.itemsPerPage

        const response = await Store.find().skip((page -1)* itemsPerPage)
        .limit(itemsPerPage);

        res.status(201).send(response); 
    } catch (error) {
        console.log(error);
        res.status(400, error.message);
    }
}

//Permite obtener el detalle de una tienda
self.detail  = async (req, res) => {
    try {
        const _id = req.params.STORE_ID;
        const response = await Store.findOne({ _id }).lean();

        res.status(200).send(response); 
    } catch (error) {
        console.log(error);
        res.status(400, error.message);
    }
}

//Permite eliminar una tienda
self.delete  = async (req, res) => {
    try {
        const _id = req.params.STORE_ID;
        const response = await Store.deleteOne({ _id }).lean()
        res.status(200).send(response); 
    } catch (error) {
        console.log(error);
        res.status(400, error.message);
    }
}
