import CartItem from './CartItem';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { ordersAPI } from '../../api/apiClient';
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export default function Cart() {
    const { cart, getTotal, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [ordering, setOrdering] = useState(false);
    const [success, setSuccess] = useState('');

    const handleOrder = async () => {
        if (!user) {
            navigate('/login?redirect=/cart');
            return;
        }
        setOrdering(true);
        try {
            await ordersAPI.create({
                userId: user.id,
                userName: user.name,
                items: cart.map(item => ({
                    productId: item.productId,
                    name: item.name,
                    quantity: item.quantity,
                    price: item.price
                })),
                total: getTotal()
            });
            clearCart();
            setSuccess('¡Pedido realizado con éxito!');
            setTimeout(() => navigate('/orders'), 1500);
        } catch (err) {
            alert('Error al realizar el pedido');
        } finally {
            setOrdering(false);
        }
    };

    if (success) {
        return (
            <motion.div
                className="alert alert-success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 300 }}
            >
                {success}
            </motion.div>
        );
    }

    return (
        <div className="cart-container">
            <h2>Carrito de Compras</h2>
            {cart.length === 0 ? (
                <motion.div
                    className="cart-empty"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    <p>Tu carrito está vacío</p>
                    <motion.button
                        onClick={() => navigate('/shop')}
                        className="btn btn-primary"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Ir a la tienda
                    </motion.button>
                </motion.div>
            ) : (
                <>
                    {!user && (
                        <motion.div
                            className="cart-login-banner"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <span>🔐 Para finalizar tu compra necesitas una cuenta.</span>
                            <div className="cart-login-actions">
                                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                    <Link to="/login?redirect=/cart" className="btn btn-primary btn-sm">
                                        Iniciar Sesión
                                    </Link>
                                </motion.div>
                                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                    <Link to="/register" className="btn btn-secondary btn-sm">
                                        Registrarse gratis
                                    </Link>
                                </motion.div>
                            </div>
                        </motion.div>
                    )}
                    <AnimatePresence mode="popLayout">
                        <motion.div className="cart-items" layout>
                            {cart.map(item => (
                                <CartItem key={item.productId} item={item} />
                            ))}
                        </motion.div>
                    </AnimatePresence>
                    <motion.div
                        className="cart-summary"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.2 }}
                    >
                        <div className="cart-total">
                            <span>Total:</span>
                            <motion.span
                                className="total-amount"
                                key={getTotal()}
                                initial={{ scale: 1.2, color: '#6366f1' }}
                                animate={{ scale: 1, color: '#6366f1' }}
                                transition={{ duration: 0.2 }}
                            >
                                ${getTotal().toLocaleString('es-CO')}
                            </motion.span>
                        </div>
                        <div className="cart-actions">
                            <motion.button
                                onClick={clearCart}
                                className="btn btn-secondary"
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                            >
                                Vaciar Carrito
                            </motion.button>
                            <motion.button
                                onClick={handleOrder}
                                className="btn btn-primary"
                                disabled={ordering}
                                whileHover={{ scale: ordering ? 1 : 1.03 }}
                                whileTap={{ scale: ordering ? 1 : 0.97 }}
                            >
                                {ordering ? 'Procesando...' : user ? '✅ Realizar Pedido' : '🔐 Iniciar Sesión para Pagar'}
                            </motion.button>
                        </div>
                    </motion.div>
                </>
            )}
        </div>
    );
}
