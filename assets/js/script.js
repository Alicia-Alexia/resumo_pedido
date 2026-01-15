const orderData = {
    orderId: "ORD-9821",
    status: "pending",
    customer: {
        id: 101,
        fullName: "Alicia Alexia",
        email: "alicia.alexia@dev.com",
        preferences: { theme: "dark", notifications: true }
    },
    items: [
        { id: 1, product: "MacBook Pro M3", price: 12000.00, quantity: 1 },
        { id: 2, product: "Suporte Ergonômico", price: 150.00, quantity: 1 },
        { id: 3, product: "Teclado Mecânico Keychron", price: 850.00, quantity: 1 },
        { id: 4, product: "Monitor UltraWide 34'", price: 3200.00, quantity: 1 }
    ],
    shippingAddress: {
        street: "Rua. A",
        number: 1000,
        complement: "Apto 42",
        city: "Caucaia",
        state: "CE",
        zip: "12345-100"
    }
};

function renderOrderSummary(order) {
    const { fullName, email } = order.customer;
    const { street, number, city, state } = order.shippingAddress;
    const [firstItem] = order.items; 
    const [lastItem] = [...order.items].reverse();
    const clientInfoEl = document.getElementById('client-info');
    clientInfoEl.innerHTML = `
        <p class="font-semibold text-lg text-slate-800">${fullName}</p>
        <p class="text-sm text-slate-500 flex items-center gap-1">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
            ${email}
        </p>
    `;
    const itemsListEl = document.getElementById('items-list');
    const formatMoney = (value) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

    itemsListEl.innerHTML = `
        <li class="flex justify-between items-center bg-slate-50 p-3 rounded border border-slate-100">
            <span class="font-medium text-slate-700">1. ${firstItem.product}</span>
            <span class="font-bold text-indigo-600">${formatMoney(firstItem.price)}</span>
        </li>
        <li class="flex justify-between items-center bg-slate-50 p-3 rounded border border-slate-100 opacity-75">
            <span class="font-medium text-slate-700">... ${lastItem.product}</span>
            <span class="font-bold text-indigo-600">${formatMoney(lastItem.price)}</span>
        </li>
    `;

    const addressEl = document.getElementById('address-info');
    addressEl.querySelector('span').textContent = `${street}, ${number} - ${city}/${state}`;
    const btn = document.getElementById('btn-confirm');
    const newBtn = btn.cloneNode(true);
    btn.parentNode.replaceChild(newBtn, btn);
    
    const activeBtn = document.getElementById('btn-confirm');
    const activeBtnText = document.getElementById('btn-text');
    const activeBtnIcon = document.getElementById('btn-icon');

    activeBtn.addEventListener('click', () => {
        activeBtn.disabled = true;
        activeBtnText.textContent = "Processando...";
        activeBtnIcon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />`;
        activeBtnIcon.classList.add('animate-spin');

        setTimeout(() => {
            activeBtnIcon.classList.remove('animate-spin');
            activeBtn.classList.remove('bg-indigo-600', 'hover:bg-indigo-700');
            activeBtn.classList.add('bg-green-500', 'hover:bg-green-600');
            
            activeBtnText.textContent = "Pedido Confirmado!";
            activeBtnIcon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />`;

            setTimeout(() => {
                alert(`Sucesso! O comprovante foi enviado para: ${email}`);
                console.log(`Pedido ${order.orderId} processado para ${fullName}.`);
            }, 100);

        }, 1500);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        renderOrderSummary(orderData);
    }, 800);
});