import { useState } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';

export default function Login() {
    const [form, setForm] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const redirectTo = searchParams.get('redirect') || null;

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const user = await login(form.email, form.password);
            if (redirectTo) {
                navigate(redirectTo);
            } else if (user.role === 'admin') {
                navigate('/admin');
            } else {
                navigate('/shop');
            }
        } catch (err) {
            setError(err.response?.data?.error || 'Error al iniciar sesión');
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
                <h2>Iniciar Sesión</h2>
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
                        <label>Email</label>
                        <motion.input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="tu@email.com"
                            required
                            whileFocus={{ scale: 1.01, borderColor: '#6366f1', boxShadow: '0 0 0 4px rgba(99,102,241,0.1)' }}
                            transition={{ duration: 0.2 }}
                        />
                    </div>
                    <div className="form-group">
                        <label>Contraseña</label>
                        <motion.input
                            type="password"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            placeholder="********"
                            required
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
                        {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
                    </motion.button>
                </form>
                <p className="auth-link">
                    ¿No tienes cuenta?{' '}
                    <motion.span whileHover={{ scale: 1.05 }} style={{ display: 'inline-block' }}>
                        <Link to="/register">Regístrate</Link>
                    </motion.span>
                </p>
                <div className="auth-credentials">
                    <p><strong>Credenciales de prueba:</strong></p>
                    <p>Admin: admin@tienda.com / admin123</p>
                </div>
            </motion.div>
        </div>
    );
}
