// function scrollToCars() {
//     document.getElementById('cars').scrollIntoView({ behavior: 'smooth' });
// }
// function scrollToAbout() {  // New function for scrolling to About Us section
//     document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
// }

// // ... (rest of the script remains the same) ...
// document.getElementById('contactForm').addEventListener('submit', function(e) {
//     e.preventDefault();
    
//     const name = document.getElementById('name').value.trim();
//     const email = document.getElementById('email').value.trim();
//     const car = document.getElementById('carSelect').value;
//     const message = document.getElementById('message').value.trim();
    
//     // Basic validation
//     if (!name || !email || !car || !message) {
//         document.getElementById('response').textContent = 'Please fill in all fields.';
//         document.getElementById('response').style.color = 'red';
//         return;
//     }
    
//     // Simulate form submission (replace with actual backend, e.g., fetch to API)
//     document.getElementById('response').textContent = `Thank you, ${name}! We've received your inquiry about the ${car}. We'll contact you at ${email} soon.`;
//     document.getElementById('response').style.color = 'green';
    
//     // Clear form
//     this.reset();
// });

function scrollToCars() {
    document.getElementById('cars').scrollIntoView({ behavior: 'smooth' });
}

function scrollToAbout() {
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
}

function scrollToContact() {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('open');
}

function closeSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.remove('open');
}

document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const car = document.getElementById('carSelect').value;
    const message = document.getElementById('message').value.trim();
    
    if (!name || !email || !car || !message) {
        document.getElementById('response').textContent = 'Please fill in all fields.';
        document.getElementById('response').style.color = 'red';
        return;
    }
    
    document.getElementById('response').textContent = `Thank you, ${name}! We've received your inquiry about the ${car}. We'll contact you at ${email} soon.`;
    document.getElementById('response').style.color = 'green';
    
    this.reset();
});
/*****/
// Modal functionality for image lightbox
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImage');
const closeBtn = document.querySelector('.close');

// Function to open modal
function openModal(imgSrc) {
    modal.style.display = 'block';
    modalImg.src = imgSrc;
}

// Function to close modal
function closeModal() {
    modal.style.display = 'none';
}

// Event listeners
closeBtn.addEventListener('click', closeModal);

// Close modal when clicking outside the image
modal.addEventListener('click', function(e) {
    if (e.target === modal) {
        closeModal();
    }
});

// Attach click event to all images
document.querySelectorAll('img').forEach(img => {
    img.style.cursor = 'pointer'; // Indicate clickable
    img.addEventListener('click', function() {
        openModal(this.src);
    });
});
