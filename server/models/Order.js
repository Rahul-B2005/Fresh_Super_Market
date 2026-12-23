const { Schema, model } = require('mongoose');
module.exports = model('Order', new Schema({
  billNo: { type: String, required: true, unique: true },
  user: { type: Schema.Types.ObjectId, ref: 'User' },
  items: [{ name: String, price: Number, qty: Number }],
  total: { type: Number, required: true },
  method: { type: String, enum: ['UPI', 'Card', 'Cash'], required: true },
  status: { type: String, default: 'paid' },
}, { timestamps: true }));
