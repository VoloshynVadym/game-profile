const themeToggleBtn = document.getElementById('theme-toggle');
const toggleIcon = themeToggleBtn.querySelector('.toggle-icon');
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') { document.body.setAttribute('data-theme', 'light'); toggleIcon.textContent = '🌙'; }

themeToggleBtn.addEventListener('click', () => {
    const current = document.body.getAttribute('data-theme');
    if (current === 'light') {
        document.body.removeAttribute('data-theme');
        localStorage.setItem('theme', 'dark');
        toggleIcon.textContent = '☀️';
    } else {
        document.body.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
        toggleIcon.textContent = '🌙';
    }
});

const STORAGE_KEY = 'ksu_equipped_items';
const OWNED_KEY = 'ksu_owned_items';

const defaultOwned = [
    { id: 'default-bg', name: 'Стандартний фон', category: 'bg', value: null, image: '<div style="width:100%;height:100%;background:#0d0d0d;display:flex;align-items:center;justify-content:center;font-size:12px;color:#888;">Відсутній</div>' },
    { id: 'default-frame', name: 'Без рамки', category: 'frame', value: null, image: '<div style="width:100%;height:100%;border:2px dashed #333;display:flex;align-items:center;justify-content:center;font-size:12px;color:#888;">Немає</div>' },
    { id: 'twilight-gradient', name: 'Сутінки', category: 'bg', value: 'linear-gradient(135deg, #667eea, #764ba2)', image: '<div style="width:100%;height:100%;background:linear-gradient(135deg, #667eea, #764ba2)"></div>' },
    { id: 'morning-sky', name: 'Ранкове Небо', category: 'bg', value: 'linear-gradient(120deg, #a1c4fd 0%, #c2e9fb 100%)', image: '<div style="width:100%;height:100%;background:linear-gradient(120deg, #a1c4fd 0%, #c2e9fb 100%)"></div>' },
    { id: 'peach-dawn', name: 'Персиковий Світанок', category: 'bg', value: 'linear-gradient(120deg, #fccb90 0%, #d57eeb 100%)', image: '<div style="width:100%;height:100%;background:linear-gradient(120deg, #fccb90 0%, #d57eeb 100%)"></div>' },
    { id: 'northern-lights-light', name: 'Північне Сяйво (Light)', category: 'bg', value: 'linear-gradient(120deg, #e0c3fc 0%, #8ec5fc 100%)', image: '<div style="width:100%;height:100%;background:linear-gradient(120deg, #e0c3fc 0%, #8ec5fc 100%)"></div>' },
    { id: 'night-owl', name: 'Нічна сова', category: 'badge', value: '🦉', image: '🦉' }
];

let ownedItems = JSON.parse(localStorage.getItem(OWNED_KEY)) || [];
defaultOwned.forEach(def => {
    if (!ownedItems.some(item => item.id === def.id)) {
        ownedItems.push(def);
    }
});
localStorage.setItem(OWNED_KEY, JSON.stringify(ownedItems));

let equippedItems = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {
    frame: 'https://png.pngtree.com/png-clipart/20210817/ourlarge/pngtree-bright-cyber-circle-frame-png-image_3799226.jpg',
    bg: 'linear-gradient(135deg, #667eea, #764ba2)',
    badge: '🎓'
};

const grid = document.getElementById('inventory-grid');
const tabs = document.querySelectorAll('.category-tab');

function renderInventory(category = 'all') {
    grid.innerHTML = '';

    const filtered = ownedItems.filter(item => category === 'all' || item.category === category);

    filtered.forEach(item => {
        const isEquipped = equippedItems[item.category] === item.value;
        const card = document.createElement('div');
        card.className = `inv-card ${isEquipped ? 'equipped' : ''}`;
        card.dataset.category = item.category;
        card.dataset.value = item.value;

        card.innerHTML = `
            <div class="equipped-badge">ЕКІПІРОВАНО</div>
            <div class="inv-image">${item.image}</div>
            <div class="inv-name">${item.name}</div>
            <div class="inv-type">${getCategoryLabel(item.category)}</div>
            <button class="btn-equip">${isEquipped ? 'Зняти' : 'Вдягнути'}</button>
        `;

        card.querySelector('.btn-equip').addEventListener('click', () => toggleEquip(item));
        grid.appendChild(card);
    });
}

function getCategoryLabel(cat) {
    const labels = { frame: 'Рамка', bg: 'Фон', badge: 'Значок', effect: 'Ефект' };
    return labels[cat] || cat;
}

function toggleEquip(item) {
    const isCurrentlyEquipped = equippedItems[item.category] === item.value;

    if (isCurrentlyEquipped) {
        equippedItems[item.category] = null;
    } else {
        equippedItems[item.category] = item.value;
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(equippedItems));
    renderInventory(document.querySelector('.category-tab.active').dataset.category);
}

document.getElementById('reset-theme-btn').addEventListener('click', () => {
    equippedItems = {
        frame: null,
        bg: null,
        badge: '🎓'
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(equippedItems));
    renderInventory(document.querySelector('.category-tab.active').dataset.category);
});

renderInventory();

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        renderInventory(tab.dataset.category);
    });
});
