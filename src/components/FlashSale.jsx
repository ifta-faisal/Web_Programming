import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './FlashSale.css';

const FlashSale = ({ products, onProductClick, convertPrice }) => {
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 2,
        minutes: 45,
        seconds: 12
    });

    const [bannerConfig, setBannerConfig] = useState({ enabled: true, endDate: null });

    useEffect(() => {
        const fetchConfig = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/settings');
                let isEnabled = true;
                if (res.data.globalFlashSaleEnabled !== undefined) {
                    isEnabled = res.data.globalFlashSaleEnabled;
                } else if (res.data.bannerTimerEnabled !== undefined) {
                    isEnabled = res.data.bannerTimerEnabled;
                }
                setBannerConfig({
                    enabled: isEnabled,
                    endDate: res.data.bannerTimerEndDate || null
                });
            } catch (err) {
                console.error('Failed to fetch banner config', err);
            }
        };
        fetchConfig();
    }, []);

    useEffect(() => {
        let targetDate = null;
        if (bannerConfig.endDate) {
            targetDate = new Date(bannerConfig.endDate);
        } else {
            const activeFlashSales = products.filter(p => p.flashSale && p.flashSaleEnd && new Date(p.flashSaleEnd) > new Date());
            if (activeFlashSales.length > 0) {
                // Track the EARLIEST ending flash sale to build urgency
                const earliestTime = Math.min(...activeFlashSales.map(p => new Date(p.flashSaleEnd).getTime()));
                targetDate = new Date(earliestTime);
            } else {
                // Default 2 hours 45 mins from now if no flash sale is active
                targetDate = new Date(new Date().getTime() + (2 * 60 * 60 * 1000) + (45 * 60 * 1000) + (12 * 1000));
            }
        }

        const timer = setInterval(() => {
            const now = new Date();
            const diff = targetDate - now;

            if (diff <= 0) {
                clearInterval(timer);
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
            } else {
                const days = Math.floor(diff / (1000 * 60 * 60 * 24));
                const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
                const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((diff % (1000 * 60)) / 1000);
                setTimeLeft({ days, hours, minutes, seconds });
            }
        }, 1000);
        
        return () => clearInterval(timer);
    }, [products, bannerConfig.endDate]);

    // Filter products to show as "On Sale"
    const activeFlashSales = products.filter(p => p.flashSale && p.flashSaleEnd && new Date(p.flashSaleEnd) > new Date());
    const saleProducts = activeFlashSales.length > 0
        ? activeFlashSales.slice(0, 8).map(p => ({
            ...p,
            oldPrice: p.price,
            displayPrice: p.flashSalePrice || p.price
        }))
        : products.slice(0, 8).map(p => ({
            ...p,
            oldPrice: p.price * 1.2, // Fake old price if no flash sales are active
            displayPrice: p.price
        }));

    if (!bannerConfig.enabled) {
        return (
            <div className="flash-sale-banner" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '350px' }}>
                <div className="banner-content" style={{ textAlign: 'center' }}>
                    <h1 style={{ fontSize: '3rem', marginBottom: '20px' }}>FLASH SALE IS CURRENTLY OFF</h1>
                    <p style={{ fontSize: '1.3rem', opacity: 0.9 }}>Come back again soon for more amazing deals!</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flash-sale-page">
            <div className="flash-sale-banner">
                <div className="banner-content">
                    <span className="sale-tag">LIMITED TIME OFFER</span>
                    <h1>FLASH SALE</h1>
                    <p>Grab your favorite gear before they're gone! High-performance drones and parts at unbeatable prices.</p>
                    
                    <div className="countdown-container">
                        {timeLeft.days > 0 && (
                            <>
                                <div className="countdown-item">
                                    <span className="time">{String(timeLeft.days).padStart(2, '0')}</span>
                                    <span className="label">DAYS</span>
                                </div>
                                <div className="countdown-separator">:</div>
                            </>
                        )}
                        <div className="countdown-item">
                            <span className="time">{String(timeLeft.hours).padStart(2, '0')}</span>
                            <span className="label">HOURS</span>
                        </div>
                        <div className="countdown-separator">:</div>
                        <div className="countdown-item">
                            <span className="time">{String(timeLeft.minutes).padStart(2, '0')}</span>
                            <span className="label">MINUTES</span>
                        </div>
                        <div className="countdown-separator">:</div>
                        <div className="countdown-item">
                            <span className="time">{String(timeLeft.seconds).padStart(2, '0')}</span>
                            <span className="label">SECONDS</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container sale-grid-wrapper">
                <div className="sale-header">
                    <h2>EXCLUSIVE DEALS</h2>
                    <div className="live-indicator">
                        <span className="dot"></span> LIVE NOW
                    </div>
                </div>

                <div className="product-grid-4">
                    {saleProducts.map((p, idx) => (
                        <div className="product-card-v2 flash-card" key={idx} onClick={() => onProductClick(p)}>
                            <div className="card-image-wrapper">
                                <div className="sale-badge">-{Math.round(((p.oldPrice - p.displayPrice) / p.oldPrice) * 100)}%</div>
                                <div className="image-container">
                                    {p.imageUrl ? (
                                        <img src={p.imageUrl} alt={p.name} />
                                    ) : (
                                        <div className="no-image">No Image</div>
                                    )}
                                </div>
                            </div>
                            <div className="card-details">
                                <p className="product-title">{p.name}</p>
                                <div className="price-row">
                                    <span className="current-price">{convertPrice(p.displayPrice)}</span>
                                    <span className="old-price">{convertPrice(p.oldPrice)}</span>
                                </div>
                                <div className="stock-progress">
                                    <div className="progress-bar">
                                        <div className="progress-fill" style={{ width: `${70 - idx * 5}%` }}></div>
                                    </div>
                                    <span className="stock-text">Only few items left!</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default FlashSale;
