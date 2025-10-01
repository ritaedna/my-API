const { default: mongoose } = require("mongoose");
const mongoode = require("mongoose");

const ProductSchema = new mongoose.Schema({
    name: String,
    price: Number
});

module.exports = mongoose.model("Product", ProductSchema);