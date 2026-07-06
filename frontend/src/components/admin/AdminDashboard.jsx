import { useEffect, useState } from 'react';

export default function AdminDashboard() {
    const [stats, setStats] = useState({ users: 0, products: 0, orders: 0, pending: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        (async () => {
            try {
                const [u, p, o] = await Promise.all([
                    (await fetch('http://localhost:5000/users')).json(),
                    (await fetch('http://localhost:5000/products')).json(),
                    (await fetch('http://localhost:5000/orders')).json(),
                ]);
                setStats({ users: u.length, products: p.length, orders: o.length, pending: o.filter(x => x.status === 'Pendiente').length });
            } catch (e) { console.error(e); }
            finally { setLoading(false); }
        })();
    }, []);

    if (loading) return <div className="aload"><div className="aspin"></div></div>;

    const items = [
        { label: 'Usuarios', count: stats.users, color: '#6366f1', icon: '👤' },
        { label: 'Productos', count: stats.products, color: '#10b981', icon: '📦' },
        { label: 'Pedidos', count: stats.orders, color: '#f59e0b', icon: '📋' },
        { label: 'Pendientes', count: stats.pending, color: '#ef4444', icon: '⏳' },
    ];

    return (
        <div className="adash">
            <div className="adash-top">
                <h2>Resumen</h2>
                <span className="adash-date">{new Date().toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
            </div>
            <div className="adash-cards">
                {items.map((item) => (
                    <div key={item.label} className="adash-card" style={{ borderLeftColor: item.color }}>
                        <div className="adash-card-icon" style={{ background: item.color + '18', color: item.color }}>{item.icon}</div>
                        <div className="adash-card-info">
                            <span className="adash-card-num">{item.count}</span>
                            <span className="adash-card-label">{item.label}</span>
                        </div>
                    </div>
                ))}
            </div>
            <div className="adash-welcome">
                <span>👋</span>
                <div>
                    <strong>Bienvenido al panel</strong>
                    <p>Aquí puedes gestionar productos, pedidos y usuarios.</p>
                </div>
            </div>
        </div>
    );
}