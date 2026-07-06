import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useState } from 'react';

export default function Navbar() {
    const { user, logout } = useAuth();
    const { getItemCount } = useCart();
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const links = [
        { name: 'Inicio', path: '/' },
        { name: 'Tienda', path: '/shop' },
    ];

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-brand">
                    <span className="navbar-brand-icon">◆</span>
                    <span className="navbar-brand-text">NovaTech</span>
                </Link>

                <button className="navbar-mobile-toggle" onClick={() => setMenuOpen(!menuOpen)}>
                    <span className={`hamburger ${menuOpen ? 'open' : ''}`}>
                        <span></span><span></span><span></span>
                    </span>
                </button>

                <div className={`navbar-center ${menuOpen ? 'navbar-center--open' : ''}`}>
                    <div className="navbar-links">
                        {links.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className="nav-link"
                                onClick={() => setMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        {user ? (
                            user.role === 'admin' ? (
                                <Link to="/admin" className="nav-link" onClick={() => setMenuOpen(false)}>Panel</Link>
                            ) : (
                                <Link to="/orders" className="nav-link" onClick={() => setMenuOpen(false)}>Mis Pedidos</Link>
                            )
                        ) : null}
                    </div>
                </div>

                <div className="navbar-actions">
                    <Link to="/cart" className="nav-icon-btn">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                        </svg>
                        {getItemCount() > 0 && <span className="cart-badge">{getItemCount()}</span>}
                    </Link>

                    {user ? (
                        <div className="nav-user-menu">
                            <span className="nav-user-avatar">{user.name.charAt(0).toUpperCase()}</span>
                            <span className="nav-user-name">{user.name}</span>
                            <button onClick={handleLogout} className="nav-icon-btn nav-logout-btn" title="Cerrar sesión">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                                    <polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
                                </svg>
                            </button>
                        </div>
                    ) : (
                        <div className="nav-auth-btns">
                            <Link to="/login" className="btn btn-ghost btn-sm">Entrar</Link>
                            <Link to="/register" className="btn btn-primary btn-sm">Registro</Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}
