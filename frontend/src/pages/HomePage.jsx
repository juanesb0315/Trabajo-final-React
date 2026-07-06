import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState, useEffect } from 'react';
import { productsAPI } from '../api/apiClient';

const categories = [
    { name: 'Smartphones', icon: '📱', color: '#3b82f6', desc: 'Los mejores equipos' },
    { name: 'Laptops', icon: '💻', color: '#8b5cf6', desc: 'Potencia y portabilidad' },
];

export default function HomePage() {
    const { user } = useAuth();
    const [productCount, setProductCount] = useState(0);

    useEffect(() => {
        productsAPI.getAll().then(res => setProductCount(res.data.length)).catch(() => {});
    }, []);

    return (
        <div className="home">
            {/* HERO */}
            <section className="hero-section">
                <div className="hero-gradient" />
                <div className="hero-pattern" />
                <div className="hero-container">
                    <div className="hero-tag">⚡ Nueva Colección 2026</div>
                    <h1 className="hero-title">
                        Tecnología que<br />
                        <span className="hero-title-accent">transforma tu mundo</span>
                    </h1>
                    <p className="hero-desc">
                        Descubre lo último en smartphones, laptops y gadgets con los mejores precios y envío gratis.
                    </p>
                    <div className="hero-btns">
                        {user && user.role === 'admin' ? (
                            <Link to="/admin" className="btn btn-accent btn-lg">Panel de Administración</Link>
                        ) : (
                            <>
                                <Link to={user ? "/shop" : "/register"} className="btn btn-accent btn-lg">
                                    {user ? 'Ver productos' : 'Empezar ahora'}
                                </Link>
                                <Link to="/shop" className="btn btn-outline btn-lg">Explorar tienda</Link>
                            </>
                        )}
                    </div>
                    <div className="hero-stats">
                        <div className="hero-stat">
                            <span className="hero-stat-value">+{productCount || 50}</span>
                            <span className="hero-stat-label">Productos</span>
                        </div>
                        <div className="hero-stat">
                            <span className="hero-stat-value">+2,000</span>
                            <span className="hero-stat-label">Clientes</span>
                        </div>
                        <div className="hero-stat">
                            <span className="hero-stat-value">24/7</span>
                            <span className="hero-stat-label">Soporte</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* CATEGORIES - Simplified */}
            <section className="home-section">
                <div className="section-header">
                    <h2>Categorías destacadas</h2>
                    <Link to="/shop" className="section-link">Ver todo →</Link>
                </div>
                <div className="categories-simple">
                    {categories.map((cat, i) => (
                        <Link to="/shop" key={cat.name} className="cat-card" style={{ '--cat-color': cat.color }}>
                            <span className="cat-icon">{cat.icon}</span>
                            <div className="cat-info">
                                <h3>{cat.name}</h3>
                                <p>{cat.desc}</p>
                            </div>
                            <span className="cat-arrow">→</span>
                        </Link>
                    ))}
                </div>
            </section>

            {/* FEATURES */}
            <section className="home-section features-simple">
                <div className="feature-item">
                    <span className="feature-item-icon">🚚</span>
                    <h3>Envío gratis</h3>
                    <p>En pedidos desde $200.000 COP</p>
                </div>
                <div className="feature-item">
                    <span className="feature-item-icon">🔄</span>
                    <h3>30 días de cambio</h3>
                    <p>Sin costo adicional</p>
                </div>
                <div className="feature-item">
                    <span className="feature-item-icon">🔒</span>
                    <h3>Pago seguro</h3>
                    <p>Datos protegidos siempre</p>
                </div>
            </section>
        </div>
    );
}