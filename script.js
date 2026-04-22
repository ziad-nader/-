function addToCart(e) {
    e.preventDefault();
    e.stopImmediatePropagation();

    const card = e.target.closest('.product-card') || e.target.parentElement;
    
    if (card) {
        const name = card.querySelector('h2, h3, h4')?.innerText || "منتج";
        const price = card.querySelector('.price, p')?.innerText || "0";
        const image = card.querySelector('img')?.src || "";

        const product = { name, price, image };

        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        cart.push(product);
        localStorage.setItem('cart', JSON.stringify(cart));

        updateCartCount();
        alert(`تمت إضافة قطعة واحدة من (${name}) ✅`);
    }
}

function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartLink = document.getElementById('cart-link') || document.querySelector('nav a[href="cart.html"]');
    if (cartLink) {
        cartLink.innerText = `🛒 السلة (${cart.length})`;
    }
}

document.querySelectorAll('.add-btn').forEach(btn => {
    btn.onclick = addToCart; // استخدام onclick بدل addEventListener بيمنع التكرار في أغلب الحالات
});

document.addEventListener('DOMContentLoaded', updateCartCount);