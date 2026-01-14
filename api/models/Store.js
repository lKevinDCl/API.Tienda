const mongoose = require ("mongoose");

const storeSchema = mongoose.Schema({
    name: { type: String, required: true },
    createdAt: { type: Number, required: true },
    lastUpdate: { type: Number },
});

const Store = mongoose.model("Store", storeSchema);
module.exports = Store;