import React, { useState } from 'react';
import CsvUpload from './CsvUpload';
import OtpAuth from './OtpAuth';
import InvoiceDemo from './InvoiceDemo';
import ProductManagement from './ProductManagement';
import OrderManagement from './OrderManagement';
import BannerConfig from './BannerConfig';

const AdminPanel = () => {
    const [activeTab, setActiveTab] = useState('products');

    return (
        <div className="admin-panel-container" style={{ 
            maxWidth: '1200px', 
            margin: '40px auto', 
            padding: '40px',
            background: 'var(--card-bg)',
            borderRadius: '15px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
            minHeight: '80vh'
        }}>
            <div style={{ borderBottom: '2px solid #eee', marginBottom: '30px', paddingBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: '900', color: '#000' }}>Dashboard</h1>
                    <p style={{ color: '#666' }}>Welcome back, Administrator.</p>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button onClick={() => setActiveTab('products')} style={activeTab === 'products' ? activeBtnStyle : btnStyle}>Products</button>
                    <button onClick={() => setActiveTab('orders')} style={activeTab === 'orders' ? activeBtnStyle : btnStyle}>Orders</button>
                    <button onClick={() => setActiveTab('tools')} style={activeTab === 'tools' ? activeBtnStyle : btnStyle}>Tools</button>
                </div>
            </div>
            
            {activeTab === 'products' && <ProductManagement />}
            {activeTab === 'orders' && <OrderManagement />}
            
            {activeTab === 'tools' && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
                    <div style={{ background: '#f9f9f9', padding: '25px', borderRadius: '12px', border: '1px solid #eee' }}>
                        <h3 style={{ marginBottom: '15px', color: '#d50055' }}>Bulk Upload (CSV)</h3>
                        <CsvUpload />
                    </div>
                    
                    <div style={{ background: '#f9f9f9', padding: '25px', borderRadius: '12px', border: '1px solid #eee' }}>
                        <h3 style={{ marginBottom: '15px', color: '#d50055' }}>Security Tools</h3>
                        <OtpAuth />
                    </div>
                    
                    <div style={{ background: '#f9f9f9', padding: '25px', borderRadius: '12px', border: '1px solid #eee' }}>
                        <h3 style={{ marginBottom: '15px', color: '#d50055' }}>Banner Config</h3>
                        <BannerConfig />
                    </div>

                    <div style={{ background: '#f9f9f9', padding: '25px', borderRadius: '12px', border: '1px solid #eee' }}>
                        <h3 style={{ marginBottom: '15px', color: '#d50055' }}>Invoice Preview</h3>
                        <InvoiceDemo />
                    </div>
                </div>
            )}
        </div>
    );
};

const btnStyle = { padding: '10px 20px', borderRadius: '4px', border: '1px solid #ddd', background: '#fff', cursor: 'pointer', fontWeight: 'bold' };
const activeBtnStyle = { padding: '10px 20px', borderRadius: '4px', border: 'none', background: '#d50055', color: '#fff', cursor: 'pointer', fontWeight: 'bold' };

export default AdminPanel;
