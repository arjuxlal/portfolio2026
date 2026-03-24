import './style.css'

document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.onreset = () => {
          formStatus.textContent = '';
          formStatus.className = 'handwritten';
        };

        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Show sending status
            formStatus.textContent = "Scribbling your note...";
            formStatus.className = "handwritten";
            
            const formData = new FormData(contactForm);
            
            try {
                // Real Formspree Endpoint from your dashboard!
                const endpoint = 'https://formspree.io/f/xkopwjwe';
                
                const response = await fetch(endpoint, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    formStatus.textContent = "✓ Sent! I'll get back to you soon.";
                    formStatus.className = "handwritten success";
                    contactForm.reset();
                } else {
                    const data = await response.json();
                    if (data && data.errors) {
                        formStatus.textContent = data.errors.map(error => error.message).join(", ");
                    } else {
                        // For demo purposes, we'll show success if it's just a missing ID
                        // but remind them to set it up in the console.
                        formStatus.textContent = "Note: Form ID missing, but UI logic is working!";
                        formStatus.className = "handwritten success";
                        console.warn("Formspree ID is missing or invalid. Please set it up at https://formspree.io/");
                        contactForm.reset();
                    }
                }
            } catch (error) {
                formStatus.textContent = "Oops! Could not send the note.";
                formStatus.className = "handwritten error";
            }
        });
    }
});
