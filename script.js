// Attesa del caricamento del DOM
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. MENU DINAMICO PER MOBILE
    const menuBtn = document.querySelector('.menu-btn');
    const navMenu = document.querySelector('.nav-menu');

    if (menuBtn && navMenu) {
        menuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        // Chiudi menu se si clicca su un link (utile su mobile)
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }

    // 2. VALIDAZIONE FORM CONTATTI
    const contactForm = document.getElementById('contact-form');
    const feedback = document.getElementById('form-feedback');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Evita il ricaricamento della pagina

            const nome = document.getElementById('nome').value.trim();
            const email = document.getElementById('email').value.trim();
            const messaggio = document.getElementById('messaggio').value.trim();

            // Regex semplice per email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (nome === '' || messaggio === '') {
                feedback.textContent = '❌ Compila tutti i campi obbligatori.';
                feedback.style.color = '#d9534f';
                return;
            }

            if (!emailRegex.test(email)) {
                feedback.textContent = '❌ Inserisci un indirizzo email valido.';
                feedback.style.color = '#d9534f';
                return;
            }

            // Se tutto è corretto
            feedback.textContent = '✅ Messaggio inviato con successo! Ti risponderemo entro 24h.';
            feedback.style.color = '#2c7a4b';
            contactForm.reset();
        });
    }
});