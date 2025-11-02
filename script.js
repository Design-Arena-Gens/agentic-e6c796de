let itemCount = 0;
let items = [];

// Initialize with one item
document.addEventListener('DOMContentLoaded', () => {
    addNewItem();
});

function addNewItem() {
    itemCount++;
    const item = {
        id: itemCount,
        description: '',
        quantity: 1,
        price: 0,
        discount: 0,
        subtotal: 0
    };
    items.push(item);

    renderItems();
    updateSummary();
}

function deleteItem(id) {
    if (items.length === 1) {
        alert('Debe mantener al menos un item');
        return;
    }

    items = items.filter(item => item.id !== id);
    renderItems();
    updateSummary();
}

function updateItem(id, field, value) {
    const item = items.find(i => i.id === id);
    if (!item) return;

    item[field] = value;

    // Calculate subtotal
    const subtotal = (item.quantity * item.price) * (1 - item.discount / 100);
    item.subtotal = subtotal;

    // Update subtotal display
    const subtotalElements = document.querySelectorAll(`[data-item-id="${id}"] .item-subtotal`);
    subtotalElements.forEach(el => {
        el.textContent = formatCurrency(subtotal);
    });

    updateSummary();
}

function formatCurrency(value) {
    return new Intl.NumberFormat('es-ES', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2
    }).format(value || 0);
}

function renderItems() {
    const desktopContainer = document.getElementById('itemsContainer');
    const mobileContainer = document.getElementById('itemsContainerMobile');

    if (items.length === 0) {
        const emptyState = `
            <div class="empty-state">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <h3>No hay items</h3>
                <p>Agregue su primer item para comenzar</p>
            </div>
        `;
        desktopContainer.innerHTML = emptyState;
        mobileContainer.innerHTML = emptyState;
        return;
    }

    // Render desktop view
    desktopContainer.innerHTML = items.map(item => `
        <div class="item-row-wrapper" data-item-id="${item.id}">
            <div class="item-row">
                <input
                    type="number"
                    class="item-num"
                    value="${item.id}"
                    disabled
                >
                <textarea
                    class="item-desc"
                    placeholder="Ej: Mantenimiento de estructuras metálicas con pintura anticorrosiva"
                    oninput="updateItem(${item.id}, 'description', this.value)"
                    rows="1"
                >${item.description}</textarea>
                <input
                    type="number"
                    class="item-qty"
                    value="${item.quantity}"
                    min="1"
                    oninput="updateItem(${item.id}, 'quantity', parseFloat(this.value) || 1)"
                >
                <input
                    type="number"
                    class="item-price"
                    value="${item.price}"
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    oninput="updateItem(${item.id}, 'price', parseFloat(this.value) || 0)"
                >
                <input
                    type="number"
                    class="item-disc"
                    value="${item.discount}"
                    min="0"
                    max="100"
                    step="0.1"
                    oninput="updateItem(${item.id}, 'discount', parseFloat(this.value) || 0)"
                >
                <div class="item-subtotal">${formatCurrency(item.subtotal)}</div>
                <button class="btn-delete" onclick="deleteItem(${item.id})">Eliminar</button>
            </div>
        </div>
    `).join('');

    // Render mobile view
    mobileContainer.innerHTML = items.map(item => `
        <div class="item-card" data-item-id="${item.id}">
            <div class="item-card-header">
                <div class="item-card-number">LÍNEA ${item.id}</div>
                <button class="btn-delete" onclick="deleteItem(${item.id})">Eliminar</button>
            </div>

            <div class="item-card-field">
                <label class="item-card-label">Descripción</label>
                <textarea
                    placeholder="Ej: Mantenimiento de estructuras metálicas con pintura anticorrosiva"
                    oninput="updateItem(${item.id}, 'description', this.value)"
                >${item.description}</textarea>
            </div>

            <div class="item-card-row">
                <div class="item-card-field">
                    <label class="item-card-label">Cantidad</label>
                    <input
                        type="number"
                        value="${item.quantity}"
                        min="1"
                        oninput="updateItem(${item.id}, 'quantity', parseFloat(this.value) || 1)"
                    >
                </div>
                <div class="item-card-field">
                    <label class="item-card-label">Precio Unit.</label>
                    <input
                        type="number"
                        value="${item.price}"
                        min="0"
                        step="0.01"
                        placeholder="0.00"
                        oninput="updateItem(${item.id}, 'price', parseFloat(this.value) || 0)"
                    >
                </div>
            </div>

            <div class="item-card-field">
                <label class="item-card-label">Descuento %</label>
                <input
                    type="number"
                    value="${item.discount}"
                    min="0"
                    max="100"
                    step="0.1"
                    oninput="updateItem(${item.id}, 'discount', parseFloat(this.value) || 0)"
                >
            </div>

            <div class="item-card-subtotal">
                <div class="item-card-subtotal-label">Subtotal</div>
                <div class="item-card-subtotal-value item-subtotal">${formatCurrency(item.subtotal)}</div>
            </div>
        </div>
    `).join('');
}

function updateSummary() {
    const totalItems = items.length;
    const subtotal = items.reduce((sum, item) => sum + item.subtotal, 0);
    const total = subtotal;

    document.getElementById('totalItems').textContent = totalItems;
    document.getElementById('subtotalAmount').textContent = formatCurrency(subtotal);
    document.getElementById('totalAmount').textContent = formatCurrency(total);
}

// Auto-resize textareas
document.addEventListener('input', (e) => {
    if (e.target.tagName === 'TEXTAREA') {
        e.target.style.height = 'auto';
        e.target.style.height = e.target.scrollHeight + 'px';
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Enter to add new item
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        addNewItem();
    }
});
