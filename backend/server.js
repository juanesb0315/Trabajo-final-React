const jsonServer = require('json-server');
const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();
const cors = require('cors');

server.use(cors());
server.use(jsonServer.bodyParser);

// Custom authentication routes
server.post('/api/auth/register', (req, res) => {
    const { name, email, password, phone, address } = req.body;
    const db = router.db;
    const users = db.get('users').value();

    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
        return res.status(400).json({ error: 'El email ya está registrado' });
    }

    const newUser = {
        id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
        name,
        email,
        password,
        role: 'client',
        phone: phone || '',
        address: address || ''
    };

    db.get('users').push(newUser).write();

    const token = Buffer.from(JSON.stringify({ id: newUser.id, email: newUser.email, role: newUser.role })).toString('base64');
    res.status(201).json({
        token,
        user: { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role }
    });
});

server.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    const db = router.db;
    const users = db.get('users').value();

    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
        return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    const token = Buffer.from(JSON.stringify({ id: user.id, email: user.email, role: user.role })).toString('base64');
    res.json({
        token,
        user: { id: user.id, name: user.name, email: user.email, role: user.role }
    });
});

server.post('/api/auth/register-admin', (req, res) => {
    const { name, email, password, phone, address } = req.body;
    const db = router.db;
    const users = db.get('users').value();

    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
        return res.status(400).json({ error: 'El email ya está registrado' });
    }

    const newUser = {
        id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
        name,
        email,
        password,
        role: 'admin',
        phone: phone || '',
        address: address || ''
    };

    db.get('users').push(newUser).write();
    res.status(201).json({ message: 'Administrador creado exitosamente', user: newUser });
});

// Custom routes for orders
server.post('/api/orders', (req, res) => {
    const { userId, userName, items, total } = req.body;
    const db = router.db;
    const orders = db.get('orders').value();

    const newOrder = {
        id: orders.length > 0 ? Math.max(...orders.map(o => o.id)) + 1 : 1,
        userId,
        userName,
        items,
        total,
        status: 'Pendiente',
        date: new Date().toISOString()
    };

    db.get('orders').push(newOrder).write();
    res.status(201).json(newOrder);
});

server.get('/api/orders/user', (req, res) => {
    const userId = parseInt(req.query.userId);
    const db = router.db;
    const orders = db.get('orders').filter(o => o.userId === userId).value();
    res.json(orders);
});

server.put('/api/orders/:id/status', (req, res) => {
    const id = parseInt(req.params.id);
    const { status } = req.body;
    const db = router.db;

    const order = db.get('orders').find({ id }).value();
    if (!order) {
        return res.status(404).json({ error: 'Pedido no encontrado' });
    }

    db.get('orders').find({ id }).assign({ status }).write();
    res.json({ message: 'Estado actualizado', order: db.get('orders').find({ id }).value() });
});

// Use /api prefix for json-server routes
server.use('/api', router);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
    console.log(`API disponible en http://localhost:${PORT}/api`);
});