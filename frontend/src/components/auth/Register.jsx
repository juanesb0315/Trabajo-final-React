import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';

export default function Register() {
    const [form, setForm] = useState({
        name: '', email: '', password: '', confirmPassword: '', phone: '', address: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (form.password !== form.confirmPassword) {
            setError('Las contraseñas no coinciden');
            return;
        }
        if (form.password.length < 6) {
            setError('La contraseña debe tener al menos 6 caracteres');
            return;
        }

        setLoading(true);
        try {
            await register({
                name: form.name,
                email: form.email,
                password: form.password,
                phone: form.phone,
                address: form.address
            });
            navigate('/shop');
        } catch (err) {
            setError(err.response?.data?.error || 'Error al registrarse');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <motion.div
                className="auth-card"
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
            >
                <h2>Crear Cuenta</h2>
                {error && (
                    <motion.div
                        className="alert alert-error"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        {error}
                    </motion.div>
                )}
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Nombre Completo</label>
                        <motion.input
                            type="text" name="name" value={form.name} onChange={handleChange} required
                            whileFocus={{ scale: 1.01, borderColor: '#6366f1', boxShadow: '0 0 0 4px rgba(99,102,241,0.1)' }}
                            transition={{ duration: 0.2 }}
                        />
                    </div>
                    <div className="form-group">
                        <label>Email</label>
                        <motion.input
                            type="email" name="email" value={form.email} onChange={handleChange} required
                            whileFocus={{ scale: 1.01, borderColor: '#6366f1', boxShadow: '0 0 0 4px rgba(99,102,241,0.1)' }}
                            transition={{ duration: 0.2 }}
                        />
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Contraseña</label>
                            <motion.input
                                type="password" name="password" value={form.password} onChange={handleChange} required
                                whileFocus={{ scale: 1.01, borderColor: '#6366f1', boxShadow: '0 0 0 4px rgba(99,102,241,0.1)' }}
                                transition={{ duration: 0.2 }}
                            />
                        </div>
                        <div className="form-group">
                            <label>Confirmar Contraseña</label>
                            <motion.input
                                type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} required
                                whileFocus={{ scale: 1.01, borderColor: '#6366f1', boxShadow: '0 0 0 4px rgba(99,102,241,0.1)' }}
                                transition={{ duration: 0.2 }}
                            />
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Teléfono</label>
                        <motion.input
                            type="tel" name="phone" value={form.phone} onChange={handleChange}
                            whileFocus={{ scale: 1.01, borderColor: '#6366f1', boxShadow: '0 0 0 4px rgba(99,102,241,0.1)' }}
                            transition={{ duration: 0.2 }}
                        />
                    </div>
                    <div className="form-group">
                        <label>Dirección</label>
                        <motion.textarea
                            name="address" value={form.address} onChange={handleChange} rows="2"
                            whileFocus={{ scale: 1.01, borderColor: '#6366f1', boxShadow: '0 0 0 4px rgba(99,102,241,0.1)' }}
                            transition={{ duration: 0.2 }}
                        />
                    </div>
                    <motion.button
                        type="submit"
                        className="btn btn-primary btn-block"
                        disabled={loading}
                        whileHover={{ scale: loading ? 1 : 1.03 }}
                        whileTap={{ scale: loading ? 1 : 0.97 }}
                    >
                        {loading ? 'Registrando...' : 'Registrarse'}
                    </motion.button>
                </form>
                <p className="auth-link">
                    ¿Ya tienes cuenta?{' '}
                    <motion.span whileHover={{ scale: 1.05 }} style={{ display: 'inline-block' }}>
                        <Link to="/login">Inicia sesión</Link>
                    </motion.span>
                </p>
            </motion.div>
        </div>
    );
}
