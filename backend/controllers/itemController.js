const Item = require('../models/Item');

// GET /api/items
exports.getItems = async (_req, res, next) => {
  try {
    const items = await Item.find().sort({ updatedAt: -1 });
    res.json(items);
  } catch (e) { next(e); }
};

// GET /api/items/:id
exports.getItem = async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Not found' });
    res.json(item);
  } catch (e) { next(e); }
};

// POST /api/items
exports.createItem = async (req, res, next) => {
  try {
    const { name, sku, quantity = 0, location = 'Main', minQuantity = 0 } = req.body;
    const created = await Item.create({ name, sku, quantity, location, minQuantity });
    res.status(201).json(created);
  } catch (e) { next(e); }
};

// PUT /api/items/:id
exports.updateItem = async (req, res, next) => {
  try {
    const updated = await Item.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ message: 'Not found' });
    res.json(updated);
  } catch (e) { next(e); }
};

// DELETE /api/items/:id
exports.deleteItem = async (req, res, next) => {
  try {
    const deleted = await Item.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Not found' });
    res.json({ ok: true });
  } catch (e) { next(e); }
};

// PATCH /api/items/:id/adjust
exports.adjustQuantity = async (req, res, next) => {
  try {
    const { delta } = req.body; // e.g., +1 or -1
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Not found' });
    item.quantity = Math.max(0, (item.quantity || 0) + Number(delta || 0));
    await item.save();
    res.json(item);
  } catch (e) { next(e); }
};
