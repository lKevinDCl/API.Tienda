const mongoose = require("mongoose");

const itemSchema = mongoose.Schema({
    _product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    quantity: { type: Number, required: true },
    total: { type: Number, required: true } 
}, { _id: false });

const saleSchema = mongoose.Schema({
    total: { type: Number, required: true },
    quantity: { type: Number, required: true }, 
    products: [itemSchema], 
    _store: { type: mongoose.Schema.Types.ObjectId, ref: "Store", required: true },
    createdAt: { type: Number, required: true },
    lastUpdate: { type: Number },
});

const Sale = mongoose.model("Sale", saleSchema); 
module.exports = Sale;