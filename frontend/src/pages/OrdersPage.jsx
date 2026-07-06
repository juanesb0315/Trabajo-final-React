import { Routes, Route } from 'react-router-dom';
import OrderHistory from '../components/client/OrderHistory';
import OrderDetail from '../components/client/OrderDetail';

export default function OrdersPage() {
    return (
        <div className="page-container">
            <Routes>
                <Route index element={<OrderHistory />} />
                <Route path=":id" element={<OrderDetail />} />
            </Routes>
        </div>
    );
}