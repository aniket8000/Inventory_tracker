const mongoose = require('mongoose');

const ItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    sku: { type: String, required: true, unique: true, trim: true },
    quantity: { type: Number, default: 0, min: 0 },
    location: { type: String, default: 'Main' },
    minQuantity: { type: Number, default: 0, min: 0 }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Item', ItemSchema);
