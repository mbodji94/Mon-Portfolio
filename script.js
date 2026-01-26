document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contact-form');

    // Envoi du formulaire
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const firstName = document.getElementById('firstname').value;
        const lastName = document.getElementById('lastname').value;


        alert(`Merci ${firstName} ${lastName} ! Votre message a bien été envoyé avec succès.`);
        
        contactForm.reset();
    });

    // Animation au scroll barres de progression
    const fillBars = document.querySelectorAll('.fill');
    
    const animateSkills = () => {
        fillBars.forEach(bar => {
            const rect = bar.getBoundingClientRect();
            if(rect.top < window.innerHeight) {
                bar.style.transition = 'width 1.5s ease-in-out';
            }
        });
    }

    window.addEventListener('scroll', animateSkills);
});