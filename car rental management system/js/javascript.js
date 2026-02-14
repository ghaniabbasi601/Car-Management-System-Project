// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Get elements
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const loginModal = document.getElementById('loginModal');
    const registerModal = document.getElementById('registerModal');
    const closeLoginModal = document.getElementById('closeLoginModal');
    const closeRegisterModal = document.getElementById('closeRegisterModal');
    const loginForm = document.getElementById('loginForm');
    const registrationForm = document.getElementById('registrationForm');
    const successMessage = document.getElementById('successMessage');
    const rentNowBtns = document.querySelectorAll('.btn-rent');

    // Check if elements exist before adding event listeners
    if (loginBtn) {
        // Open Login Modal
        loginBtn.addEventListener('click', () => {
            if (loginModal) loginModal.style.display = 'flex';
        });
    }

    if (registerBtn) {
        // Open Registration Modal
        registerBtn.addEventListener('click', () => {
            if (registerModal) registerModal.style.display = 'flex';
        });
    }

    // Rent Now buttons - open registration modal
    rentNowBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (registerModal) registerModal.style.display = 'flex';
        });
    });

    // Close Modals
    if (closeLoginModal) {
        closeLoginModal.addEventListener('click', () => {
            if (loginModal) loginModal.style.display = 'none';
        });
    }

    if (closeRegisterModal) {
        closeRegisterModal.addEventListener('click', () => {
            if (registerModal) registerModal.style.display = 'none';
        });
    }

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === loginModal) {
            loginModal.style.display = 'none';
        }
        if (e.target === registerModal) {
            registerModal.style.display = 'none';
        }
    });

    // Login Form Submission
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            // Check if admin login
            if (username === 'admin' && password === 'admin123') {
                alert('Admin login successful! Redirecting to admin panel...');
                loginModal.style.display = 'none';
                window.location.href = 'admin.html'; // Redirect to admin panel
            } else {
                // Check regular user login from localStorage
                const users = JSON.parse(localStorage.getItem('carRentalUsers') || '[]');
                const user = users.find(u => u.email === username && u.password === password);
                
                if (user) {
                    alert('Login successful! Welcome ' + user.firstName);
                    loginModal.style.display = 'none';
                    // Store current user
                    localStorage.setItem('currentUser', JSON.stringify(user));
                } else {
                    alert('Invalid credentials. Please try again.');
                }
            }
        });
    }

    // Registration Form Submission
    if (registrationForm) {
        registrationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const firstName = document.getElementById('firstName').value;
            const email = document.getElementById('email').value;
            const city = document.getElementById('city').value;
            const carType = document.getElementById('carType').value;
            const password = document.getElementById('regPassword')?.value || 'default123'; // Add password field if needed
            
            // Create user object
            const userData = {
                id: Date.now(),
                firstName,
                email,
                city,
                carType,
                password: password,
                timestamp: new Date().toISOString()
            };
            
            // Save to localStorage
            let users = JSON.parse(localStorage.getItem('carRentalUsers') || '[]');
            users.push(userData);
            localStorage.setItem('carRentalUsers', JSON.stringify(users));
            
            // Save registration separately
            let registrations = JSON.parse(localStorage.getItem('carRentalRegistrations') || '[]');
            registrations.push(userData);
            localStorage.setItem('carRentalRegistrations', JSON.stringify(registrations));
            
            // Show success message
            if (successMessage) {
                successMessage.style.display = 'block';
            }
            registerModal.style.display = 'none';
            
            // Hide success message after 3 seconds
            setTimeout(() => {
                if (successMessage) {
                    successMessage.style.display = 'none';
                }
            }, 3000);
            
            // Reset form
            registrationForm.reset();
        });
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add hover effect to car cards
    const carCards = document.querySelectorAll('.car-card');
    carCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
});