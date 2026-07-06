import { useCart } from '../../context/CartContext';
import { motion } from 'framer-motion';

export default function CartItem({ item }) {
    const { updateQuantity, removeFromCart } = useCart();

    return (
        <motion.div
            className="cart-item"
            layout
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20, transition: { duration: 0.2 } }}
            transition={{ duration: 0.3 }}
        >
            <div className="cart-item-image">
                <img src={item.image} alt={item.name} />
            </div>
            <div className="cart-item-info">
                <h4>{item.name}</h4>
                <p className="cart-item-price">${item.price.toLocaleString('es-CO')}</p>
            </div>
            <div className="cart-item-quantity">
                <motion.button
                    onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                    className="qty-btn"
                    whileHover={{ scale: 1.15, backgroundColor: '#eef2ff', borderColor: '#6366f1', color: '#6366f1' }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ duration: 0.2 }}
                >
                    -
                </motion.button>
                <motion.span
                    className="qty-value"
                    key={item.quantity}
                    initial={{ scale: 1.3, color: '#6366f1' }}
                    animate={{ scale: 1, color: '#0f172a' }}
                    transition={{ duration: 0.2 }}
                >
                    {item.quantity}
                </motion.span>
                <motion.button
                    onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                    className="qty-btn"
                    whileHover={{ scale: 1.15, backgroundColor: '#eef2ff', borderColor: '#6366f1', color: '#6366f1' }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ duration: 0.2 }}
                >
                    +
                </motion.button>
            </div>
            <div className="cart-item-subtotal">
                ${(item.price * item.quantity).toLocaleString('es-CO')}
            </div>
            <motion.button
                onClick={() => removeFromCart(item.productId)}
                className="btn-remove"
                whileHover={{ scale: 1.2, color: '#ef4444', backgroundColor: '#fee2e2' }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.2 }}
            >
                ✕
            </motion.button>
        </motion.div>
    );
}
