export function formatCurrency(amount) {
    return `$${amount.toLocaleString('es-CO')}`;
}

export function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('es-CO', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

export function getStatusColor(status) {
    const colors = {
        'Pendiente': 'status-pending',
        'Aprobado': 'status-approved',
        'Rechazado': 'status-rejected',
        'Enviado': 'status-sent',
        'Entregado': 'status-delivered'
    };
    return colors[status] || '';
}