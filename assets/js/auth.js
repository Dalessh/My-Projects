// ===================================
// GlobalTech University - Authentication System
// Author: Senior Frontend Developer
// Version: 1.0
//
// WDD Concepts Demonstrated:
// - Frontend Authentication
// - Local Storage Session Management
// - Form Validation
// - Role-Based Access Control
// - Protected Route Handling
// ===================================

// ===================================
// Hardcoded User Credentials (No Backend/Database)
// ===================================
const USERS = {
    admin: {
        username: 'admin',
        password: 'admin123',
        role: 'admin',
        name: 'Dr. Administrator',
        email: 'admin@globaltech.edu',
        avatar: 'https://via.placeholder.com/100'
    },
    student: {
        username: 'student',
        password: 'student123',
        role: 'student',
        name: 'John Student',
        email: 'student@globaltech.edu',
        studentId: 'STU2024001',
        avatar: 'https://via.placeholder.com/100'
    },
    lecturer: {
        username: 'lecturer',
        password: 'lecturer123',
        role: 'lecturer',
        name: 'Prof. Smith',
        email: 'lecturer@globaltech.edu',
        employeeId: 'LEC2024001',
        avatar: 'https://via.placeholder.com/100'
    }
};

// ===================================
// Authentication Functions
// ===================================
const Auth = {
    // Login function
    login(username, password) {
        // Find user by username
        const user = Object.values(USERS).find(
            u => u.username === username && u.password === password
        );
        
        if (user) {
            // Create session object (exclude password for security)
            const session = {
                username: user.username,
                role: user.role,
                name: user.name,
                email: user.email,
                loginTime: new Date().toISOString()
            };
            
            // Local Storage: Save session (simulating server-side session)
            localStorage.setItem('currentUser', JSON.stringify(session));
            localStorage.setItem('isLoggedIn', 'true');
            
            return { success: true, user: session };
        }
        
        return { success: false, message: 'Invalid username or password' };
    },
    
    // Logout function
    logout() {
        // Clear session from localStorage
        localStorage.removeItem('currentUser');
        localStorage.removeItem('isLoggedIn');
        
        // Redirect to login page
        window.location.href = 'login.html';
    },
    
    // Check if user is authenticated
    isAuthenticated() {
        const currentUser = localStorage.getItem('currentUser');
        const isLoggedIn = localStorage.getItem('isLoggedIn');
        return currentUser && isLoggedIn === 'true';
    },
    
    // Get current user
    getCurrentUser() {
        const userData = localStorage.getItem('currentUser');
        return userData ? JSON.parse(userData) : null;
    },
    
    // Check if user has specific role
    hasRole(role) {
        const user = this.getCurrentUser();
        return user && user.role === role;
    },
    
    // Protect page (redirect if not authenticated)
    protectPage(allowedRoles = []) {
        if (!this.isAuthenticated()) {
            window.location.href = 'login.html?redirect=' + encodeURIComponent(window.location.pathname);
            return false;
        }
        
        if (allowedRoles.length > 0) {
            const user = this.getCurrentUser();
            if (!allowedRoles.includes(user.role)) {
                this.logout();
                return false;
            }
        }
        
        return true;
    }
};

// ===================================
// Login Page Functionality
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value.trim();
            const password = document.getElementById('password').value;
            const errorElement = document.getElementById('loginError');
            
            // Form Validation
            if (!username || !password) {
                showError('Please enter both username and password');
                return;
            }
            
            // Attempt login
            const result = Auth.login(username, password);
            
            if (result.success) {
                // Redirect based on role or saved redirect URL
                const urlParams = new URLSearchParams(window.location.search);
                const redirectUrl = urlParams.get('redirect') || 'dashboard.html';
                
                // Show success message
                GlobalTech.showNotification('Login successful! Redirecting...', 'success');
                
                // Redirect after brief delay
                setTimeout(() => {
                    window.location.href = redirectUrl;
                }, 1000);
            } else {
                showError(result.message);
            }
        });
    }
    
    function showError(message) {
        const errorElement = document.getElementById('loginError');
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.style.display = 'block';
            
            // Hide error after 3 seconds
            setTimeout(() => {
                errorElement.style.display = 'none';
            }, 3000);
        }
    }
});

// Export Auth for use in other pages
window.Auth = Auth;