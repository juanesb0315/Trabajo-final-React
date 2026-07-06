import { useState } from 'react';
import { authAPI } from '../../api/apiClient';

export default function CreateAdmin() {
    const [form, setForm] = useState({ name: '', email: '', password: '' });
    const [message, setMessage] = useState({ type: '', text: '' });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage({ type: '', text: '' });
        setLoading(true);
        try {
            await authAPI.registerAdmin(form);
            setMessage({ type: 'success', text: 'Administrador creado exitosamente' });
            setForm({ name: '', email: '', password: '' });
        } catch (err) {
            setMessage({ type: 'error', text: err.response?.data?.error || 'Error al crear administrador' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="admin-section">
            <h2>Crear Nuevo Administrador</h2>
            {message.text && <div className={`alert alert-${message.type}`}>{message.text}</div>}
            <form onSubmit={handleSubmit} className="admin-form">
                <div className="form-group">
                    <label>Nombre</label>
                    <input type="text" name="name" value={form.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Email</label>
                    <input type="email" name="email" value={form.email} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Contraseña</label>
                    <input type="password" name="password" value={form.password} onChange={handleChange} required />
                </div>
                <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? 'Creando...' : 'Crear Administrador'}
                </button>
            </form>
        </div>
    );
}