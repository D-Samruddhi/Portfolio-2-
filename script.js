// Smooth scroll navigation
document.querySelectorAll('.episode-card').forEach(card => {
    card.addEventListener('click', () => {
        const targetId = card.getAttribute('data-target');
        const section = document.getElementById(targetId);
        if(section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Contact form submission mock
document.getElementById('contact-form').addEventListener('submit', function(e){
    e.preventDefault();
    const response = document.getElementById('form-response');
    response.textContent = "Thank you! Your message has been sent.";
    this.reset();
});

