document.addEventListener('DOMContentLoaded', () => {
    
    let reviews = [
        {
            name: "Lia Kartika",
            image: "https://randomuser.me/api/portraits/women/44.jpg",
            text: "Serumnya ajaib banget! Kulit kusamku jadi glow dalam 2 minggu. Nggak lengket sama sekali.",
            rating: 5
        },
        {
            name: "Sarah Wijaya",
            image: "https://randomuser.me/api/portraits/women/68.jpg",
            text: "Moisturizer Gel-nya super adem. Cocok buat kulitku yang berminyak dan gampang kemerahan. Love!",
            rating: 5
        }
    ];

    const reviewContainer = document.getElementById('review-container');
    const reviewForm = document.getElementById('review-form');

    function displayReviews() {
        reviewContainer.innerHTML = '';
        reviews.forEach(review => {
            let stars = '<i class="bi bi-star-fill text-warning"></i> '.repeat(review.rating);
            
            const reviewHtml = `
                <div class="col-md-6">
                    <div class="review-card card border-0 shadow-sm p-4 h-100 rounded-4">
                        <div class="d-flex align-items-center mb-3">
                            <img src="${review.image}" class="rounded-circle review-img me-3" alt="${review.name}">
                            <div>
                                <h6 class="fw-bold mb-0">${review.name}</h6>
                                <div class="small">${stars}</div>
                            </div>
                        </div>
                        <p class="text-muted small mb-0 fs-italic">"${review.text}"</p>
                    </div>
                </div>
            `;
            reviewContainer.insertAdjacentHTML('beforeend', reviewHtml);
        });
    }

    reviewForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameInput = document.getElementById('review-name').value;
        const textInput = document.getElementById('review-text').value;

 
        if (nameInput && textInput) {
            const newReview = {
                name: nameInput,
     
                image: "https://randomuser.me/api/portraits/lego/1.jpg", 
                text: textInput,
                rating: 5 
            };

  
            reviews.push(newReview);
            

            displayReviews();
            
    
            reviewForm.reset();
            alert("Terima kasih, " + nameInput + "! Review kamu sudah ditambahkan. ✨");
        }
    });

    const navEl = document.querySelector('.navbar');
    const bodyEl = document.body;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navEl.classList.add('shadow-sm');
        } else {
            navEl.classList.remove('shadow-sm');
        }
    });

    displayReviews();
});