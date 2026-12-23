const { Schema, model } = require('mongoose');
module.exports = model('Product', new Schema({
  name: { type: String, required: true, unique: true, trim: true },
  category: { type: String, required: true, index: true },
  price: { type: Number, required: true, min: 0 },
  stock: { type: Number, default: 100, min: 0 },
}, { timestamps: true }));
