import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ordersAPI } from '../../api/apiClient';

const statusColors = {
    'Pendiente': 'status-pending',
    'Aprobado': 'status-approved',
    'Rechazado': 'status-rejected',
    'Enviado': 'status-sent',
    'Entregado': 'status-delivered'
};

export default function OrderDetail() {
    const { id } = useParams();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadOrder();
    }, [id]);

    const loadOrder = async () => {
        try {
            const res = await ordersAPI.getById(id);
            setOrder(res.data);
        } catch (err) {
            console.error('Error al cargar pedido:', err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="loading-spinner"><div className="spinner"></div><p>Cargando detalle...</p></div>;
    if (!order) return <div className="alert alert-error">Pedido no encontrado</div>;

    return (
        <div className="order-detail-container">
            <Link to="/orders" className="btn-back">← Volver a mis pedidos</Link>
            <div className="order-detail-card">
                <div className="order-detail-header">
                    <h2>Pedido #{order.id}</h2>
                    <span className={`order-status ${statusColors[order.status] || ''}`}>
                        {order.status}
                    </span>
                </div>
                <p className="order-date">Fecha: {new Date(order.date).toLocaleDateString('es-CO', {
                    year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
                })}</p>
                <h3>Productos</h3>
                <table className="order-table">
                    <thead>
                        <tr>
                            <th>Producto</th>
                            <th>Cantidad</th>
                            <th>Precio Unit.</th>
                            <th>Subtotal</th>
                        </tr>
                    </thead>
                    <tbody>
                        {order.items.map((item, index) => (
                            <tr key={index}>
                                <td>{item.name}</td>
                                <td>{item.quantity}</td>
                                <td>${item.price.toLocaleString('es-CO')}</td>
                                <td>${(item.price * item.quantity).toLocaleString('es-CO')}</td>
                            </tr>
                        ))}
                    </tbody>
                    <tfoot>
                        <tr>
                            <td colSpan="3"><strong>Total</strong></td>
                            <td><strong>${order.total.toLocaleString('es-CO')}</strong></td>
                        </tr>
                    </tfoot>
                </table>
            </div>
        </div>
    );
}