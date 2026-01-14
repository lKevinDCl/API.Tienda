const mongoose = require("mongoose");
const { ObjectId } = require("mongodb");

const productSchema = mongoose.Schema({
    name: { type: String, required: true },
    amount: { type: Number, required: false }, 
    _store: { type: mongoose.Schema.Types.ObjectId, ref: "Store", required: true },
    createdAt: { type: Number, required: true },
    lastUpdate: { type: Number },
});

const Product = mongoose.model("Product", productSchema); 

module.exports = Product;