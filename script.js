// Hamburger Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('toggle');
});

// Scroll Animation for Sections
const animatedItems = document.querySelectorAll('.menu-item, .gallery-item, .event-item, .about-content, .contact-content');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.3 });

animatedItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(50px)';
    item.style.transition = 'all 0.5s ease-in-out';
    observer.observe(item);
});

// Modal Functionality
const modal = document.getElementById('reserveModal');
const openModal = () => {
    modal.style.display = 'flex';
};
const closeModal = () => {
    modal.style.display = 'none';
};

document.getElementById('reserveForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Reservation submitted successfully!');
    closeModal();
});

window.onclick = (event) => {
    if (event.target == modal) {
        closeModal();
    }
};

// Add to Cart Functionality
const cartButtons = document.querySelectorAll('.add-to-cart');
cartButtons.forEach(button => {
    button.addEventListener('click', () => {
        const itemName = button.parentElement.querySelector('h3').textContent;
        alert(`${itemName} has been added to your cart!`);
    });
});

// Contact Form Submission
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Message sent successfully!');
    e.target.reset();
});

// Scroll to Top Button
const scrollTopBtn = document.getElementById('scrollTop');
window.onscroll = () => {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        scrollTopBtn.style.display = 'block';
    } else {
        scrollTopBtn.style.display = 'none';
    }
};

const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

// Dynamic Navbar Background on Scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});