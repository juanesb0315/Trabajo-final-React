import { useEffect, useState } from 'react';
import { usersAPI } from '../../api/apiClient';

export default function ClientList() {
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadClients();
    }, []);

    const loadClients = async () => {
        try {
            const res = await usersAPI.getAll();
            setClients(res.data.filter(u => u.role === 'client'));
        } catch (err) {
            console.error('Error al cargar clientes:', err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="loading-spinner"><div className="spinner"></div><p>Cargando clientes...</p></div>;

    return (
        <div className="admin-section">
            <h2>Listado de Clientes</h2>
            {clients.length === 0 ? (
                <p>No hay clientes registrados</p>
            ) : (
                <div className="table-responsive">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Nombre</th>
                                <th>Email</th>
                                <th>Teléfono</th>
                                <th>Dirección</th>
                            </tr>
                        </thead>
                        <tbody>
                            {clients.map(client => (
                                <tr key={client.id}>
                                    <td>{client.id}</td>
                                    <td>{client.name}</td>
                                    <td>{client.email}</td>
                                    <td>{client.phone || '-'}</td>
                                    <td>{client.address || '-'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}