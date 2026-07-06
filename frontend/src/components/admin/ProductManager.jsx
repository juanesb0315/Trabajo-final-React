import { useEffect, useState, useRef } from 'react';
import { productsAPI } from '../../api/apiClient';

const CATEGORIES = ['Smartphones', 'Laptops', 'Audio', 'Wearables', 'Gaming', 'Accesorios', 'Cámaras', 'Ofertas'];

const EMPTY_FORM = {
    name: '',
    description: '',
    description_corta: '',
    price: '',
    stock: '',
    category: 'Running',
    image: '',
};

const PLACEHOLDER_IMG = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300"><rect fill="%23f1f5f9" width="300" height="300"/><text fill="%2394a3b8" font-family="sans-serif" font-size="18" x="50%25" y="50%25" text-anchor="middle" dy=".35em">Sin imagen</text></svg>';

export default function ProductManager() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState(EMPTY_FORM);
    const [editingId, setEditingId] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [imagePreview, setImagePreview] = useState('');
    const [search, setSearch] = useState('');
    const [confirmDelete, setConfirmDelete] = useState(null);
    const fileInputRef = useRef(null);

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {
            setLoading(true);
            const res = await productsAPI.getAll();
            setProducts(res.data);
        } catch {
            setError('Error al cargar productos');
        } finally {
            setLoading(false);
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        if (file.size > 5 * 1024 * 1024) {
            setError('La imagen no debe superar 5 MB');
            return;
        }

        const reader = new FileReader();
        reader.onload = (ev) => {
            const base64 = ev.target.result;
            setForm(f => ({ ...f, image: base64 }));
            setImagePreview(base64);
        };
        reader.readAsDataURL(file);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(f => ({ ...f, [name]: value }));
    };

    const handleEdit = (product) => {
        setEditingId(product.id);
        setForm({
            name: product.name,
            description: product.description,
            description_corta: product.description_corta || '',
            price: product.price,
            stock: product.stock,
            category: product.category,
            image: product.image || '',
        });
        setImagePreview(product.image || '');
        setError('');
        setSuccess('');
        setShowForm(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleNew = () => {
        setEditingId(null);
        setForm(EMPTY_FORM);
        setImagePreview('');
        if (fileInputRef.current) fileInputRef.current.value = '';
        setError('');
        setSuccess('');
        setShowForm(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleCancel = () => {
        setShowForm(false);
        setEditingId(null);
        setForm(EMPTY_FORM);
        setImagePreview('');
        setError('');
        setSuccess('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!form.name.trim() || !form.price || !form.stock) {
            setError('Nombre, precio y stock son obligatorios');
            return;
        }

        setSaving(true);
        try {
            const payload = {
                ...form,
                price: parseFloat(form.price),
                stock: parseInt(form.stock, 10),
                image: form.image || PLACEHOLDER_IMG,
            };

            if (editingId) {
                await productsAPI.update(editingId, payload);
                setSuccess('Producto actualizado correctamente ✓');
            } else {
                await productsAPI.create(payload);
                setSuccess('Producto creado correctamente ✓');
            }

            await loadProducts();
            setShowForm(false);
            setEditingId(null);
            setForm(EMPTY_FORM);
            setImagePreview('');
        } catch {
            setError('Error al guardar el producto. Intenta de nuevo.');
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id) => {
        try {
            await productsAPI.delete(id);
            setProducts(prev => prev.filter(p => p.id !== id));
            setSuccess('Producto eliminado correctamente');
            setConfirmDelete(null);
            setTimeout(() => setSuccess(''), 3000);
        } catch {
            setError('Error al eliminar el producto');
        }
    };

    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) {
        return (
            <div className="loading-spinner">
                <div className="spinner"></div>
                <p>Cargando productos...</p>
            </div>
        );
    }

    return (
        <div className="product-manager">
            {/* Header */}
            <div className="pm-header">
                <div>
                    <h2>🛒 Gestión de Productos</h2>
                    <p className="pm-subtitle">{products.length} producto{products.length !== 1 ? 's' : ''} registrado{products.length !== 1 ? 's' : ''}</p>
                </div>
                {!showForm && (
                    <button className="btn btn-primary" onClick={handleNew}>
                        ＋ Nuevo Producto
                    </button>
                )}
            </div>

            {/* Alerts */}
            {error && <div className="alert alert-error">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}

            {/* Form */}
            {showForm && (
                <div className="pm-form-card">
                    <h3 className="pm-form-title">
                        {editingId ? '✏️ Editar Producto' : '➕ Nuevo Producto'}
                    </h3>
                    <form onSubmit={handleSubmit} className="pm-form">
                        {/* Image upload */}
                        <div className="pm-image-upload">
                            <div className="pm-image-preview">
                                <img
                                    src={imagePreview || PLACEHOLDER_IMG}
                                    alt="Vista previa"
                                    onError={e => { e.target.src = PLACEHOLDER_IMG; }}
                                />
                            </div>
                            <div className="pm-image-controls">
                                <label className="pm-image-label">Imagen del producto</label>
                                <p className="pm-image-hint">Formatos: JPG, PNG, WebP · Máximo 5 MB</p>
                                <button
                                    type="button"
                                    className="btn btn-secondary btn-sm"
                                    onClick={() => fileInputRef.current?.click()}
                                >
                                    📷 Seleccionar imagen
                                </button>
                                {imagePreview && (
                                    <button
                                        type="button"
                                        className="btn btn-sm"
                                        style={{ color: 'var(--danger)', background: 'none', border: '1px solid var(--danger)' }}
                                        onClick={() => {
                                            setImagePreview('');
                                            setForm(f => ({ ...f, image: '' }));
                                            if (fileInputRef.current) fileInputRef.current.value = '';
                                        }}
                                    >
                                        🗑 Quitar imagen
                                    </button>
                                )}
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/*"
                                    style={{ display: 'none' }}
                                    onChange={handleImageChange}
                                />
                            </div>
                        </div>

                        {/* Fields */}
                        <div className="form-row">
                            <div className="form-group">
                                <label>Nombre *</label>
                                <input
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    placeholder="Ej: Laptop Gamer Pro"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Categoría</label>
                                <select name="category" value={form.category} onChange={handleChange}>
                                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                                </select>
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Descripción corta</label>
                            <input
                                name="description_corta"
                                value={form.description_corta}
                                onChange={handleChange}
                                placeholder="Resumen breve del producto"
                            />
                        </div>

                        <div className="form-group">
                            <label>Descripción completa</label>
                            <textarea
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                rows={3}
                                placeholder="Descripción detallada del producto..."
                            />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Precio (COP) *</label>
                                <input
                                    name="price"
                                    type="number"
                                    min="0"
                                    step="100"
                                    value={form.price}
                                    onChange={handleChange}
                                    placeholder="0"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Stock *</label>
                                <input
                                    name="stock"
                                    type="number"
                                    min="0"
                                    value={form.stock}
                                    onChange={handleChange}
                                    placeholder="0"
                                    required
                                />
                            </div>
                        </div>

                        <div className="pm-form-actions">
                            <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                                Cancelar
                            </button>
                            <button type="submit" className="btn btn-primary" disabled={saving}>
                                {saving ? 'Guardando...' : editingId ? '💾 Guardar cambios' : '➕ Crear producto'}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Search */}
            {!showForm && (
                <div className="pm-search-bar">
                    <input
                        type="text"
                        className="search-input"
                        placeholder="🔍 Buscar por nombre o categoría..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        style={{ maxWidth: '100%' }}
                    />
                </div>
            )}

            {/* Confirm delete modal */}
            {confirmDelete && (
                <div className="pm-modal-overlay">
                    <div className="pm-modal">
                        <h4>⚠️ Eliminar producto</h4>
                        <p>¿Estás seguro de que quieres eliminar <strong>{confirmDelete.name}</strong>? Esta acción no se puede deshacer.</p>
                        <div className="pm-modal-actions">
                            <button className="btn btn-secondary" onClick={() => setConfirmDelete(null)}>Cancelar</button>
                            <button className="btn btn-danger" onClick={() => handleDelete(confirmDelete.id)}>Eliminar</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Products table */}
            {!showForm && (
                filtered.length === 0 ? (
                    <div className="no-products">
                        {search ? `No se encontraron productos para "${search}"` : 'No hay productos registrados aún.'}
                    </div>
                ) : (
                    <div className="admin-section">
                        <div className="table-responsive">
                            <table className="admin-table pm-table">
                                <thead>
                                    <tr>
                                        <th>Imagen</th>
                                        <th>Nombre</th>
                                        <th>Categoría</th>
                                        <th>Precio</th>
                                        <th>Stock</th>
                                        <th>Acciones</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filtered.map(product => (
                                        <tr key={product.id}>
                                            <td>
                                                <div className="pm-thumb">
                                                    <img
                                                        src={product.image || PLACEHOLDER_IMG}
                                                        alt={product.name}
                                                        onError={e => { e.target.src = PLACEHOLDER_IMG; }}
                                                    />
                                                </div>
                                            </td>
                                            <td>
                                                <span className="pm-product-name">{product.name}</span>
                                                {product.description_corta && (
                                                    <span className="pm-product-desc">{product.description_corta}</span>
                                                )}
                                            </td>
                                            <td>
                                                <span className="product-category">{product.category}</span>
                                            </td>
                                            <td className="pm-price">
                                                ${Number(product.price).toLocaleString('es-CO')}
                                            </td>
                                            <td>
                                                <span className={`pm-stock ${product.stock <= 5 ? 'pm-stock-low' : ''}`}>
                                                    {product.stock}
                                                </span>
                                            </td>
                                            <td>
                                                <div className="actions-cell">
                                                    <button
                                                        className="btn btn-secondary btn-sm"
                                                        onClick={() => handleEdit(product)}
                                                    >
                                                        ✏️ Editar
                                                    </button>
                                                    <button
                                                        className="btn btn-danger btn-sm"
                                                        onClick={() => setConfirmDelete(product)}
                                                    >
                                                        🗑 Eliminar
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )
            )}
        </div>
    );
}
