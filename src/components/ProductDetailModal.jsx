import React, { useState } from 'react';
import './ProductDetailModal.css';
import CountdownTimer from './CountdownTimer';

const ProductDetailModal = ({ product, allProducts, onClose, isPage, onAddToCart, onAddToWishlist, convertPrice, onNavigateToProduct, onAddToCartAny }) => {
    if (!product) return null;
    const [mainImage, setMainImage] = useState(product.imageUrl);
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState('description'); // 'description', 'specification', 'reviews'

    // Reset quantity when product changes
    React.useEffect(() => {
        setQuantity(1);
        setMainImage(product.imageUrl);
        window.scrollTo(0, 0); // Scroll to top when related product is clicked
    }, [product]);

    const handleIncrease = () => setQuantity(prev => prev + 1);
    const handleDecrease = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

    const isSaleActive = product.flashSale && product.flashSaleEnd && new Date(product.flashSaleEnd) > new Date();
    const currentPrice = isSaleActive ? product.flashSalePrice : product.price;

    const handleAddToCart = () => {
        if (onAddToCart) onAddToCart(quantity);
        alert(`Added ${quantity} of ${product.name} to cart! (Price: ${convertPrice(currentPrice)})`);
    };

    const handleShopPay = () => {
        alert("Redirecting to Shop Pay...");
    };

    const handleWishlist = () => {
        if (onAddToWishlist) onAddToWishlist();
        alert(`${product.name} added to your wishlist!`);
    };
    const images = product.images && product.images.length > 0 ? product.images : [product.imageUrl];

    const createMarkup = (html) => ({ __html: html });

    return (
        <div className={isPage ? "product-page-container" : "modal-overlay"} onClick={!isPage ? onClose : undefined}>
            <div className={isPage ? "product-page-content" : "modal-content"} onClick={e => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose}>&times;</button>

                <div className="modal-split-layout">
                    {/* LEFT COLUMN: Gallery */}
                    <div className="modal-gallery-column">
                        <div className="main-image-container">
                            {mainImage ? (
                                <img src={mainImage} alt={product.name} />
                            ) : (
                                <div className="no-image-placeholder">No Image</div>
                            )}
                        </div>
                        <div className="thumbnail-strip">
                            {images.map((img, idx) => (
                                <div
                                    key={idx}
                                    className={`thumbnail ${mainImage === img ? 'active' : ''}`}
                                    onClick={() => setMainImage(img)}
                                >
                                    <img src={img} alt="thumbnail" />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT COLUMN: details */}
                    <div className="modal-details-column">

                        <h1 className="modal-title">{product.name}</h1>

                        <div className="modal-availability">
                            Availability: <span className="availability-status">{product.stock > 0 ? 'In Stock' : 'Available on backorder'}</span>
                        </div>

                        <div className="modal-price-box" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            <span className="modal-price" style={{ color: isSaleActive ? '#d50055' : 'inherit' }}>
                                {convertPrice(currentPrice)}
                            </span>
                            {isSaleActive && (
                                <>
                                    <span style={{ textDecoration: 'line-through', color: '#999', fontSize: '1rem' }}>
                                        {convertPrice(product.price)}
                                    </span>
                                    <CountdownTimer endTime={product.flashSaleEnd} />
                                </>
                            )}
                        </div>

                        <div className="modal-divider"></div>

                        <div className="modal-quantity-section">
                            <label>QUANTITY</label>
                            <div className="qty-control">
                                <button onClick={handleDecrease}>-</button>
                                <input type="text" value={quantity} readOnly />
                                <button onClick={handleIncrease}>+</button>
                            </div>
                        </div>


                        <button className="add-to-cart-btn" onClick={handleAddToCart}>ADD TO CART</button>

                    </div>
                </div>

                {/* Tab Navigation */}
                <div className="product-tabs-container">
                    <div className="product-tabs">
                        <button
                            className={`tab-button ${activeTab === 'description' ? 'active' : ''}`}
                            onClick={() => setActiveTab('description')}
                        >
                            Description
                        </button>
                        <button
                            className={`tab-button ${activeTab === 'specification' ? 'active' : ''}`}
                            onClick={() => setActiveTab('specification')}
                        >
                            Specification
                        </button>
                        <button
                            className={`tab-button ${activeTab === 'reviews' ? 'active' : ''}`}
                            onClick={() => setActiveTab('reviews')}
                        >
                            Reviews
                        </button>
                    </div>
                </div>

                {/* Description Tab */}
                {activeTab === 'description' && (
                    <>
                        {/* BOTTOM: Description */}
                        <div className="modal-description-full">
                            <h2>{product.name}</h2>

                            <div
                                className="description-content"
                                dangerouslySetInnerHTML={createMarkup(product.description)}
                            />

                            {/* Feature Banners Stack (Vertical) */}
                            {images && images.length > 0 && (
                                <div className="feature-banner-stack">
                                    {images.slice(0, 5).map((img, i) => (
                                        <img key={i} src={img} alt={`feature-${i}`} className="feature-banner-img" />
                                    ))}
                                </div>
                            )}
                        </div>
                    </>
                )}

                {/* Specification Tab */}
                {activeTab === 'specification' && (
                    <div className="modal-description-full">
                        <div className="specification-table-container">
                            <table className="specification-table">
                                <tbody>
                                    {product.specifications && Object.keys(product.specifications).length > 0 ? (
                                        Object.entries(product.specifications).map(([key, value], index) => (
                                            <tr key={index}>
                                                <td className="spec-label">{key}</td>
                                                <td className="spec-value">{value}</td>
                                            </tr>
                                        ))
                                    ) : (
                                        <>
                                            <tr>
                                                <td className="spec-label">Weight</td>
                                                <td className="spec-value">N/A</td>
                                            </tr>
                                            <tr>
                                                <td className="spec-label">Brand</td>
                                                <td className="spec-value">{product.vendor || 'N/A'}</td>
                                            </tr>
                                            <tr>
                                                <td className="spec-label">Category</td>
                                                <td className="spec-value">{product.category || 'N/A'}</td>
                                            </tr>
                                            <tr>
                                                <td className="spec-label">SKU</td>
                                                <td className="spec-value">{product.sku || 'N/A'}</td>
                                            </tr>
                                        </>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Reviews Tab */}
                {activeTab === 'reviews' && (
                    <div className="modal-reviews-section">
                        <div className="reviews-container">
                            <div className="reviews-left">
                                <h3>Based on 0 reviews</h3>
                                <div className="overall-rating">
                                    <span className="rating-number">0.0</span>
                                    <span className="rating-label">overall</span>
                                </div>
                                <div className="rating-breakdown">
                                    <div className="rating-bar-item">
                                        <span className="stars-display">★★★★★</span>
                                        <div className="bar-container">
                                            <div className="bar-fill" style={{ width: '0%' }}></div>
                                        </div>
                                        <span className="bar-count">0</span>
                                    </div>
                                    <div className="rating-bar-item">
                                        <span className="stars-display">★★★★☆</span>
                                        <div className="bar-container">
                                            <div className="bar-fill" style={{ width: '0%' }}></div>
                                        </div>
                                        <span className="bar-count">0</span>
                                    </div>
                                    <div className="rating-bar-item">
                                        <span className="stars-display">★★★☆☆</span>
                                        <div className="bar-container">
                                            <div className="bar-fill" style={{ width: '0%' }}></div>
                                        </div>
                                        <span className="bar-count">0</span>
                                    </div>
                                    <div className="rating-bar-item">
                                        <span className="stars-display">★★☆☆☆</span>
                                        <div className="bar-container">
                                            <div className="bar-fill" style={{ width: '0%' }}></div>
                                        </div>
                                        <span className="bar-count">0</span>
                                    </div>
                                    <div className="rating-bar-item">
                                        <span className="stars-display">★☆☆☆☆</span>
                                        <div className="bar-container">
                                            <div className="bar-fill" style={{ width: '0%' }}></div>
                                        </div>
                                        <span className="bar-count">0</span>
                                    </div>
                                </div>
                            </div>
                            <div className="reviews-right">
                                <p className="review-notice">Only logged in customers who have purchased this product may leave a review.</p>
                            </div>
                        </div>
                        <div className="no-reviews-message">
                            There are no reviews yet.
                        </div>
                    </div>
                )}

                {/* RELATED PRODUCTS */}
                <div className="related-products-section">
                    <h2>You may also like</h2>
                    <div className="product-grid-4">
                        {allProducts && allProducts
                            .filter(p => p.sku !== product.sku) // Exclude current
                            .slice(0, 4) // Take first 4
                            .map((p, idx) => (
                                <div className="product-card-v2" key={idx} onClick={() => onNavigateToProduct && onNavigateToProduct(p)} style={{ cursor: 'pointer' }}>
                                    <div className="card-image-wrapper">
                                        <div className="image-container">
                                            {p.imageUrl ? (
                                                <img src={p.imageUrl} alt={p.name} />
                                            ) : (
                                                <div style={{ width: '100%', height: '100%', background: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999' }}>No Image</div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="card-details">
                                        <p className="product-title" title={p.name} style={{ minHeight: '60px', fontSize: '0.9rem', lineHeight: '1.4' }}>{p.name}</p>
                                        <div className="price-container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '5px' }}>
                                            <span className="sale-price" style={{ fontSize: '1.1rem', color: '#d50055' }}>{convertPrice(p.price)}</span>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    if (onAddToCartAny) onAddToCartAny(p, 1);
                                                }}
                                                style={{
                                                    background: '#000',
                                                    border: 'none',
                                                    borderRadius: '50%',
                                                    cursor: 'pointer',
                                                    padding: '8px',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    color: '#fff',
                                                    transition: 'transform 0.2s, background 0.2s',
                                                    width: '32px',
                                                    height: '32px'
                                                }}
                                                onMouseEnter={(e) => {
                                                    e.currentTarget.style.transform = 'scale(1.1)';
                                                    e.currentTarget.style.background = '#d50055';
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.currentTarget.style.transform = 'scale(1)';
                                                    e.currentTarget.style.background = '#000';
                                                }}
                                            >
                                                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailModal;
