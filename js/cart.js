function cart() {
    console.log('Cart script loaded');

    function onResponse(response) {
        return response.json();
    }
    function onJson(json) {
        const items = json.cart || json.items || [];
        showCartBadge(items);
        handleCartPrices(items);
        return items;
    }

    // FUNZIONI PRINCIPALI

    window.setCartItem = addCartItem;
    window.addToCartByName = addToCartByName;

    // /cart
    function getCart() { 
        return fetch('/hw2/public/cart', {
            headers: { 'Accept': 'application/json' }
        })
            .then(onResponse)
            .then(onJson);
    }

    // /cart/action
    // AGGIUNGI AL CARRELLO
    function addCartItem(productId, qty = 1) {
        return fetch('/hw2/public/cart/action', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content')
            },
            body: JSON.stringify({ azione: 'aggiungi', prodotto_id: productId, quantita: qty })
        })
            .then(onResponse)
            .then(onJson);
    }

        // AGGIUNGI AL CARRELLO PER NOME
    function addToCartByName(productName, qty = 1) {
        return fetch('/hw2/public/cart/action', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content')
            },
            body: JSON.stringify({ azione: 'aggiungi_nome', product_name: productName, quantita: qty })
        })
        .then(onResponse)
        .then(onJson);
    }

    // RIMUOVI DAL CARRELLO
    function removeCartItem(productId) {
        return fetch('/hw2/public/cart/action', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content')
            },
            body: JSON.stringify({ azione: 'rimuovi', prodotto_id: productId })
        })
            .then(onResponse)
            .then(onJson);
    }
    // SVUOTA IL CARRELLO
    function emptyCart() {
        return fetch('/hw2/public/cart/action', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content')
            },
            body: JSON.stringify({ azione: 'svuota' })
        })
            .then(onResponse)
            .then(onJson);
    }

    // BADGE CARRELLO
    function showCartBadge(cart) {
        const count = cart.reduce((sum, item) => sum + item.qty, 0);
        
        const badge = document.querySelector('#cart-badge');
        if (badge) {
            badge.textContent = count;
            if (count > 0) {
                badge.classList.add('show');
            } else {
                badge.classList.remove('show');
            }
        }
        
        const mobileBadge = document.querySelector('#mobile-cart-badge');
        if (mobileBadge) {
            mobileBadge.textContent = count;
            if (count > 0) {
                mobileBadge.classList.add('show');
            } else {
                mobileBadge.classList.remove('show');
            }
        }
    }
    function updateCartBadge() {
        getCart(); 
    }

    // AGGIORNAMENTO PREZZI
    function updateCartPrices() {
        getCart();
    }
    function handleCartPrices(cart) {
            let total = 0;
            for (let i = 0; i < cart.length; i++) {
                const item = cart[i];
                const price = item.product.price * item.qty;
                total += price;
            }
            const totalSpan = document.querySelector('#cart-total');
            if (totalSpan) {
                const formatted = total.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
                totalSpan.textContent = 'Total: ' + formatted + '$';
            }
        }

    // BUTTON EMPTY CART
    function handleEmptyCartClick(event) {
        event.preventDefault();
        emptyCart().then(handleEmptyCartSuccess);
    }
    
    function handleEmptyCartSuccess() {
        location.reload();
    }
    
    const emptyBtn = document.querySelector('#empty-cart-btn');
    if (emptyBtn) {
        emptyBtn.addEventListener('click', handleEmptyCartClick);
    }

    
    // FUNZIONE AGGIUNTA AL CARRELLO NUMERO PRODOTTO
    function AddToCart(cart, productId, qtySpan) {
        const item = cart.find(i => i.product_id == productId);
        qtySpan.textContent = item ? item.qty : 0;
    }
    // FUNZIONE RIMOZIONE DAL CARRELLO NUMERO PRODOTTO
    function RemoveFromCart(cart, productId, form, qtySpan) {
        const item = cart.find(i => i.product_id == productId);
        if (!item) {
            const cartItemDiv = form.closest('.cart-item');
            if (cartItemDiv) cartItemDiv.remove();
        } else {
            qtySpan.textContent = item.qty;
        }
    }
    // FUNZIONE RICHIAMA GETCART
    function handleGetCart() {
        return getCart();
    }

    // BUTTON +/- CONTROLS
    function handleControlsButton(event) {
        event.preventDefault();
        const azione = this.querySelector('input[name="azione"]').value;
        const prodottoId = this.querySelector('input[name="prodotto_id"]').value;
        const qtySpan = this.parentElement.querySelector('.cart-qty-value');
        const form = this;

        // RICHIAMA ADD TO CART 
        function AddResult(cart) {
            AddToCart(cart, prodottoId, qtySpan);
        }
        // RICHIAMA REMOVE FROM CART
        function RemoveResult(cart) {
            RemoveFromCart(cart, prodottoId, form, qtySpan);
        }
        
        if (azione === 'aggiungi') {
            addCartItem(prodottoId, 1) 
                .then(handleGetCart) // GET CART
                .then(AddResult);
        } else if (azione === 'rimuovi') {
            removeCartItem(prodottoId)
                .then(handleGetCart) // GET CART
                .then(RemoveResult);
        }
    }
    const cartForms = document.querySelectorAll('.cart-qty-controls form');
    for (let i = 0; i < cartForms.length; i++) {
        const form = cartForms[i];
        form.addEventListener('submit', handleControlsButton);
    }
    updateCartBadge();
    updateCartPrices();
}

document.addEventListener('DOMContentLoaded', cart);

