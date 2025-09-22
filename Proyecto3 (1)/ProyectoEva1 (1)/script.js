const blogPosts = [
    {
        id: 'b01',
        title: 'Caso Curioso #1',
        description: 'Descubre los secretos detrás del pastel Red Velvet y por qué su color rojo intenso ha cautivado a generaciones de amantes de los postres.',
        image: 'https://www.infobae.com/new-resizer/DGoMOTuyK29Gwu_0GG0rzZg4VGk=/arc-anglerfish-arc2-prod-infobae/public/52E6H6YM2NHAHHAR6S7SL47SEM.jpg'
    },
    {
        id: 'b02',
        title: 'Caso Curioso #2',
        description: 'Explora la historia exótica del coco en la repostería y cómo este ingrediente tropical se convirtió en un clásico mundial.',
        image: 'https://www.recetasnestle.com.mx/sites/default/files/srh_recipes/9e21b6963c10fcfc3750a1f2feb8a656.jpg'
    }
];

const defaultProducts = [
    { id: 'p01', name: 'Torta de Chocolate', price: 20000, images: ['https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', 'https://images.pexels.com/photos/140831/pexels-photo-140831.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'], stock: 10, description: 'Un clásico irresistible con bizcocho húmedo de cacao y un rico frosting de chocolate cremoso.' },
    { id: 'p02', name: 'Cupcake de Vainilla', price: 2500, images: ['https://images.pexels.com/photos/1055272/pexels-photo-1055272.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', 'https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'], stock: 30, description: 'Esponjoso y delicado, coronado con un suave merengue suizo que se derrite en tu boca.' },
    { id: 'p03', name: 'Galletas con Chips', price: 5000, images: ['https://i.ytimg.com/vi/hZ9wrNqFULE/maxresdefault.jpg','https://easyways.cl/storage/20180601134846galletas-chips.jpg'], stock: 50, description: 'Crujientes por fuera, suaves por dentro y cargadas con trozos de chocolate. El paquete incluye 6 unidades.' },
    { id: 'p05', name: 'Pastel Red Velvet', price: 22000, images: ['https://www.infobae.com/new-resizer/DGoMOTuyK29Gwu_0GG0rzZg4VGk=/arc-anglerfish-arc2-prod-infobae/public/52E6H6YM2NHAHHAR6S7SL47SEM.jpg','https://www.unileverfoodsolutions.es/dam/global-ufs/mcos/SPAIN/calcmenu/recipes/ES-recipes/general/pastel-red-velvet/main-header.jpg'], stock: 8, description: 'Suave y aterciopelado, cubierto con un glaseado de queso crema que equilibra su sabor.' },
    { id: 'p07', name: 'Pastel de Coco', price: 19000, images: ['https://www.recetasnestle.com.mx/sites/default/files/srh_recipes/9e21b6963c10fcfc3750a1f2feb8a656.jpg', 'https://i0.wp.com/sarasellos.com/wp-content/uploads/2024/07/pastel-coco-relleno-pina-3.jpg?resize=779%2C779&ssl=1'], stock: 12, description: 'Un bizcocho tierno infusionado con leche de coco y cubierto de coco rallado tostado.' },
];
const defaultUsers = [
    { run: '11111111-1', name: 'Ana González', email: 'ana.g@example.com', role: 'Admin', password: '123' },
    { run: '22222222-2', name: 'Carlos Pérez', email: 'carlos.p@example.com', role: 'Vendedor', password: '123' },
];

function initializeData() {
    if (!localStorage.getItem('maisonProducts')) {
        localStorage.setItem('maisonProducts', JSON.stringify(defaultProducts));
    }
    if (!localStorage.getItem('maisonUsers')) {
        localStorage.setItem('maisonUsers', JSON.stringify(defaultUsers));
    }
}
initializeData();

let products = JSON.parse(localStorage.getItem('maisonProducts'));
let users = JSON.parse(localStorage.getItem('maisonUsers'));
let cart = JSON.parse(localStorage.getItem('maisonDuGateauCart')) || [];

function saveProducts() { localStorage.setItem('maisonProducts', JSON.stringify(products)); }
function saveUsers() { localStorage.setItem('maisonUsers', JSON.stringify(users)); }

const regionsAndCommunes = { "Arica y Parinacota": ["Arica"], "Tarapacá": ["Iquique"], "Metropolitana de Santiago": ["Santiago", "Maipú", "Puente Alto"] };

document.addEventListener('DOMContentLoaded', () => {
    const cartModal = document.getElementById('cartModal');
    if (cartModal) {
        updateCartUI();
        const paymentButton = document.getElementById('payment-button');
        if (paymentButton) paymentButton.addEventListener('click', processPayment);
    }
    
    if (document.getElementById('homeProducts')) renderFeaturedProducts();
    if (document.getElementById('allProducts')) renderAllProducts();
    if (document.getElementById('product-detail-container')) renderProductDetails();
    if (document.querySelector('.admin-container')) renderAdminPage();
    
    renderBlogPosts();

    attachFormValidators();
});

function renderBlogPosts() {
    const container = document.getElementById('blogContainer');
    if (!container) return;

    let contentHTML = '';
    blogPosts.forEach(post => {
        contentHTML += `
            <article class="blog-card">
                <div class="blog-card-content">
                    <h3>${post.title}</h3>
                    <p>${post.description}</p>
                    <a href="#" class="btn-outline">Ver Caso</a>
                </div>
                <div class="blog-card-image">
                    <img src="${post.image}" alt="${post.title}">
                </div>
            </article>
        `;
    });

    container.innerHTML = contentHTML;
}

function renderFeaturedProducts() { const grid = document.getElementById('homeProducts'); grid.innerHTML = ''; products.slice(0, 3).forEach(p => grid.innerHTML += createProductCardHTML(p)); }

function renderAllProducts() { const grid = document.getElementById('allProducts'); grid.innerHTML = ''; products.forEach(p => grid.innerHTML += createProductCardHTML(p)); }

function createProductCardHTML(product) {
    return `<a href="detalle-producto.html?id=${product.id}" class="product-card-link"><div class="product-card"><div class="product-image"><img src="${product.images[0]}" alt="${product.name}"></div><div class="product-info"><h3>${product.name}</h3><p class="product-price">$${product.price.toLocaleString('es-CL')}</p><button class="add-to-cart" onclick="event.preventDefault(); addToCart('${product.id}')">Añadir al Carrito</button></div></div></a>`;
}

function renderProductDetails() {
    const container = document.getElementById('product-detail-container');
    const productId = new URLSearchParams(window.location.search).get('id');
    const product = products.find(p => p.id === productId);
    if (product) {
        let indicators = '', slides = '';
        product.images.forEach((imgUrl, i) => { const active = i === 0 ? 'active' : ''; indicators += `<button type="button" data-bs-target="#productCarousel" data-bs-slide-to="${i}" class="${active}"></button>`; slides += `<div class="carousel-item ${active}"><img src="${imgUrl}" class="d-block w-100" alt="..."></div>`; });
        container.innerHTML = `<div class="product-detail-image"><div id="productCarousel" class="carousel slide"><div class="carousel-indicators">${indicators}</div><div class="carousel-inner">${slides}</div><button class="carousel-control-prev" type="button" data-bs-target="#productCarousel" data-bs-slide="prev"><span class="carousel-control-prev-icon"></span></button><button class="carousel-control-next" type="button" data-bs-target="#productCarousel" data-bs-slide="next"><span class="carousel-control-next-icon"></span></button></div></div><div class="product-detail-info"><h1>${product.name}</h1><p class="product-detail-description">${product.description}</p><p class="product-detail-price">$${product.price.toLocaleString('es-CL')}</p><button class="btn" onclick="addToCart('${product.id}')">Añadir al Carrito</button></div>`;
    } else {
        container.innerHTML = '<h2>Producto no encontrado</h2>';
    }
}

function renderAdminPage() {
    renderAdminProducts();
    renderAdminUsers();
    document.getElementById('adminProductForm')?.addEventListener('submit', handleAdminFormSubmit);
    document.getElementById('adminUserForm')?.addEventListener('submit', handleAdminUserFormSubmit);
}

function showAdminSection(sectionName) {
    document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));
    document.getElementById(`admin-section-${sectionName}`)?.classList.add('active');
    document.querySelectorAll('.admin-nav-link').forEach(l => l.classList.remove('active'));
    document.querySelector(`.admin-nav-link[onclick="showAdminSection('${sectionName}')"]`)?.classList.add('active');
}

function renderAdminProducts() { const tableBody = document.getElementById('adminProductsTableBody'); if (!tableBody) return; tableBody.innerHTML = ''; products.forEach(p => { tableBody.innerHTML += `<tr><td>${p.id}</td><td><img src="${p.images[0]}" width="50" height="50" style="object-fit:cover; border-radius: 5px;"></td><td>${p.name}</td><td>$${p.price.toLocaleString('es-CL')}</td><td>${p.stock}</td><td class="actions-cell"><button class="btn-edit" onclick="editProduct('${p.id}')">Editar</button><button class="btn-delete" onclick="deleteProduct('${p.id}')">Eliminar</button></td></tr>`; }); }
function openAdminModal(productId = null) { const modal = document.getElementById('adminProductModal'), form = document.getElementById('adminProductForm'), title = document.getElementById('adminModalTitle'), idInput = document.getElementById('adminProductId'); form.reset(); idInput.value = ''; if (productId) { const product = products.find(p => p.id === productId); if (product) { title.textContent = 'Editar Producto'; idInput.value = product.id; document.getElementById('adminProductName').value = product.name; document.getElementById('adminProductPrice').value = product.price; document.getElementById('adminProductImage').value = product.images.join(', '); document.getElementById('adminProductStock').value = product.stock; document.getElementById('adminProductDescription').value = product.description; } } else { title.textContent = 'Agregar Nuevo Producto'; } modal.style.display = 'block'; }
function closeAdminModal() { document.getElementById('adminProductModal').style.display = 'none'; }
function editProduct(productId) { openAdminModal(productId); }
function deleteProduct(productId) { if (confirm('¿Estás seguro?')) { products = products.filter(p => p.id !== productId); saveProducts(); renderAdminProducts(); } }
function handleAdminFormSubmit(event) { event.preventDefault(); const productId = document.getElementById('adminProductId').value; const imagesValue = document.getElementById('adminProductImage').value; const productData = { name: document.getElementById('adminProductName').value, price: parseInt(document.getElementById('adminProductPrice').value), images: imagesValue.split(',').map(url => url.trim()), stock: parseInt(document.getElementById('adminProductStock').value), description: document.getElementById('adminProductDescription').value }; if (productId) { const index = products.findIndex(p => p.id === productId); if (index !== -1) products[index] = { ...products[index], ...productData }; } else { products.push({ id: 'p' + Date.now(), ...productData }); } saveProducts(); renderAdminProducts(); closeAdminModal(); }

function renderAdminUsers() { const tableBody = document.getElementById('adminUsersTableBody'); if (!tableBody) return; tableBody.innerHTML = ''; users.forEach(u => { tableBody.innerHTML += `<tr><td>${u.run}</td><td>${u.name}</td><td>${u.email}</td><td>${u.role}</td><td class="actions-cell"><button class="btn-edit" onclick="editUser('${u.run}')">Editar</button><button class="btn-delete" onclick="deleteUser('${u.run}')">Eliminar</button></td></tr>`; }); }
function openAdminUserModal(userRun = null) { const modal = document.getElementById('adminUserModal'), form = document.getElementById('adminUserForm'), title = document.getElementById('adminUserModalTitle'), runInput = document.getElementById('adminUserRun'); form.reset(); runInput.value = ''; runInput.readOnly = false; if (userRun) { const user = users.find(u => u.run === userRun); if (user) { title.textContent = 'Editar Usuario'; runInput.value = user.run; document.getElementById('adminUserName').value = user.name; document.getElementById('adminUserEmail').value = user.email; document.getElementById('adminUserPassword').value = user.password; document.getElementById('adminUserRole').value = user.role; runInput.readOnly = true; } } else { title.textContent = 'Nuevo Usuario'; } modal.style.display = 'block'; }
function closeAdminUserModal() { document.getElementById('adminUserModal').style.display = 'none'; }
function editUser(userRun) { openAdminUserModal(userRun); }
function deleteUser(userRun) { if (confirm('¿Estás seguro?')) { users = users.filter(u => u.run !== userRun); saveUsers(); renderAdminUsers(); } }
function handleAdminUserFormSubmit(event) { event.preventDefault(); let userRun = document.getElementById('adminUserRun').value.trim(); const userData = { name: document.getElementById('adminUserName').value, email: document.getElementById('adminUserEmail').value, password: document.getElementById('adminUserPassword').value, role: document.getElementById('adminUserRole').value }; const isEditing = !!users.find(u => u.run === userRun); if (isEditing) { const index = users.findIndex(u => u.run === userRun); if (index !== -1) users[index] = { ...users[index], ...userData }; } else { if (userRun && !users.find(u => u.run === userRun)) { users.push({ run: userRun, ...userData }); } else { alert("RUN inválido o ya existente."); return; } } saveUsers(); renderAdminUsers(); closeAdminUserModal(); }

function openCart() { document.getElementById('cartModal').style.display = 'block'; }
function closeCart() { document.getElementById('cartModal').style.display = 'none'; }
function addToCart(productId) { const p = cart.find(item => item.id === productId); p ? p.quantity++ : cart.push({ id: productId, quantity: 1 }); updateCartUI(); alert('¡Producto añadido!'); }
function updateQuantity(productId, newQuantity) { const p = cart.find(item => item.id === productId); if (p) { newQuantity > 0 ? p.quantity = newQuantity : cart = cart.filter(item => item.id !== productId); } updateCartUI(); }
function updateCartUI() { localStorage.setItem('maisonDuGateauCart', JSON.stringify(cart)); const cartCount = document.getElementById('cartCount'); if (cartCount) cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0); const cartContainer = document.getElementById('cartItemsContainer'), cartTotalEl = document.getElementById('cartTotal'); if (!cartContainer) return; let total = 0; if (cart.length === 0) { cartContainer.innerHTML = '<p class="cart-empty-message">Tu carrito está vacío.</p>'; cartTotalEl.textContent = '$0'; return; } cartContainer.innerHTML = ''; cart.forEach(item => { const pData = products.find(p => p.id === item.id); if (pData) { total += pData.price * item.quantity; cartContainer.innerHTML += `<div class="cart-item"><img src="${pData.images[0]}" alt="${pData.name}" width="50" height="50" style="object-fit:cover; border-radius:5px;"><div class="cart-item-info"><h4>${pData.name}</h4><p>$${pData.price.toLocaleString('es-CL')}</p></div><div class="cart-item-actions"><button onclick="updateQuantity('${item.id}', ${item.quantity - 1})">-</button><span>${item.quantity}</span><button onclick="updateQuantity('${item.id}', ${item.quantity + 1})">+</button></div></div>`; } }); cartTotalEl.textContent = `$${total.toLocaleString('es-CL')}`; }
function processPayment() { if (cart.length === 0) { alert('Tu carrito está vacío.'); return; } alert('¡Pago realizado!'); cart = []; updateCartUI(); closeCart(); }

function validateField(inputId, errorId, rules) { const input = document.getElementById(inputId), error = document.getElementById(errorId), value = input.value.trim(); for (const rule of rules) { if (!rule.check(value)) { error.textContent = rule.msg; input.classList.add('input-error'); return false; } } error.textContent = ''; input.classList.remove('input-error'); return true; }

function attachFormValidators() {
    if (document.getElementById('loginForm')) {
        document.getElementById('loginForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('loginCorreo');
            const passwordInput = document.getElementById('loginContrasena');
            
            if (validateLoginForm()) {
                const email = emailInput.value.trim().toLowerCase();
                const password = passwordInput.value.trim();

                if (email === 'administrador@admin.cl' && password === 'admin') {
                    window.location.href = 'admin.html';
                } else {
                    alert('¡Login exitoso!');
                    e.target.reset();
                }
            }
        });
    }
    if (document.getElementById('contactoForm')) {
        document.getElementById('contactoForm').addEventListener('submit', (e) => {
            e.preventDefault();
            if (validateContactForm()) {
                alert('¡Mensaje enviado!');
                e.target.reset();
            }
        });
    }
    if (document.getElementById('registroForm')) {
        populateRegions();
        document.getElementById('registroForm').addEventListener('submit', (e) => {
            e.preventDefault();
            if (validateRegisterForm()) alert('¡Registro completado!');
        });
    }
}

function validateLoginForm() {
    let isValid = true;
    isValid &= validateField('loginCorreo', 'loginCorreoError', [
        { check: val => val !== '', msg: 'El correo es obligatorio.' },
        { check: val => /\S+@\S+\.\S+/.test(val), msg: 'Formato de correo incorrecto | @duocuc.cl, @profesor.duoc.cl, @gmail.com.' }
    ]);
    isValid &= validateField('loginContrasena', 'loginContrasenaError', [
        { check: val => val !== '', msg: 'La contraseña es obligatoria.' }
    ]);
    return isValid;
}

function validateContactForm() { let isValid = true; isValid &= validateField('contactoNombre', 'contactoNombreError', [{ check: val => val !== '', msg: 'El nombre es obligatorio.' }]); isValid &= validateField('contactoCorreo', 'contactoCorreoError', [ { check: val => val !== '', msg: 'El correo es obligatorio.' }, { check: val => /\S+@\S+\.\S+/.test(val), msg: 'Formato de correo incorrecto.' } ]); isValid &= validateField('contactoComentario', 'contactoComentarioError', [{ check: val => val !== '', msg: 'El comentario es obligatorio.' }]); return isValid; }
function validateRegisterForm() { let isValid = true; return isValid; }
function populateRegions() { const regionSelect = document.getElementById('regRegion'); if (!regionSelect) return; regionSelect.innerHTML = '<option value="">Seleccione una región</option>'; for (const region in regionsAndCommunes) { regionSelect.innerHTML += `<option value="${region}">${region}</option>`; } regionSelect.addEventListener('change', populateCommunes); }
function populateCommunes() { const regionSelect = document.getElementById('regRegion'), communeSelect = document.getElementById('regComuna'); if (!regionSelect || !communeSelect) return; const selectedRegion = regionSelect.value; communeSelect.innerHTML = '<option value="">Seleccione una comuna</option>'; if (selectedRegion && regionsAndCommunes[selectedRegion]) { regionsAndCommunes[selectedRegion].forEach(commune => { communeSelect.innerHTML += `<option value="${commune}">${commune}</option>`; }); } }