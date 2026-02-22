// URL of your Next.js API route that handles emails
// Replace with your production domain when deploying.
// For local testing alongside the Next.js app, "http://localhost:3000/api/contact" is used.
const API_URL = 'http://localhost:3000/api/contact';

document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    const submitBtn = document.getElementById('submitBtn');

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Form field values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        // Basic validation
        if (!name || !email) {
            alert('Por favor, completa los campos requeridos (Nombre y Correo).');
            return;
        }

        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = 'Enviando...';
        submitBtn.disabled = true;

        try {
            // Note: Since this is calling a Next.js server, ensure CORS issues are handled
            // on your Next.js '/api/contact' route if this HTML is hosted on a different domain.
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    subject: 'Suscripción Landing Coming Soon',
                    message: message || "El usuario solicitó ser notificado al lanzamiento del sitio.",
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error((data && data.error) ? data.error : 'Ocurrió un error al enviar el correo.');
            }

            // Success State
            contactForm.reset();
            contactForm.style.display = 'none';
            document.querySelector('.form-instruction').style.display = 'none';

            formMessage.classList.remove('hidden');
            formMessage.classList.remove('error');
            formMessage.classList.add('success');
            formMessage.innerHTML = `
                <svg class="success-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M20 6L9 17l-5-5"></path>
                </svg>
                ¡Gracias! Te avisaremos cuando estemos listos.
            `;

        } catch (error) {
            console.error('Submission Error:', error);

            // Error State
            formMessage.classList.remove('hidden');
            formMessage.classList.remove('success');
            formMessage.classList.add('error');
            formMessage.textContent = error.message || 'Error al enviar de forma temporal.';

            // Allow retry
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }
    });
});
