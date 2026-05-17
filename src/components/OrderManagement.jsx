import React, { useState, useEffect } from 'react';
import axios from 'axios';

const OrderManagement = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const getConfig = () => {
        const token = localStorage.getItem('token');
        return { headers: { Authorization: `Bearer ${token}` } };
    };

    const fetchOrders = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/orders', getConfig());
            setOrders(res.data);
            setLoading(false);
        } catch (err) {
            console.error('Error fetching orders', err);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const handleStatusChange = async (orderId, newStatus) => {
        try {
            await axios.put(`http://localhost:5000/api/orders/${orderId}/status`, { status: newStatus }, getConfig());
            alert('Order status updated');
            fetchOrders();
        } catch (err) {
            alert('Error updating status');
        }
    };

    if (loading) return <p>Loading orders...</p>;

    return (
        <div className="order-management">
            <h3>Customer Orders ({orders.length})</h3>
            <div style={{ border: '1px solid #eee', borderRadius: '8px' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ background: '#f5f5f5' }}>
                            <th style={thStyle}>Order ID</th>
                            <th style={thStyle}>Customer</th>
                            <th style={thStyle}>Date</th>
                            <th style={thStyle}>Total</th>
                            <th style={thStyle}>Status</th>
                            <th style={thStyle}>Update Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map(order => (
                            <tr key={order._id} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={tdStyle}>#{order.orderId || order._id.substring(0, 8)}</td>
                                <td style={tdStyle}>
                                    <div>{order.billingDetails?.firstName} {order.billingDetails?.lastName}</div>
                                    <div style={{ fontSize: '0.7rem', color: '#666' }}>{order.billingDetails?.email}</div>
                                </td>
                                <td style={tdStyle}>{new Date(order.createdAt).toLocaleDateString()}</td>
                                <td style={tdStyle}>৳{order.totalAmount}</td>
                                <td style={tdStyle}>
                                    <span style={{ 
                                        padding: '4px 8px', 
                                        borderRadius: '12px', 
                                        fontSize: '0.7rem', 
                                        fontWeight: 'bold',
                                        background: getStatusColor(order.status).bg,
                                        color: getStatusColor(order.status).text
                                    }}>
                                        {order.status}
                                    </span>
                                </td>
                                <td style={tdStyle}>
                                    <select 
                                        value={order.status} 
                                        onChange={(e) => handleStatusChange(order._id, e.target.value)}
                                        style={{ padding: '5px', borderRadius: '4px', border: '1px solid #ddd' }}
                                    >
                                        <option value="Pending">Pending</option>
                                        <option value="Processing">Processing</option>
                                        <option value="Shipped">Shipped</option>
                                        <option value="Delivered">Delivered</option>
                                        <option value="Cancelled">Cancelled</option>
                                    </select>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const getStatusColor = (status) => {
    switch (status) {
        case 'Pending': return { bg: '#FFF3CD', text: '#856404' };
        case 'Processing': return { bg: '#CCE5FF', text: '#004085' };
        case 'Shipped': return { bg: '#D4EDDA', text: '#155724' };
        case 'Delivered': return { bg: '#D1E7DD', text: '#0F5132' };
        case 'Cancelled': return { bg: '#F8D7DA', text: '#721C24' };
        default: return { bg: '#eee', text: '#333' };
    }
};

const thStyle = { padding: '12px', fontSize: '0.8rem', textTransform: 'uppercase', color: '#666' };
const tdStyle = { padding: '12px', fontSize: '0.9rem' };

export default OrderManagement;
