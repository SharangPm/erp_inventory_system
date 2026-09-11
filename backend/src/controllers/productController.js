const Product = require('../models/Product');
const { syncERPNextProducts } = require('../services/erpnextService');

const getProducts = async (req, res) => {
  try { res.json(await Product.find().sort({ createdAt: -1 })); } catch (error) { res.status(500).json({ message: error.message }); }
};
const getProduct = async (req, res) => {
  try { const product = await Product.findById(req.params.id); return product ? res.json(product) : res.status(404).json({ message: 'Product not found.' }); } catch (error) { res.status(404).json({ message: 'Product not found.' }); }
};
const createProduct = async (req, res) => {
  try { const product = await Product.create(req.body); res.status(201).json(product); } catch (error) { res.status(400).json({ message: error.code === 11000 ? 'SKU already exists.' : error.message }); }
};
const updateProduct = async (req, res) => {
  try { const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }); return product ? res.json(product) : res.status(404).json({ message: 'Product not found.' }); } catch (error) { res.status(400).json({ message: error.message }); }
};
const updateStock = async (req, res) => {
  const stock = Number(req.body.stock);
  if (!Number.isFinite(stock) || stock < 0) return res.status(400).json({ message: 'Stock must be a non-negative number.' });
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, { stock }, { new: true, runValidators: true });
    if (!product) return res.status(404).json({ message: 'Product not found.' });
    req.app.get('io').emit('stockUpdated', { productId: product._id, stock: product.stock, product });
    return res.json(product);
  } catch (error) { return res.status(400).json({ message: error.message }); }
};
const syncProducts = async (req, res) => {
  try { const summary = await syncERPNextProducts(); req.app.get('io').emit('inventoryUpdated', summary); req.app.get('io').emit('erpSyncCompleted', summary); res.json(summary); } catch (error) { res.status(error.statusCode || 502).json({ message: error.message || 'ERPNext synchronization failed.' }); }
};
module.exports = { getProducts, getProduct, createProduct, updateProduct, updateStock, syncProducts };
