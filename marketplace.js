
const themeToggleBtn = document.getElementById('theme-toggle');
const toggleIcon = themeToggleBtn.querySelector('.toggle-icon');


const savedTheme = localStorage.getItem('theme');
const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme === 'light' || (!savedTheme && !systemPrefersDark)) {
    document.body.setAttribute('data-theme', 'light');
    toggleIcon.textContent = '🌙';
}

themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.body.getAttribute('data-theme');

    if (currentTheme === 'light') {
        document.body.removeAttribute('data-theme');
        toggleIcon.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    } else {
        document.body.setAttribute('data-theme', 'light');
        toggleIcon.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    }
});


const categoryTabs = document.querySelectorAll('.category-tab');
const productCards = document.querySelectorAll('.product-card');

categoryTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        categoryTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const category = tab.dataset.category;

        productCards.forEach(card => {
            if (category === 'all' || card.dataset.category === category) {
                card.style.display = 'block';
                card.style.animation = 'fadeIn 0.4s ease forwards';
            } else {
                card.style.animation = 'fadeOut 0.3s ease forwards';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});


const sortSelect = document.querySelector('.sort-select');
const productsGrid = document.querySelector('.products-grid');

if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
        const sortValue = e.target.value;
        const cardsArray = Array.from(productCards);

        cardsArray.sort((a, b) => {
            const priceA = parseInt(a.querySelector('.product-price').textContent.replace(/[^\d]/g, ''));
            const priceB = parseInt(b.querySelector('.product-price').textContent.replace(/[^\d]/g, ''));

            switch (sortValue) {
                case 'price-low':
                    return priceA - priceB;
                case 'price-high':
                    return priceB - priceA;
                case 'new':
                    const hasNewA = a.querySelector('.item-badge.new') ? -1 : 1;
                    const hasNewB = b.querySelector('.item-badge.new') ? -1 : 1;
                    return hasNewA - hasNewB;
                case 'popular':
                default:
                    return 0;
            }
        });

        cardsArray.forEach(card => productsGrid.appendChild(card));
    });
}


const OWNED_KEY = 'ksu_owned_items';
let ownedItems = JSON.parse(localStorage.getItem(OWNED_KEY)) || [];

const buyButtons = document.querySelectorAll('.btn-buy');

function updateOwnedButtons() {
    buyButtons.forEach(btn => {
        const productCard = btn.closest('.product-card');

        if (ownedItems.some(item => item.id === productId)) {
            btn.textContent = 'У власності';
            btn.classList.add('owned');
            btn.disabled = true;
        }
    });
}

buyButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();

        const productCard = btn.closest('.product-card');
        const productId = productCard.dataset.id;
        const productName = productCard.querySelector('.product-name').textContent;
        const productCategory = productCard.querySelector('.product-category').textContent;
        const productPriceRaw = productCard.querySelector('.product-price').textContent;
        const productImage = productCard.querySelector('.product-image').innerHTML;


        const value = productCard.dataset.value;
        const cat = productCard.dataset.category;

        const pointsAmount = document.querySelector('.points-amount');
        const currentPoints = parseInt(pointsAmount.textContent.replace(/[^\d]/g, ''));
        const price = parseInt(productPriceRaw.replace(/[^\d]/g, ''));

        if (currentPoints >= price) {

            const newPoints = currentPoints - price;
            pointsAmount.textContent = newPoints.toLocaleString('uk-UA');


            ownedItems.push({
                id: productId,
                name: productName,
                category: cat,
                value: value,
                image: productImage
            });
            localStorage.setItem(OWNED_KEY, JSON.stringify(ownedItems));


            updateOwnedButtons();


            btn.textContent = 'Куплено!';
            setTimeout(() => updateOwnedButtons(), 1000);
        } else {
            alert('Недостатньо балів!');
        }
    });
});


updateOwnedButtons();


const featuredCarousel = document.querySelector('.featured-carousel');
const featuredCards = document.querySelectorAll('.featured-card');
let currentSlide = 0;

function autoScrollCarousel() {
    if (!featuredCarousel) return;
    currentSlide = (currentSlide + 1) % featuredCards.length;

    if (featuredCards.length > 0) {

        featuredCarousel.scrollTo({
            left: scrollAmount,
            behavior: 'smooth'
        });
    }
}

setInterval(autoScrollCarousel, 5000);

const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: scale(0.9);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: scale(1);
        }
        to {
            opacity: 0;
            transform: scale(0.9);
        }
    }
    
    .products-grid {
        transition: opacity 0.3s ease;
    }
`;
document.head.appendChild(style);

window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});
const modal = document.getElementById('product-modal');
const modalClose = document.querySelector('.modal-close');
const modalImageContainer = document.querySelector('.modal-image-container');
const modalTitle = document.querySelector('.modal-title');
const modalCategory = document.querySelector('.modal-category');
const modalPrice = document.querySelector('.modal-price');



const allProductCards = document.querySelectorAll('.product-card');

allProductCards.forEach(card => {
    card.addEventListener('click', (e) => {

        if (e.target.classList.contains('btn-buy') || e.target.closest('.btn-buy')) return;


        const imageContent = card.querySelector('.product-image').innerHTML;
        const title = card.querySelector('.product-name').textContent;
        const category = card.querySelector('.product-category').textContent;
        const price = card.querySelector('.product-price').textContent;


        modalImageContainer.innerHTML = imageContent;





        modalTitle.textContent = title;
        modalCategory.textContent = category;
        modalPrice.textContent = price;


        if (modal) {
            modal.classList.add('active');

        }
    });
});


const closeModal = () => {
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
};

if (modalClose) {
    modalClose.addEventListener('click', closeModal);
}


if (modal) {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
}


document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
        closeModal();
    }
});
