document.querySelector('.card-btn').addEventListener('click', function(event) {
    let overlay = document.querySelector('.card-overlay')
    if (overlay.style.display === 'flex') {
        overlay.style.display = 'none'
    } else {
        overlay.style.display = 'flex'
    }
})

document.body.addEventListener('click', function(event) {
    document.querySelector('.card-overlay').style.display = 'none'
})

document.querySelector('.shop-cart').addEventListener('click', function(event) {
    event.stopPropagation()
})

document.querySelector('.card-btn').addEventListener('click', function(event) {
    event.stopPropagation()
})

let shop_cart = document.querySelector('.shop-cart')
let total_price = document.querySelector('.shop-cart h3 span')
let cart_count = document.querySelector('.cart-count')


let total_sum = 0
let item1 = true
let total_count = 0


let buttons = document.querySelectorAll('.card-btn-2')


buttons.forEach(function(button){
    button.addEventListener('click', function() {
        let card_content = button.closest('.card-content')
        let product_name = card_content.querySelector('h3').textContent

        let added = shop_cart.querySelector('[data-item-name="' + product_name + '"]')

        if (added) {
            alert('Этот товар уже добавлен в корзину.')
            return
        }

        if (item1 == true) {
            let null_text = shop_cart.querySelector('.text')
            if (null_text) {
                null_text.remove()
            }
            item1 = false 
        }

        let text_price = card_content.querySelector('h2').textContent
        let product_price = parseInt(text_price, 10)



        let new_item = document.createElement('div')
        new_item.className = 'text'

        new_item.setAttribute('data-item-name', product_name)

        new_item.innerHTML = '<p>' + product_name + '</p>'

        let total_header = shop_cart.querySelector('h3')
        shop_cart.insertBefore(new_item, total_header)

        total_sum = total_sum + product_price
        total_price.textContent = total_sum

        total_count = total_count + 1
        if (cart_count) {
            cart_count.textContent = total_count
        }
    })
})