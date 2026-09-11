const stockStatus = (stock) => stock === 0 ? ['Out of stock', 'out'] : stock < 10 ? ['Low stock', 'low'] : ['Healthy', 'healthy'];

export default function ProductTable({ products, onStockEdit }) {
  if (!products.length) return <div className="empty-state"><span>◫</span><h3>Your inventory is empty</h3><p>Add a product or synchronize ERPNext to begin.</p></div>;
  return <div className="table-wrap"><table><thead><tr><th>Product</th><th>SKU</th><th>Unit price</th><th>Available</th><th>Health</th><th aria-label="Action" /></tr></thead><tbody>{products.map((product) => {
    const [label, tone] = stockStatus(product.stock);
    return <tr key={product._id}><td><div className="product-cell"><span className="product-icon">{product.name.charAt(0).toUpperCase()}</span><div><strong>{product.name}</strong><small>{product.description || 'No description provided'}</small></div></div></td><td><code>{product.sku}</code></td><td>₹{Number(product.price).toLocaleString('en-IN')}</td><td><strong>{product.stock}</strong> units</td><td><span className={`status-pill ${tone}`}><i />{label}</span></td><td><button className="table-action" onClick={() => onStockEdit(product)}>Adjust</button></td></tr>;
  })}</tbody></table></div>;
}
