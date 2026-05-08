// ===================================
// GlobalTech University - Dashboard System
// Author: Senior Frontend Developer
// Version: 1.0
//
// WDD Concepts Demonstrated:
// - Dynamic Dashboard Rendering
// - Chart.js Integration
// - Role-Based UI
// - Interactive Widgets
// - Data Visualization
// - CRUD Simulation
// ===================================

// ===================================
// Dashboard Initialization
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    // Protect dashboard page
    if (!Auth.protectPage()) {
        return;
    }
    
    const user = Auth.getCurrentUser();
    initializeDashboard(user);
    initializeCharts();
    initializeSidebar();
    initializeWidgets();
});

// ===================================
// Show dashboard based on user role
// ===================================
function initializeDashboard(user) {
    // DOM Manipulation: Update user info in dashboard
    const userNameElement = document.getElementById('userName');
    const userRoleElement = document.getElementById('userRole');
    const userAvatar = document.getElementById('userAvatar');
    
    if (userNameElement) userNameElement.textContent = user.name;
    if (userRoleElement) userRoleElement.textContent = user.role.charAt(0).toUpperCase() + user.role.slice(1);
    if (userAvatar) userAvatar.src = `https://via.placeholder.com/100/1a237e/ffffff?text=${user.name.charAt(0)}`;
    
    // Show role-specific dashboards
    const dashboards = document.querySelectorAll('[data-role]');
    dashboards.forEach(dashboard => {
        if (dashboard.getAttribute('data-role') === user.role || dashboard.getAttribute('data-role') === 'all') {
            dashboard.style.display = '';
        } else {
            dashboard.style.display = 'none';
        }
    });
    
    // Load role-specific data
    switch(user.role) {
        case 'admin':
            loadAdminDashboard();
            break;
        case 'student':
            loadStudentDashboard();
            break;
        case 'lecturer':
            loadLecturerDashboard();
            break;
    }
}

// ===================================
// Admin Dashboard
// ===================================
function loadAdminDashboard() {
    // Statistics Data (Hardcoded)
    const stats = {
        totalStudents: 5243,
        totalLecturers: 342,
        activeCourses: 156,
        revenue: '$12,458,230'
    };
    
    // Update stat cards
    updateStatCards(stats);
    
    // Load enrollment chart
    loadEnrollmentChart();
    
    // Load recent activities
    loadRecentActivities();
}

function updateStatCards(stats) {
    // DOM Manipulation: Update statistics displays
    const elements = {
        totalStudents: document.getElementById('statStudents'),
        totalLecturers: document.getElementById('statLecturers'),
        activeCourses: document.getElementById('statCourses'),
        revenue: document.getElementById('statRevenue')
    };
    
    Object.keys(elements).forEach(key => {
        if (elements[key]) {
            animateValue(elements[key], 0, stats[key], 1000);
        }
    });
}

// ===================================
// Student Dashboard
// ===================================
function loadStudentDashboard() {
    // Hardcoded student data
    const studentData = {
        enrolledCourses: 6,
        completedCredits: 72,
        gpa: 3.75,
        attendance: 92,
        upcomingAssignments: [
            { course: 'CS301', title: 'Algorithm Analysis', due: '2024-03-20' },
            { course: 'MATH250', title: 'Linear Algebra Project', due: '2024-03-22' },
            { course: 'PHYS201', title: 'Lab Report', due: '2024-03-25' }
        ],
        recentGrades: [
            { course: 'CS301', grade: 'A-', score: 92 },
            { course: 'MATH250', grade: 'A', score: 95 },
            { course: 'ENG102', grade: 'B+', score: 87 }
        ]
    };
    
    // Update student dashboard
    updateStudentInfo(studentData);
    loadTimetable();
    loadAttendanceChart();
}

// ===================================
// Lecturer Dashboard
// ===================================
function loadLecturerDashboard() {
    // Hardcoded lecturer data
    const lecturerData = {
        coursesTeaching: 4,
        totalStudents: 186,
        officeHours: 'Mon, Wed 2-4 PM',
        upcomingLectures: [
            { course: 'CS301', topic: 'Graph Algorithms', time: '10:00 AM', room: 'Hall A' },
            { course: 'CS405', topic: 'Machine Learning Basics', time: '2:00 PM', room: 'Lab 3' }
        ]
    };
    
    updateLecturerInfo(lecturerData);
}

// ===================================
// Chart.js Integration
// ===================================
function initializeCharts() {
    // Only load if Chart.js is available
    if (typeof Chart === 'undefined') {
        console.warn('Chart.js not loaded');
        return;
    }
    
    const user = Auth.getCurrentUser();
    if (!user) return;
    
    if (user.role === 'admin') {
        loadEnrollmentChart();
        loadRevenueChart();
        loadDepartmentChart();
    } else if (user.role === 'student') {
        loadGPAChart();
        loadAttendanceChart();
    }
}

function loadEnrollmentChart() {
    const ctx = document.getElementById('enrollmentChart');
    if (!ctx) return;
    
    // Simulated enrollment data
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['2019', '2020', '2021', '2022', '2023', '2024'],
            datasets: [{
                label: 'Student Enrollment',
                data: [3200, 3800, 4200, 4800, 5100, 5243],
                borderColor: '#00c853',
                backgroundColor: 'rgba(0, 200, 83, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

function loadRevenueChart() {
    const ctx = document.getElementById('revenueChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Q1', 'Q2', 'Q3', 'Q4'],
            datasets: [{
                label: 'Revenue (Millions)',
                data: [2.5, 3.1, 2.8, 3.8],
                backgroundColor: [
                    'rgba(26, 35, 126, 0.8)',
                    'rgba(0, 200, 83, 0.8)',
                    'rgba(26, 35, 126, 0.8)',
                    'rgba(0, 200, 83, 0.8)'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

function loadDepartmentChart() {
    const ctx = document.getElementById('departmentChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Engineering', 'Business', 'Sciences', 'Arts', 'Medicine'],
            datasets: [{
                data: [35, 25, 20, 12, 8],
                backgroundColor: [
                    '#1a237e',
                    '#00c853',
                    '#283593',
                    '#69f0ae',
                    '#0d1642'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });
}

function loadGPAChart() {
    const ctx = document.getElementById('gpaChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['CS', 'Math', 'Physics', 'English', 'History', 'Chemistry'],
            datasets: [{
                label: 'Your GPA',
                data: [3.8, 3.5, 3.9, 3.2, 3.6, 3.7],
                borderColor: '#00c853',
                backgroundColor: 'rgba(0, 200, 83, 0.2)'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    beginAtZero: false,
                    min: 2,
                    max: 4
                }
            }
        }
    });
}

function loadAttendanceChart() {
    const ctx = document.getElementById('attendanceChart');
    if (!ctx) return;
    
    // Simulated attendance data
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Attendance %',
                data: [95, 92, 88, 94, 90, 93],
                backgroundColor: '#00c853'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

// ===================================
// Sidebar Functionality
// ===================================
function initializeSidebar() {
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    
    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', function() {
            sidebar.classList.toggle('collapsed');
            document.querySelector('.main-content').classList.toggle('expanded');
        });
    }
    
    // Active link highlighting
    const currentPage = window.location.pathname.split('/').pop();
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    
    sidebarLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });
}

// ===================================
// Widget Functions
// ===================================
function initializeWidgets() {
    // Notification system
    loadNotifications();
    
    // Calendar widget
    updateCalendarWidget();
    
    // Quick actions
    initializeQuickActions();
}

function loadNotifications() {
    const notificationsContainer = document.getElementById('notificationsList');
    if (!notificationsContainer) return;
    
    // Hardcoded notifications
    const notifications = [
        { id: 1, message: 'Assignment due in 2 days', type: 'warning', time: '2 hours ago' },
        { id: 2, message: 'New course materials uploaded', type: 'info', time: '5 hours ago' },
        { id: 3, message: 'Fee payment reminder', type: 'alert', time: '1 day ago' },
        { id: 4, message: 'Library book due tomorrow', type: 'warning', time: '1 day ago' }
    ];
    
    notificationsContainer.innerHTML = notifications.map(notif => `
        <div class="notification-item notification-${notif.type}">
            <div class="notification-content">
                <p>${notif.message}</p>
                <span class="notification-time">${notif.time}</span>
            </div>
            <button class="notification-dismiss" onclick="this.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `).join('');
}

function updateCalendarWidget() {
    const calendarWidget = document.getElementById('calendarWidget');
    if (!calendarWidget) return;
    
    const today = new Date();
    const currentMonth = today.toLocaleString('default', { month: 'long' });
    const currentYear = today.getFullYear();
    const currentDay = today.getDate();
    
    // Simple calendar display
    calendarWidget.innerHTML = `
        <div class="calendar-header">
            <button class="calendar-nav"><i class="fas fa-chevron-left"></i></button>
            <h4>${currentMonth} ${currentYear}</h4>
            <button class="calendar-nav"><i class="fas fa-chevron-right"></i></button>
        </div>
        <div class="calendar-grid">
            <!-- Generate calendar days -->
            ${generateCalendarDays(currentYear, today.getMonth())}
        </div>
    `;
}

function generateCalendarDays(year, month) {
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDay = new Date(year, month, 1).getDay();
    let html = '';
    
    // Day headers
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    days.forEach(day => {
        html += `<div class="calendar-day-header">${day}</div>`;
    });
    
    // Empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
        html += '<div class="calendar-day empty"></div>';
    }
    
    // Fill in days
    const today = new Date().getDate();
    for (let i = 1; i <= daysInMonth; i++) {
        const isToday = i === today ? 'today' : '';
        html += `<div class="calendar-day ${isToday}">${i}</div>`;
    }
    
    return html;
}

function initializeQuickActions() {
    // Quick action buttons
    document.querySelectorAll('.quick-action').forEach(button => {
        button.addEventListener('click', function() {
            const action = this.getAttribute('data-action');
            handleQuickAction(action);
        });
    });
}

function handleQuickAction(action) {
    switch(action) {
        case 'register-course':
            openModal('courseRegistrationModal');
            break;
        case 'view-timetable':
            window.location.href = 'timetable.html';
            break;
        case 'check-results':
            window.location.href = 'results.html';
            break;
        case 'pay-fees':
            window.location.href = 'fees.html';
            break;
        default:
            GlobalTech.showNotification('Action completed', 'success');
    }
}

// ===================================
// Utility Functions
// ===================================
function animateValue(element, start, end, duration) {
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        
        if (typeof end === 'string') {
            element.textContent = end.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        } else {
            element.textContent = value.toLocaleString();
        }
        
        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.textContent = typeof end === 'string' ? end : end.toLocaleString();
        }
    }
    
    requestAnimationFrame(update);
}

// ===================================
// Course Registration Simulation
// ===================================
function registerCourse(courseId) {
    const user = Auth.getCurrentUser();
    if (!user) return;
    
    // Get registered courses from localStorage
    const registeredCourses = JSON.parse(localStorage.getItem(`courses_${user.username}`) || '[]');
    
    // Check if already registered
    if (registeredCourses.includes(courseId)) {
        GlobalTech.showNotification('You are already registered for this course', 'warning');
        return;
    }
    
    // Add course
    registeredCourses.push(courseId);
    localStorage.setItem(`courses_${user.username}`, JSON.stringify(registeredCourses));
    
    GlobalTech.showNotification('Course registered successfully!', 'success');
    closeModal('courseRegistrationModal');
}

// ===================================
// GPA Calculator
// ===================================
function calculateGPA(grades) {
    const gradePoints = {
        'A+': 4.0, 'A': 4.0, 'A-': 3.7,
        'B+': 3.3, 'B': 3.0, 'B-': 2.7,
        'C+': 2.3, 'C': 2.0, 'C-': 1.7,
        'D+': 1.3, 'D': 1.0, 'F': 0.0
    };
    
    let totalPoints = 0;
    let totalCredits = 0;
    
    grades.forEach(course => {
        const points = gradePoints[course.grade] || 0;
        totalPoints += points * course.credits;
        totalCredits += course.credits;
    });
    
    return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : 0;
}

// Export dashboard functions
window.Dashboard = {
    registerCourse,
    calculateGPA,
    initializeDashboard
};