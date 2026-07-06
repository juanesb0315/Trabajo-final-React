import { useEffect, useState } from 'react';
import { ordersAPI } from '../../api/apiClient';
import { Link } from 'react-router-dom';

const statusColors = {
    'Pendiente': 'status-pending',
    'Aprobado': 'status-approved',
    'Rechazado': 'status-rejected',
    'Enviado': 'status-sent',
    'Entregado': 'status-delivered'
};

export default function OrderList() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {
        try {
            const res = await ordersAPI.getAll();
            setOrders(res.data);
        } catch (err) {
            console.error('Error al cargar pedidos:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleStatus = async (id, newStatus) => {
        try {
            await ordersAPI.updateStatus(id, newStatus);
            loadOrders();
        } catch (err) {
            alert('Error al actualizar estado');
        }
    };

    if (loading) return <div className="loading-spinner"><div className="spinner"></div><p>Cargando pedidos...</p></div>;

    return (
        <div className="admin-section">
            <h2>Todos los Pedidos</h2>
            {orders.length === 0 ? (
                <p>No hay pedidos registrados</p>
            ) : (
                <div className="table-responsive">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Cliente</th>
                                <th>Total</th>
                                <th>Fecha</th>
                                <th>Estado</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.sort((a, b) => new Date(b.date) - new Date(a.date)).map(order => (
                                <tr key={order.id}>
                                    <td>#{order.id}</td>
                                    <td>{order.userName}</td>
                                    <td>${order.total.toLocaleString('es-CO')}</td>
                                    <td>{new Date(order.date).toLocaleDateString('es-CO')}</td>
                                    <td>
                                        <span className={`order-status ${statusColors[order.status] || ''}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="actions-cell">
                                        <Link to={`/admin/orders/${order.id}`} className="btn btn-secondary btn-sm">
                                            Ver
                                        </Link>
                                        {order.status === 'Pendiente' && (
                                            <>
                                                <button
                                                    onClick={() => handleStatus(order.id, 'Aprobado')}
                                                    className="btn btn-success btn-sm"
                                                >
                                                    Aprobar
                                                </button>
                                                <button
                                                    onClick={() => handleStatus(order.id, 'Rechazado')}
                                                    className="btn btn-danger btn-sm"
                                                >
                                                    Rechazar
                                                </button>
                                            </>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}