import { useEffect, useState } from 'react';
import { ordersAPI } from '../../api/apiClient';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

const statusColors = {
    'Pendiente': 'status-pending',
    'Aprobado': 'status-approved',
    'Rechazado': 'status-rejected',
    'Enviado': 'status-sent',
    'Entregado': 'status-delivered'
};

export default function OrderHistory() {
    const { user } = useAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) {
            loadOrders();
        }
    }, [user]);

    const loadOrders = async () => {
        try {
            const res = await ordersAPI.getUserOrders(user.id);
            setOrders(res.data);
        } catch (err) {
            console.error('Error al cargar pedidos:', err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="loading-spinner"><div className="spinner"></div><p>Cargando pedidos...</p></div>;

    return (
        <div className="orders-container">
            <h2>Mis Pedidos</h2>
            {orders.length === 0 ? (
                <div className="cart-empty">
                    <p>No tienes pedidos aún</p>
                    <Link to="/shop" className="btn btn-primary">Ir a la tienda</Link>
                </div>
            ) : (
                <div className="orders-list">
                    {orders.map(order => (
                        <div key={order.id} className="order-card">
                            <div className="order-header">
                                <span className="order-id">Pedido #{order.id}</span>
                                <span className={`order-status ${statusColors[order.status] || ''}`}>
                                    {order.status}
                                </span>
                            </div>
                            <div className="order-body">
                                <p>Fecha: {new Date(order.date).toLocaleDateString('es-CO')}</p>
                                <p>Total: <strong>${order.total.toLocaleString('es-CO')}</strong></p>
                                <p>Productos: {order.items.reduce((sum, i) => sum + i.quantity, 0)}</p>
                            </div>
                            <Link to={`/orders/${order.id}`} className="btn btn-secondary btn-sm">
                                Ver Detalle
                            </Link>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}