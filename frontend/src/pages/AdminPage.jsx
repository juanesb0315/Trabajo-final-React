import { Routes, Route } from 'react-router-dom';
import { Link, useLocation } from 'react-router-dom';
import AdminDashboard from '../components/admin/AdminDashboard';
import ClientList from '../components/admin/ClientList';
import CreateAdmin from '../components/admin/CreateAdmin';
import OrderList from '../components/admin/OrderList';
import OrderDetailAdmin from '../components/admin/OrderDetailAdmin';
import ProductManager from '../components/admin/ProductManager';

export default function AdminPage() {
    const location = useLocation();

    const tabs = [
        { to: '/admin', label: 'Dashboard' },
        { to: '/admin/clients', label: 'Clientes' },
        { to: '/admin/orders', label: 'Pedidos' },
        { to: '/admin/products', label: 'Productos' },
        { to: '/admin/create-admin', label: '+ Admin' },
    ];

    return (
        <div className="apanel">
            <div className="apanel-top">
                <div className="apanel-logo">⚡ Admin</div>
                <div className="apanel-tabs">
                    {tabs.map((tab) => {
                        const active = location.pathname === tab.to ? 'apanel-tab--on' : '';
                        return (
                            <Link key={tab.to} to={tab.to} className={`apanel-tab ${active}`}>
                                {tab.label}
                            </Link>
                        );
                    })}
                </div>
            </div>
            <div className="apanel-body">
                <Routes>
                    <Route index element={<AdminDashboard />} />
                    <Route path="clients" element={<ClientList />} />
                    <Route path="orders" element={<OrderList />} />
                    <Route path="orders/:id" element={<OrderDetailAdmin />} />
                    <Route path="products" element={<ProductManager />} />
                    <Route path="create-admin" element={<CreateAdmin />} />
                </Routes>
            </div>
        </div>
    );
}