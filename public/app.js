// Configuración
const API_BASE = '/api';

// Elementos del DOM
const serverStatus = document.getElementById('serverStatus');
const usersList = document.getElementById('usersList');
const responseArea = document.getElementById('responseArea');

// Función para mostrar respuestas
function showResponse(message, isError = false) {
    responseArea.innerHTML = message;
    responseArea.className = `response-area ${isError ? 'error' : 'success'}`;
    console.log(isError ? '❌ Error:' : '✅ Success:', message);
}

// Función para formatear JSON
function formatJSON(obj) {
    return JSON.stringify(obj, null, 2);
}

// 1. Probar conexión con el servidor
async function testServer() {
    try {
        const response = await fetch(`${API_BASE}/test`);
        const data = await response.json();
        
        serverStatus.innerHTML = `
            <div class="success-message">
                <strong>✅ Conexión exitosa</strong>
                <p>${data.message}</p>
                <small>Servidor: ${data.timestamp}</small>
            </div>
        `;
        
        showResponse(`<pre>${formatJSON(data)}</pre>`);
    } catch (error) {
        serverStatus.innerHTML = `
            <div class="error-message">
                <strong>❌ Error de conexión</strong>
                <p>No se pudo conectar al servidor</p>
            </div>
        `;
        showResponse(`Error: ${error.message}`, true);
    }
}

// 2. Obtener todos los usuarios
async function getAllUsers() {
    try {
        const response = await fetch(`${API_BASE}/users`);
        const data = await response.json();
        
        if (data.status === 'success') {
            usersList.innerHTML = `
                <h3>Usuarios encontrados: ${data.count}</h3>
                ${data.data.map(user => `
                    <div class="user-card">
                        <strong>ID: ${user.id}</strong>
                        <p>Nombre: ${user.name}</p>
                        <p>Edad: ${user.age}</p>
                        <p>Email: ${user.email}</p>
                    </div>
                `).join('')}
            `;
            showResponse(`<pre>${formatJSON(data)}</pre>`);
        } else {
            throw new Error(data.message);
        }
    } catch (error) {
        showResponse(`Error al obtener usuarios: ${error.message}`, true);
    }
}

// 3. Obtener usuario por ID
async function getUserById() {
    const userId = document.getElementById('getUserId').value;
    
    if (!userId) {
        showResponse('Por favor, ingresa un ID válido', true);
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE}/users/${userId}`);
        const data = await response.json();
        
        if (data.status === 'success') {
            usersList.innerHTML = `
                <div class="user-card">
                    <strong>ID: ${data.data.id}</strong>
                    <p>Nombre: ${data.data.name}</p>
                    <p>Edad: ${data.data.age}</p>
                    <p>Email: ${data.data.email}</p>
                </div>
            `;
            showResponse(`<pre>${formatJSON(data)}</pre>`);
        } else {
            throw new Error(data.message);
        }
    } catch (error) {
        showResponse(`Error: ${error.message}`, true);
    }
}

// 4. Crear nuevo usuario
async function createUser() {
    const name = document.getElementById('newUserName').value;
    const age = document.getElementById('newUserAge').value;
    const email = document.getElementById('newUserEmail').value;
    
    if (!name || !age || !email) {
        showResponse('Por favor, completa todos los campos', true);
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE}/users`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, age, email })
        });
        
        const data = await response.json();
        
        if (data.status === 'success') {
            // Limpiar formulario
            document.getElementById('newUserName').value = '';
            document.getElementById('newUserAge').value = '';
            document.getElementById('newUserEmail').value = '';
            
            showResponse(`<pre>${formatJSON(data)}</pre>`);
        } else {
            throw new Error(data.message);
        }
    } catch (error) {
        showResponse(`Error al crear usuario: ${error.message}`, true);
    }
}

// 5. Actualizar usuario
async function updateUser() {
    const id = document.getElementById('updateUserId').value;
    const name = document.getElementById('updateUserName').value;
    const age = document.getElementById('updateUserAge').value;
    const email = document.getElementById('updateUserEmail').value;
    
    if (!id) {
        showResponse('Por favor, ingresa el ID del usuario', true);
        return;
    }
    
    if (!name && !age && !email) {
        showResponse('Por favor, ingresa al menos un campo para actualizar', true);
        return;
    }
    
    try {
        const updateData = {};
        if (name) updateData.name = name;
        if (age) updateData.age = age;
        if (email) updateData.email = email;
        
        const response = await fetch(`${API_BASE}/users/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updateData)
        });
        
        const data = await response.json();
        
        if (data.status === 'success') {
            // Limpiar formulario
            document.getElementById('updateUserId').value = '';
            document.getElementById('updateUserName').value = '';
            document.getElementById('updateUserAge').value = '';
            document.getElementById('updateUserEmail').value = '';
            
            showResponse(`<pre>${formatJSON(data)}</pre>`);
        } else {
            throw new Error(data.message);
        }
    } catch (error) {
        showResponse(`Error al actualizar usuario: ${error.message}`, true);
    }
}

// 6. Eliminar usuario
async function deleteUser() {
    const userId = document.getElementById('deleteUserId').value;
    
    if (!userId) {
        showResponse('Por favor, ingresa el ID del usuario a eliminar', true);
        return;
    }
    
    if (!confirm(`¿Estás seguro de que quieres eliminar al usuario con ID ${userId}?`)) {
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE}/users/${userId}`, {
            method: 'DELETE'
        });
        
        const data = await response.json();
        
        if (data.status === 'success') {
            document.getElementById('deleteUserId').value = '';
            showResponse(`<pre>${formatJSON(data)}</pre>`);
        } else {
            throw new Error(data.message);
        }
    } catch (error) {
        showResponse(`Error al eliminar usuario: ${error.message}`, true);
    }
}

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ Interfaz de Gestión de Usuarios cargada');
    testServer(); // Probar conexión al cargar la página
});