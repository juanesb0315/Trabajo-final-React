import { useEffect, useState } from 'react';
import ProductCard from './ProductCard';
import { productsAPI } from '../../api/apiClient';

export default function ProductList() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {
            const res = await productsAPI.getAll();
            setProducts(res.data);
        } catch (err) {
            setError('Error al cargar productos');
        } finally {
            setLoading(false);
        }
    };

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) return <div className="loading-spinner"><div className="spinner"></div><p>Cargando productos...</p></div>;
    if (error) return <div className="alert alert-error">{error}</div>;

    return (
        <div className="product-list-container">
            <div className="product-list-header">
                <h2>Nuestros Productos</h2>
                <input
                    type="text"
                    placeholder="Buscar productos..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="search-input"
                />
            </div>
            {filteredProducts.length === 0 ? (
                <p className="no-products">No se encontraron productos</p>
            ) : (
                <div className="product-grid">
                    {filteredProducts.map((product, index) => (
                        <ProductCard key={product.id} product={product} index={index} />
                    ))}
                </div>
            )}
        </div>
    );
}