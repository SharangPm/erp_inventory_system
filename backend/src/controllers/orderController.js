const mongoose = require('mongoose');
const Order = require('../models/Order');
const Product = require('../models/Product');

const getOrders = async (req, res) => {
  try { res.json(await Order.find().populate('createdBy', 'name email role').populate('items.product', 'name sku').sort({ createdAt: -1 })); } catch (error) { res.status(500).json({ message: error.message }); }
};
const getOrder = async (req, res) => {
  try { const order = await Order.findById(req.params.id).populate('createdBy', 'name email role').populate('items.product', 'name sku'); return order ? res.json(order) : res.status(404).json({ message: 'Order not found.' }); } catch (error) { res.status(404).json({ message: 'Order not found.' }); }
};
const createOrder = async (req, res) => {
  const { customerName, items } = req.body;
  if (!customerName || !Array.isArray(items) || !items.length) return res.status(400).json({ message: 'Customer name and at least one item are required.' });
  const quantities = new Map();
  for (const item of items) {
    if (!mongoose.isValidObjectId(item.product) || !Number.isInteger(item.quantity) || item.quantity < 1) return res.status(400).json({ message: 'Each item needs a valid product and positive whole quantity.' });
    quantities.set(String(item.product), (quantities.get(String(item.product)) || 0) + item.quantity);
  }
  try {
    const products = await Product.find({ _id: { $in: [...quantities.keys()] } });
    if (products.length !== quantities.size) return res.status(400).json({ message: 'One or more products do not exist.' });
    const productById = new Map(products.map((product) => [String(product._id), product]));
    for (const [id, quantity] of quantities) if (productById.get(id).stock < quantity) return res.status(400).json({ message: `Insufficient stock for ${productById.get(id).name}.` });
    const decremented = [];
    try {
      for (const [id, quantity] of quantities) {
        const updated = await Product.findOneAndUpdate({ _id: id, stock: { $gte: quantity } }, { $inc: { stock: -quantity } }, { new: true });
        if (!updated) throw new Error(`Insufficient stock for ${productById.get(id).name}.`);
        decremented.push({ id, quantity });
      }
      const orderItems = items.map((item) => { const product = productById.get(String(item.product)); return { product: product._id, name: product.name, quantity: item.quantity, price: product.price }; });
      const totalAmount = orderItems.reduce((total, item) => total + item.price * item.quantity, 0);
      const order = await Order.create({ customerName, items: orderItems, totalAmount, createdBy: req.user._id });
      const populated = await order.populate('createdBy', 'name email role');
      for (const { id } of decremented) { const product = await Product.findById(id); req.app.get('io').emit('stockUpdated', { productId: product._id, stock: product.stock, product }); }
      req.app.get('io').emit('newOrder', populated);
      return res.status(201).json(populated);
    } catch (error) {
      await Promise.all(decremented.map(({ id, quantity }) => Product.findByIdAndUpdate(id, { $inc: { stock: quantity } })));
      throw error;
    }
  } catch (error) { return res.status(400).json({ message: error.message || 'Unable to create order.' }); }
};
const updateOrderStatus = async (req, res) => {
  const allowed = ['Pending', 'Confirmed', 'Completed', 'Cancelled'];
  if (!allowed.includes(req.body.status)) return res.status(400).json({ message: 'Invalid order status.' });
  try { const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true }).populate('createdBy', 'name email role'); return order ? res.json(order) : res.status(404).json({ message: 'Order not found.' }); } catch (error) { return res.status(400).json({ message: error.message }); }
};
module.exports = { getOrders, getOrder, createOrder, updateOrderStatus };
