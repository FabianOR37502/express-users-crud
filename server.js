const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.static('public'));
app.use(express.json());

// Datos de ejemplo (simulando una base de datos)
let users = [
    { id: 1, name: 'Juan Pérez', age: 30, email: 'juan@example.com' },
    { id: 2, name: 'María García', age: 25, email: 'maria@example.com' }
];

// Ruta de prueba
app.get('/api/test', (req, res) => {
    res.json({ 
        status: 'success', 
        message: '✅ Servidor funcionando correctamente',
        timestamp: new Date().toISOString()
    });
});

// Obtener todos los usuarios
app.get('/api/users', (req, res) => {
    res.json({
        status: 'success',
        data: users,
        count: users.length
    });
});

// Obtener usuario por ID
app.get('/api/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const user = users.find(u => u.id === id);
    
    if (!user) {
        return res.status(404).json({
            status: 'error',
            message: 'Usuario no encontrado'
        });
    }
    
    res.json({
        status: 'success',
        data: user
    });
});

// Crear nuevo usuario
app.post('/api/users', (req, res) => {
    const { name, age, email } = req.body;
    
    if (!name || !age || !email) {
        return res.status(400).json({
            status: 'error',
            message: 'Nombre, edad y email son requeridos'
        });
    }
    
    const newUser = {
        id: users.length + 1,
        name,
        age: parseInt(age),
        email
    };
    
    users.push(newUser);
    
    res.status(201).json({
        status: 'success',
        message: 'Usuario creado exitosamente',
        data: newUser
    });
});

// Actualizar usuario
app.put('/api/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const userIndex = users.findIndex(u => u.id === id);
    
    if (userIndex === -1) {
        return res.status(404).json({
            status: 'error',
            message: 'Usuario no encontrado'
        });
    }
    
    const { name, age, email } = req.body;
    
    // Actualizar solo los campos proporcionados
    if (name) users[userIndex].name = name;
    if (age) users[userIndex].age = parseInt(age);
    if (email) users[userIndex].email = email;
    
    res.json({
        status: 'success',
        message: 'Usuario actualizado exitosamente',
        data: users[userIndex]
    });
});

// Eliminar usuario
app.delete('/api/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const userIndex = users.findIndex(u => u.id === id);
    
    if (userIndex === -1) {
        return res.status(404).json({
            status: 'error',
            message: 'Usuario no encontrado'
        });
    }
    
    const deletedUser = users.splice(userIndex, 1)[0];
    
    res.json({
        status: 'success',
        message: 'Usuario eliminado exitosamente',
        data: deletedUser
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor Express funcionando en: http://localhost:${PORT}`);
});