const overlay = document.getElementById('cartOverlay');
const cartBtn = document.querySelector('.card-btn');
const shopCart = document.querySelector('.shop-cart');

function openOverlay() {
    overlay.style.display = 'flex';
    requestAnimationFrame(() => {
        overlay.classList.add('open');
    });
}

function closeOverlay() {
    overlay.classList.remove('open');
    setTimeout(() => {
        overlay.style.display = 'none';
    }, 900);
}

cartBtn.addEventListener('click', function(event) {
    event.stopPropagation();
    
    if (overlay.style.display === 'flex') {
        closeOverlay();
    } else {
        openOverlay();
    }
});

overlay.addEventListener('click', function(event) {
    if (event.target === overlay) {
        closeOverlay();
    }
});

shopCart.addEventListener('click', function(event) {
    event.stopPropagation();
});

let total_sum = 0;
let total_count = 0;
let item1 = true;
const total_price = document.querySelector('.shop-cart h3 span');
const cart_count = document.querySelector('.cart-count');

const buttons = document.querySelectorAll('.card-btn-2');

buttons.forEach(function(button) {
    button.addEventListener('click', function(event) {
        event.stopPropagation();
        
        const card_content = button.closest('.card-content');
        const product_name = card_content.querySelector('h3').textContent;
        
        const added = shopCart.querySelector('[data-item-name="' + product_name + '"]');
        if (added) {
            alert('Этот товар уже добавлен в корзину.');
            return;
        }
        
        if (item1) {
            const null_text = shopCart.querySelector('.text');
            if (null_text) {
                null_text.remove();
            }
            item1 = false;
        }
        
        const text_price = card_content.querySelector('h2').textContent;
        const product_price = parseInt(text_price, 10);
        
        const new_item = document.createElement('div');
        new_item.className = 'text';
        new_item.setAttribute('data-item-name', product_name);
        new_item.innerHTML = '<p>' + product_name + '</p>';
        
        const total_header = shopCart.querySelector('h3');
        shopCart.insertBefore(new_item, total_header);
        
        total_sum += product_price;
        total_price.textContent = total_sum;
        
        total_count++;
        cart_count.textContent = total_count;
    });
});