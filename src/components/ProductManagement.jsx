import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ProductManagement = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingProduct, setEditingProduct] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        category: '',
        vendor: '',
        stock: '',
        description: '',
        imageUrl: '',
        sku: '',
        flashSale: false,
        flashSalePrice: '',
        flashSaleEnd: ''
    });

    const fetchProducts = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/products');
            setProducts(res.data);
            setLoading(false);
        } catch (err) {
            console.error('Error fetching products', err);
        }
    };

    const getConfig = () => {
        const token = localStorage.getItem('token');
        return { headers: { Authorization: `Bearer ${token}` } };
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const payload = {
            ...formData,
            price: parseFloat(formData.price),
            stock: parseInt(formData.stock),
            flashSalePrice: formData.flashSalePrice ? parseFloat(formData.flashSalePrice) : undefined,
            flashSale: formData.flashSale === 'true' || formData.flashSale === true
        };
        try {
            if (editingProduct) {
                if (!editingProduct._id) {
                    alert('Error: Product ID is missing. Please refresh the page.');
                    return;
                }
                await axios.put(`http://localhost:5000/api/products/${editingProduct._id}`, payload, getConfig());
                alert('Product updated');
            } else {
                await axios.post('http://localhost:5000/api/products', payload, getConfig());
                alert('Product created');
            }
            setFormData({ name: '', price: '', category: '', vendor: '', stock: '', description: '', imageUrl: '', sku: '' });
            setEditingProduct(null);
            fetchProducts();
        } catch (err) {
            console.error('Save Error:', err);
            const msg = err.response?.data?.message || err.message || 'Error saving product';
            const idInfo = editingProduct ? ` (Product ID: ${editingProduct._id})` : '';
            alert(`Error: ${msg}${idInfo}\n\nTip: Please refresh the page (F5) to ensure you have the latest product data.`);
        }
    };

    const handleEdit = (product) => {
        setEditingProduct(product);
        setFormData({
            name: product.name,
            price: product.price,
            category: product.category,
            vendor: product.vendor,
            stock: product.stock,
            description: product.description,
            imageUrl: product.imageUrl,
            sku: product.sku || '',
            flashSale: product.flashSale || false,
            flashSalePrice: product.flashSalePrice || '',
            flashSaleEnd: product.flashSaleEnd ? new Date(product.flashSaleEnd).toISOString().slice(0, 16) : ''
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                await axios.delete(`http://localhost:5000/api/products/${id}`, getConfig());
                alert('Product deleted');
                fetchProducts();
            } catch (err) {
                alert('Error deleting product');
            }
        }
    };

    if (loading) return <p>Loading products...</p>;

    return (
        <div className="product-management">
            <div style={{ marginBottom: '40px', background: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid #ddd' }}>
                <h3>{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
                <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                    <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required style={inputStyle} />
                    <input type="number" name="price" placeholder="Price" value={formData.price} onChange={handleChange} required style={inputStyle} />
                    <input type="text" name="category" placeholder="Category" value={formData.category} onChange={handleChange} required style={inputStyle} />
                    <input type="text" name="vendor" placeholder="Vendor" value={formData.vendor} onChange={handleChange} style={inputStyle} />
                    <input type="text" name="sku" placeholder="SKU (Unique)" value={formData.sku} onChange={handleChange} style={inputStyle} />
                    <input type="number" name="stock" placeholder="Stock" value={formData.stock} onChange={handleChange} required style={inputStyle} />
                    <input type="text" name="imageUrl" placeholder="Image URL" value={formData.imageUrl} onChange={handleChange} style={inputStyle} />
                    <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange} style={{ ...inputStyle, gridColumn: 'span 2' }}></textarea>
                    
                    <div style={{ gridColumn: 'span 2', padding: '15px', background: '#fff5f8', borderRadius: '8px', border: '1px dashed #d50055' }}>
                        <h4 style={{ color: '#d50055', marginBottom: '10px' }}>Flash Sale Engine</h4>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px' }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
                                <input type="checkbox" name="flashSale" checked={formData.flashSale} onChange={(e) => setFormData({...formData, flashSale: e.target.checked})} />
                                Enable Flash Sale
                            </label>
                            <input type="number" name="flashSalePrice" placeholder="Flash Sale Price" value={formData.flashSalePrice} onChange={handleChange} style={inputStyle} />
                            <input type="datetime-local" name="flashSaleEnd" value={formData.flashSaleEnd} onChange={handleChange} style={inputStyle} />
                        </div>
                    </div>

                    <div style={{ gridColumn: 'span 2', display: 'flex', gap: '10px' }}>
                        <button type="submit" style={btnStylePrimary}>{editingProduct ? 'Update Product' : 'Create Product'}</button>
                        {editingProduct && <button type="button" onClick={() => { setEditingProduct(null); setFormData({ name: '', price: '', category: '', vendor: '', stock: '', description: '', imageUrl: '' }); }} style={btnStyleSecondary}>Cancel</button>}
                    </div>
                </form>
            </div>

            <h3>Existing Products ({products.length})</h3>
            <div style={{ maxHeight: '500px', overflowY: 'auto', border: '1px solid #eee', borderRadius: '8px' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ background: '#f5f5f5' }}>
                            <th style={thStyle}>Name</th>
                            <th style={thStyle}>Category</th>
                            <th style={thStyle}>Price</th>
                            <th style={thStyle}>Stock</th>
                            <th style={thStyle}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(p => (
                            <tr key={p._id} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={tdStyle}>{p.name}</td>
                                <td style={tdStyle}>{p.category}</td>
                                <td style={tdStyle}>৳{p.price}</td>
                                <td style={tdStyle}>{p.stock}</td>
                                <td style={tdStyle}>
                                    <button onClick={() => handleEdit(p)} style={{ ...actionBtnStyle, color: '#4285F4' }}>Edit</button>
                                    <button onClick={() => handleDelete(p._id)} style={{ ...actionBtnStyle, color: '#d50055' }}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const inputStyle = { padding: '10px', borderRadius: '4px', border: '1px solid #ddd', fontSize: '0.9rem' };
const thStyle = { padding: '12px', fontSize: '0.8rem', textTransform: 'uppercase', color: '#666' };
const tdStyle = { padding: '12px', fontSize: '0.9rem' };
const btnStylePrimary = { background: '#000', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer' };
const btnStyleSecondary = { background: '#eee', color: '#333', border: 'none', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer' };
const actionBtnStyle = { background: 'none', border: 'none', cursor: 'pointer', fontWeight: 'bold', marginRight: '10px' };

export default ProductManagement;
