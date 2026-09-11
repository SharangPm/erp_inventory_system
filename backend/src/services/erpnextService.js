const Product = require('../models/Product');
const { getERPNextClient } = require('../config/erpnext');

const getERPNextItems = async () => {
  const client = getERPNextClient();
  const response = await client.get('/api/resource/Item', { params: { fields: JSON.stringify(['item_code', 'item_name', 'description', 'standard_rate']), limit_page_length: 1000 } });
  return response.data.data || [];
};
const getERPNextStock = async () => {
  const client = getERPNextClient();
  const response = await client.get('/api/resource/Bin', { params: { fields: JSON.stringify(['item_code', 'actual_qty']), limit_page_length: 1000 } });
  return (response.data.data || []).reduce((stock, bin) => ({ ...stock, [bin.item_code]: (stock[bin.item_code] || 0) + Number(bin.actual_qty || 0) }), {});
};
const syncERPNextProducts = async () => {
  const [items, stock] = await Promise.all([getERPNextItems(), getERPNextStock()]);
  let created = 0; let updated = 0;
  for (const item of items) {
    const data = { name: item.item_name || item.item_code, sku: item.item_code, description: item.description || '', stock: Math.max(0, stock[item.item_code] || 0), price: Math.max(0, Number(item.standard_rate || 0)), erpnextItemCode: item.item_code, lastSyncedAt: new Date() };
    const existing = await Product.findOne({ erpnextItemCode: item.item_code });
    if (existing) { await Product.findByIdAndUpdate(existing._id, data, { runValidators: true }); updated += 1; } else { await Product.findOneAndUpdate({ sku: item.item_code }, data, { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }); created += 1; }
  }
  return { fetched: items.length, created, updated, syncedAt: new Date() };
};
module.exports = { getERPNextItems, getERPNextStock, syncERPNextProducts };
