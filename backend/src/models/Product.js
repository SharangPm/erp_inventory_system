const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  sku: { type: String, required: true, unique: true, trim: true },
  description: { type: String, default: '' },
  stock: { type: Number, required: true, default: 0, min: 0 },
  price: { type: Number, required: true, min: 0 },
  erpnextItemCode: { type: String, default: '' },
  lastSyncedAt: { type: Date, default: null },
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
