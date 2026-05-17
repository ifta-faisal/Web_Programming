import React, { useState, useEffect } from 'react';
import axios from 'axios';

const BannerConfig = () => {
    const [enabled, setEnabled] = useState(true);
    const [manualEndDate, setManualEndDate] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [loading, setLoading] = useState(true);

    const fetchConfig = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/settings');
            if (res.data.globalFlashSaleEnabled !== undefined) {
                setEnabled(res.data.globalFlashSaleEnabled);
            } else if (res.data.bannerTimerEnabled !== undefined) {
                setEnabled(res.data.bannerTimerEnabled); // fallback
            }
            if (res.data.bannerTimerEndDate) {
                // Ensure format works for datetime-local
                const dateObj = new Date(res.data.bannerTimerEndDate);
                // Adjust to local time format YYYY-MM-DDTHH:mm
                const tzoffset = (new Date()).getTimezoneOffset() * 60000;
                const localISOTime = (new Date(dateObj - tzoffset)).toISOString().slice(0, 16);
                setManualEndDate(localISOTime);
            }
            setLoading(false);
        } catch (error) {
            console.error('Error fetching banner config', error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchConfig();
    }, []);

    const handleSave = async () => {
        try {
            await axios.post('http://localhost:5000/api/settings/globalFlashSaleEnabled', { value: enabled });
            
            // Only save date if it's set
            if (manualEndDate) {
                const dateToSave = new Date(manualEndDate).toISOString();
                await axios.post('http://localhost:5000/api/settings/bannerTimerEndDate', { value: dateToSave });
            } else {
                await axios.post('http://localhost:5000/api/settings/bannerTimerEndDate', { value: null });
            }
            
            const statusText = enabled ? "enabled" : "disabled";
            setSuccessMessage(`Successfully ${statusText} flash sale!`);
            setTimeout(() => setSuccessMessage(''), 3000);
        } catch (error) {
            console.error('Error saving config', error);
            setSuccessMessage('Failed to save configuration');
            setTimeout(() => setSuccessMessage(''), 3000);
        }
    };

    if (loading) return <p>Loading config...</p>;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1rem', fontWeight: 'bold' }}>
                <input 
                    type="checkbox" 
                    checked={enabled} 
                    onChange={e => setEnabled(e.target.checked)} 
                    style={{ width: '18px', height: '18px' }}
                />
                Enable Active Flash Sale Event (Shows/Hides Entire Section)
            </label>
            
            <div style={{ opacity: enabled ? 1 : 0.5, pointerEvents: enabled ? 'auto' : 'none' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.9rem', color: '#666' }}>
                    Manual End Date (Overrides auto-detection)
                </label>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <input 
                        type="datetime-local" 
                        value={manualEndDate} 
                        onChange={e => setManualEndDate(e.target.value)}
                        style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ddd', flex: 1 }}
                    />
                    {manualEndDate && (
                        <button 
                            onClick={() => setManualEndDate('')}
                            style={{ padding: '8px 12px', background: '#eee', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                        >
                            Clear
                        </button>
                    )}
                </div>
                <p style={{ fontSize: '0.8rem', color: '#999', marginTop: '5px', lineHeight: '1.4' }}>
                    If you leave this blank, the timer will automatically use the earliest end date of your active flash sale products.
                </p>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginTop: '10px' }}>
                <button 
                    onClick={handleSave}
                    style={{ background: '#d50055', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                >
                    Save Settings
                </button>
                {successMessage && (
                    <span style={{ color: successMessage.includes('Failed') ? 'red' : 'green', fontWeight: 'bold' }}>
                        {successMessage}
                    </span>
                )}
            </div>
        </div>
    );
};

export default BannerConfig;
