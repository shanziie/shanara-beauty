window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.style.background = '#ffffff';
        nav.style.boxShadow = '0 5px 20px rgba(0,0,0,0.05)';
    } else {
        nav.style.background = 'rgba(255, 255, 255, 0.7)';
        nav.style.boxShadow = 'none';
    }
});

document.getElementById('beautyForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('userName').value;
    const email = document.getElementById('userEmail').value;
    const message = document.getElementById('userMessage').value;
    const container = document.getElementById('reviewContainer');

    const card = document.createElement('div');
    card.className = 'review-card';
    
   card.innerHTML = `
        <h4>${name}</h4>
        <p class="review-email">${email}</p>
        <p>"${message}"</p>
        <div class="stars">⭐⭐⭐⭐⭐</div>
    `;

    container.insertBefore(card, container.firstChild);

    card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    this.reset();
    alert(`Terima kasih sudah berbagi, ${name}! Review kamu sangat berarti bagi kami. ✨`);
});

const buttons = document.querySelectorAll('.add-cart');
buttons.forEach(btn => {
    btn.addEventListener('click', function() {
        const productName = this.parentElement.querySelector('h3').innerText;
        
        const originalText = this.innerText;
        this.innerText = 'Added to Bag! 🛍️';
        this.style.background = '#b39cd0';
        this.style.color = 'white';
        
        setTimeout(() => {
            this.innerText = originalText;
            this.style.background = 'transparent';
            this.style.color = '#4a4a4a';
        }, 2000);

        console.log(`${productName} ditambahkan ke keranjang.`);
    });
});

document.querySelectorAll('.nav-links a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        document.querySelector(targetId).scrollIntoView({
            behavior: 'smooth'
        });
    });
});