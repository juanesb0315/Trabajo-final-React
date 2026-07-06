import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';

const brands = ['Nike', 'Adidas', 'Puma', 'New Balance', 'Reebok', 'Converse', 'Vans'];

export default function ProductCard({ product, index = 0 }) {
    const { addToCart } = useCart();
    const { user } = useAuth();
    const [added, setAdded] = useState(false);
    const [isFav, setIsFav] = useState(false);

    const handleAdd = () => {
        if (user?.role === 'admin') return;
        addToCart(product);
        setAdded(true);
        setTimeout(() => setAdded(false), 1500);
    };

    const isAdmin = user?.role === 'admin';
    const brand = brands[Math.floor(Math.random() * brands.length)];
    const hasDiscount = Math.random() > 0.6;
    const discount = hasDiscount ? Math.floor(Math.random() * 30) + 10 : 0;
    const oldPrice = hasDiscount ? product.price * (1 + discount / 100) : null;
    const rating = (Math.random() * 2 + 3).toFixed(1);
    const reviewCount = Math.floor(Math.random() * 200) + 10;

    const badgeType = index % 3 === 0 ? 'new' : index % 3 === 1 ? 'offer' : 'bestseller';
    const badgeText = badgeType === 'new' ? 'Nuevo' : badgeType === 'offer' ? `-${discount}%` : 'Más vendido';

    return (
        <motion.div
            className="product-card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            whileHover={{ y: -8, scale: 1.02, boxShadow: '0 25px 50px -12px rgba(0,0,0,0.15)' }}
            layout
        >
            {/* Badge */}
            <span className={`product-badge product-badge-${badgeType}`}>{badgeText}</span>

            {/* Favorite button */}
            <motion.button
                className="product-fav-btn"
                onClick={() => setIsFav(!isFav)}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
            >
                {isFav ? '❤️' : '🤍'}
            </motion.button>

            {/* Image */}
            <div className="product-image">
                <motion.img
                    src={product.image}
                    alt={product.name}
                    whileHover={{ scale: 1.12, rotate: -3 }}
                    transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                    onError={e => {
                        e.target.onerror = null;
                        e.target.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300"><rect fill="%23f1f5f9" width="300" height="300"/><text fill="%2394a3b8" font-family="sans-serif" font-size="18" x="50%25" y="50%25" text-anchor="middle" dy=".35em">Sin imagen</text></svg>';
                    }}
                />
            </div>

            {/* Info */}
            <div className="product-info">
                <span className="product-brand">{brand}</span>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-desc">{product.description_corta || product.category}</p>
                <span className="product-category">{product.category}</span>

                {/* Rating */}
                <div className="product-rating">
                    <span className="product-rating-stars">
                        {'⭐'.repeat(Math.round(parseFloat(rating)))}
                    </span>
                    <span className="product-rating-count">{rating} ({reviewCount})</span>
                </div>

                {/* Pricing */}
                <div className="product-pricing">
                    <span className="product-price">${product.price.toLocaleString('es-CO')}</span>
                    {oldPrice && (
                        <>
                            <span className="product-price-old">${Math.round(oldPrice).toLocaleString('es-CO')}</span>
                            <span className="product-discount">-{discount}%</span>
                        </>
                    )}
                </div>

                {/* Add to cart */}
                {!isAdmin && (
                    <motion.button
                        className={`btn-add-cart ${added ? 'added' : ''}`}
                        onClick={handleAdd}
                        disabled={added}
                        whileHover={{ scale: added ? 1 : 1.03, boxShadow: '0 6px 20px rgba(0,0,0,0.15)' }}
                        whileTap={{ scale: added ? 1 : 0.97 }}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        {added ? (
                            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500 }}>
                                ✓ Agregado
                            </motion.span>
                        ) : '🛒 Agregar'}
                    </motion.button>
                )}
            </div>
        </motion.div>
    );
}
