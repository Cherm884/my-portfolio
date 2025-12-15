const form = document.getElementById('contactForm');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;

    if(name && email) {
        alert(`Thanks, ${name}! Your message has been "sent" successfully.`);
        
        form.reset();
    } else {
        alert('Please fill in all fields.');
    }
});