// ===================================
// GlobalTech University - Main JavaScript
// Author: Senior Frontend Developer
// Version: 1.0
//
// WDD Concepts Demonstrated:
// - DOM Manipulation
// - Event Listeners
// - Local Storage API
// - Frontend Authentication
// - Dynamic Content Rendering
// - UI State Management
// - Responsive Navigation
// - Theme Switching
// - Form Validation
// - Animation Control
// ===================================

// ===================================
// DOM Content Loaded - Main Initialization
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    // DOM Manipulation: Initializing all UI components after DOM is ready
    initializeLoader();
    initializeNavigation();
    initializeThemeToggle();
    initializeSmoothScrolling();
    initializeCounterAnimation();
    initializeNewsletterForm();
    initializeAOS();
    checkAuthStatus();
});

// ===================================
// Loader Animation
// ===================================
function initializeLoader() {
    const loader = document.getElementById('loader');
    if (loader) {
        // Event Listener: Wait for page to fully load
        window.addEventListener('load', function() {
            setTimeout(() => {
                loader.classList.add('hidden');
                // Clean up loader after animation
                setTimeout(() => {
                    if (loader.parentNode) {
                        loader.parentNode.removeChild(loader);
                    }
                }, 500);
            }, 1000);
        });
    }
}

// ===================================
// Navigation Menu Functionality
// ===================================
function initializeNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navbar = document.getElementById('navbar');
    
    // DOM Manipulation: Mobile menu toggle
    if (hamburger && navMenu) {
        // Event Listener: Toggle mobile menu
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            // Change hamburger icon
            const icon = this.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                const icon = hamburger.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });
    
    // Event Listener: Navbar scroll effect
    if (navbar) {
        // Throttle scroll event for performance
        let scrollTimeout;
        window.addEventListener('scroll', function() {
            if (scrollTimeout) {
                window.cancelAnimationFrame(scrollTimeout);
            }
            scrollTimeout = window.requestAnimationFrame(function() {
                if (window.scrollY > 100) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
            });
        });
    }
}

// ===================================
// Theme Toggle (Dark/Light Mode)
// ===================================
function initializeThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    
    if (themeToggle) {
        // Local Storage: Load saved theme preference
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.body.setAttribute('data-theme', savedTheme);
        updateThemeIcon(themeToggle, savedTheme);
        
        // Event Listener: Toggle theme on click
        themeToggle.addEventListener('click', function() {
            const currentTheme = document.body.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            // UI State Management: Update theme
            document.body.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(this, newTheme);
        });
    }
}

function updateThemeIcon(button, theme) {
    const icon = button.querySelector('i');
    if (theme === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// ===================================
// Smooth Scrolling for Anchor Links
// ===================================
function initializeSmoothScrolling() {
    // Event Delegation: Handle all anchor clicks
    document.addEventListener('click', function(e) {
        const link = e.target.closest('a[href^="#"]');
        if (link) {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
}

// ===================================
// Animated Counter for Statistics
// ===================================
function initializeCounterAnimation() {
    const stats = document.querySelectorAll('.stat-number[data-target]');
    
    if (stats.length > 0) {
        // Intersection Observer: Start animation when element is visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        stats.forEach(stat => observer.observe(stat));
    }
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const step = target / (duration / 16); // 60fps
    
    let current = 0;
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}

// ===================================
// Newsletter Form Validation
// ===================================
function initializeNewsletterForm() {
    const newsletterForm = document.getElementById('newsletterForm');
    
    if (newsletterForm) {
        // Event Listener: Form submission
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // DOM Manipulation: Get form values
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            
            // Form Validation
            if (!email) {
                showNotification('Please enter your email address', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            // Simulate submission (no backend)
            showNotification('Thank you for subscribing!', 'success');
            emailInput.value = '';
            
            // Local Storage: Save subscriber (frontend simulation)
            const subscribers = JSON.parse(localStorage.getItem('subscribers') || '[]');
            subscribers.push({ email, date: new Date().toISOString() });
            localStorage.setItem('subscribers', JSON.stringify(subscribers));
        });
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ===================================
// Notification System
// ===================================
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    // Icons based on type
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        info: 'fa-info-circle',
        warning: 'fa-exclamation-triangle'
    };
    
    notification.innerHTML = `
        <i class="fas ${icons[type]}"></i>
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;
    
    // DOM Manipulation: Add to body
    document.body.appendChild(notification);
    
    // Add notification styles if not already added
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 1rem 1.5rem;
                border-radius: var(--radius-md);
                background: var(--glass-bg);
                backdrop-filter: var(--glass-blur);
                border: 1px solid var(--glass-border);
                box-shadow: var(--shadow-lg);
                display: flex;
                align-items: center;
                gap: 10px;
                z-index: 10000;
                animation: slideInRight 0.3s ease;
                min-width: 300px;
            }
            .notification-success { border-left: 4px solid var(--secondary-color); }
            .notification-error { border-left: 4px solid #ef4444; }
            .notification-info { border-left: 4px solid #3b82f6; }
            .notification-warning { border-left: 4px solid #f59e0b; }
            .notification i { font-size: 1.2rem; }
            .notification-success i { color: var(--secondary-color); }
            .notification-error i { color: #ef4444; }
            .notification-info i { color: #3b82f6; }
            .notification-warning i { color: #f59e0b; }
            .notification-close {
                margin-left: auto;
                background: none;
                border: none;
                font-size: 1.2rem;
                cursor: pointer;
                color: var(--text-secondary);
            }
        `;
        document.head.appendChild(style);
    }
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
    
    // Close button functionality
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.remove();
    });
}

// ===================================
// Programs Data (Hardcoded for Frontend)
// ===================================
const programsData = [
    {
        id: 1,
        title: 'Computer Science',
        degree: 'Bachelor of Science',
        duration: '4 Years',
        icon: 'fa-laptop-code',
        description: 'Comprehensive study of algorithms, AI, and software engineering',
        seats: 120
    },
    {
        id: 2,
        title: 'Business Administration',
        degree: 'Bachelor of Business Administration',
        duration: '4 Years',
        icon: 'fa-chart-line',
        description: 'Develop leadership skills for the global business environment',
        seats: 150
    },
    {
        id: 3,
        title: 'Mechanical Engineering',
        degree: 'Bachelor of Engineering',
        duration: '4 Years',
        icon: 'fa-cogs',
        description: 'Design and manufacturing with focus on Industry 4.0',
        seats: 100
    },
    {
        id: 4,
        title: 'Medicine',
        degree: 'Doctor of Medicine',
        duration: '5 Years',
        icon: 'fa-heartbeat',
        description: 'World-class medical education with clinical training',
        seats: 80
    },
    {
        id: 5,
        title: 'Data Science',
        degree: 'Master of Science',
        duration: '2 Years',
        icon: 'fa-database',
        description: 'Advanced analytics, machine learning, and big data technologies',
        seats: 60
    },
    {
        id: 6,
        title: 'Architecture',
        degree: 'Bachelor of Architecture',
        duration: '5 Years',
        icon: 'fa-building',
        description: 'Sustainable design and urban planning for future cities',
        seats: 70
    }
];

// ===================================
// Dynamic Content Rendering: Programs Section
// ===================================
function renderPrograms() {
    const container = document.getElementById('programsContainer');
    
    if (container) {
        // Dynamic Rendering: Create program cards from data array
        container.innerHTML = programsData.map(program => `
            <div class="program-card glass-card" data-aos="fade-up">
                <div class="program-icon">
                    <i class="fas ${program.icon}"></i>
                </div>
                <h3>${program.title}</h3>
                <p class="program-degree">${program.degree}</p>
                <p class="program-duration">
                    <i class="far fa-clock"></i> ${program.duration}
                </p>
                <p class="program-description">${program.description}</p>
                <div class="program-footer">
                    <span class="program-seats">
                        <i class="fas fa-users"></i> ${program.seats} Seats Available
                    </span>
                    <a href="courses.html" class="btn btn-sm btn-primary">Learn More</a>
                </div>
            </div>
        `).join('');
    }
}

// ===================================
// Authentication Status Check
// ===================================
function checkAuthStatus() {
    // Local Storage: Check if user is logged in
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (currentUser) {
        const loginBtn = document.querySelector('.btn-login');
        if (loginBtn) {
            loginBtn.textContent = 'Dashboard';
            loginBtn.href = 'dashboard.html';
        }
        
        // Update navigation based on role
        updateNavigationForRole(currentUser.role);
    }
}

function updateNavigationForRole(role) {
    // DOM Manipulation: Show/hide menu items based on role
    const navMenu = document.getElementById('navMenu');
    if (navMenu) {
        // This is a simplified example - expand based on requirements
        console.log(`User role: ${role}`);
    }
}

// ===================================
// Initialize AOS (Animate on Scroll)
// ===================================
function initializeAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100,
            easing: 'ease-in-out'
        });
    }
}

// ===================================
// Contact Form Validation
// ===================================
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            name: this.querySelector('#name').value.trim(),
            email: this.querySelector('#email').value.trim(),
            subject: this.querySelector('#subject').value.trim(),
            message: this.querySelector('#message').value.trim()
        };
        
        // Validation
        if (!formData.name || !formData.email || !formData.message) {
            showNotification('Please fill in all required fields', 'error');
            return;
        }
        
        if (!isValidEmail(formData.email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        // Simulate form submission
        showNotification('Message sent successfully! We will get back to you soon.', 'success');
        this.reset();
        
        // Local Storage: Save message (frontend simulation)
        const messages = JSON.parse(localStorage.getItem('messages') || '[]');
        messages.push({ ...formData, date: new Date().toISOString() });
        localStorage.setItem('messages', JSON.stringify(messages));
    });
}

// ===================================
// Search Functionality
// ===================================
function initializeSearch() {
    const searchInput = document.getElementById('searchInput');
    
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const query = this.value.toLowerCase();
            const searchableItems = document.querySelectorAll('[data-search]');
            
            searchableItems.forEach(item => {
                const searchText = item.getAttribute('data-search').toLowerCase();
                if (searchText.includes(query)) {
                    item.style.display = '';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    }
}

// ===================================
// Modal System
// ===================================
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
}

// Initialize modal close buttons
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal-overlay')) {
        e.target.parentElement.style.display = 'none';
        document.body.style.overflow = '';
    }
    
    if (e.target.classList.contains('modal-close')) {
        const modal = e.target.closest('.modal');
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = '';
        }
    }
});

// ===================================
// Tab System
// ===================================
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const target = this.getAttribute('data-tab');
            
            // Remove active class from all buttons and panes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            // Add active class to clicked button and target pane
            this.classList.add('active');
            document.getElementById(target).classList.add('active');
        });
    });
}

// ===================================
// Accordion System
// ===================================
function initializeAccordions() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const accordionItem = this.parentElement;
            const isActive = accordionItem.classList.contains('active');
            
            // Close all accordion items
            document.querySelectorAll('.accordion-item').forEach(item => {
                item.classList.remove('active');
            });
            
            // Open clicked item if it wasn't already open
            if (!isActive) {
                accordionItem.classList.add('active');
            }
        });
    });
}

// ===================================
// Export Functions for Other Pages
// ===================================
window.GlobalTech = {
    showNotification,
    openModal,
    closeModal,
    programsData,
    isValidEmail,
    checkAuthStatus
};

// Call initial rendering functions
renderPrograms();
initializeTabs();
initializeAccordions();
initializeSearch();