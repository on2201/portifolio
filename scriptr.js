// ===== PORTFOLIO DATA =====
const portfolioData = {
    skills: [
        { name: 'Python (Django)', icon: 'fab fa-python' },
        { name: 'JavaScript (React)', icon: 'fab fa-js' },
        { name: 'PHP (Laravel)', icon: 'fab fa-php' },
        { name: 'MySQL', icon: 'fas fa-database' },
        { name: 'Git/GitHub', icon: 'fab fa-git-alt' },
        { name: 'Android Studio', icon: 'fas fa-mobile-alt' },
        { name: 'REST APIs', icon: 'fas fa-code-branch' },
        { name: 'Firebase', icon: 'fas fa-cloud' }
    ],
    
    projects: [
        {
            title: 'Campus Ride-Share',
            description: 'Web app for Zetech students to coordinate transport from Ruiru to hostels. Reduces wait time and connects riders.',
            stack: ['PHP', 'MySQL', 'Leaflet'],
            icon: 'fa-car',
            link: '#',
            linkText: 'Live Demo'
        },
        {
            title: 'Smart Inventory (duka)',
            description: 'Automated system for local "dukas" to track stock via mobile alerts. Helps shop owners avoid stockouts.',
            stack: ['Flutter', 'Firebase', 'FCM'],
            icon: 'fa-boxes',
            link: '#',
            linkText: 'Case Study'
        },
        {
            title: 'TaskFlow',
            description: 'Simple project management tool with Kanban board, built for software engineering group assignments.',
            stack: ['React', 'Node.js', 'MongoDB'],
            icon: 'fa-tasks',
            link: '#',
            linkText: 'GitHub Repo'
        }
    ],
    
    achievements: [
        { text: '2nd place – Zetech Hackathon 2025 (campus ride category)', icon: 'fa-medal' },
        { text: 'Tech lead · Google Developer Student Club (Zetech) 2024/25', icon: 'fa-users' },
        { text: 'ALX Africa software engineering scholar', icon: 'fa-certificate' }
    ]
};

// ===== DOM ELEMENTS =====
const skillsGrid = document.getElementById('skillsGrid');
const projectGrid = document.getElementById('projectGrid');
const achievementsList = document.getElementById('achievementsList');
const visitorCounter = document.getElementById('visitorCounter');
const resumeBtn = document.getElementById('resumeBtn');

// ===== LOADING STATES =====
function showLoading(container, type = 'grid') {
    if (type === 'grid') {
        container.innerHTML = `
            <div class="loading-spinner">
                <div class="spinner"></div>
                <p>Loading content...</p>
            </div>
        `;
    }
}

// ===== RENDER SKILLS =====
function renderSkills() {
    if (!skillsGrid) return;
    
    skillsGrid.innerHTML = ''; // Clear loading state
    
    portfolioData.skills.forEach(skill => {
        const skillElement = document.createElement('span');
        skillElement.className = 'skill-tag';
        skillElement.innerHTML = `<i class="${skill.icon}" style="margin-right: 6px;"></i>${skill.name}`;
        skillsGrid.appendChild(skillElement);
    });
}

// ===== RENDER PROJECTS =====
function renderProjects() {
    if (!projectGrid) return;
    
    projectGrid.innerHTML = ''; // Clear any loading state
    
    portfolioData.projects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        
        // Create stack HTML
        const stackHTML = project.stack.map(tech => `<span>${tech}</span>`).join('');
        
        projectCard.innerHTML = `
            <div class="project-icon"><i class="fas ${project.icon}"></i></div>
            <h3>${project.title}</h3>
            <p class="project-desc">${project.description}</p>
            <div class="project-stack">${stackHTML}</div>
            <a href="${project.link}" class="project-link" target="_blank">
                ${project.linkText} <i class="fas fa-arrow-right"></i>
            </a>
        `;
        
        projectGrid.appendChild(projectCard);
    });
}

// ===== RENDER ACHIEVEMENTS =====
function renderAchievements() {
    if (!achievementsList) return;
    
    achievementsList.innerHTML = ''; // Clear any loading state
    
    const achievementList = document.createElement('ul');
    achievementList.className = 'achievement-list';
    
    portfolioData.achievements.forEach(achievement => {
        const li = document.createElement('li');
        li.innerHTML = `<i class="fas ${achievement.icon}"></i> ${achievement.text}`;
        achievementList.appendChild(li);
    });
    
    achievementsList.appendChild(achievementList);
}

// ===== VISITOR COUNTER (simulated) =====
function updateVisitorCounter() {
    if (!visitorCounter) return;
    
    // Get stored count or initialize
    let count = localStorage.getItem('visitorCount');
    
    if (count) {
        count = parseInt(count) + 1;
    } else {
        count = 1;
    }
    
    // Store the new count
    localStorage.setItem('visitorCount', count);
    
    // Format and display
    const formattedCount = count.toString().padStart(6, '0');
    visitorCounter.innerHTML = `👁️ Visitor #${formattedCount}`;
}

// ===== RESUME BUTTON INTERACTION =====
function setupResumeButton() {
    if (!resumeBtn) return;
    
    resumeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        // You can replace this with actual resume link
        alert('📄 Resume download would start here.\nIn a real implementation, this would link to your actual resume PDF.');
        
        // Track click (you could send to analytics)
        console.log('Resume button clicked at:', new Date().toISOString());
    });
}

// ===== SMOOTH SCROLLING =====
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            if (href !== '#') {
                e.preventDefault();
                
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// ===== LAZY LOAD IMAGES (if any were added) =====
function setupLazyLoading() {
    if ('loading' in HTMLImageElement.prototype) {
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => {
            img.src = img.dataset.src;
        });
    } else {
        // Fallback for browsers that don't support lazy loading
        // You could implement a library like lozad.js here
        console.log('Lazy loading not supported');
    }
}

// ===== ANIMATE ON SCROLL (simple implementation) =====
function setupScrollAnimation() {
    const elements = document.querySelectorAll('.project-card, .skill-tag, .edu-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(element);
    });
}

// ===== THEME TOGGLE (optional) =====
function setupThemeToggle() {
    // This is a placeholder for potential dark mode toggle
    // You could implement this if desired
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio site loaded');
    
    // Show loading states briefly (simulate network)
    showLoading(skillsGrid, 'grid');
    showLoading(projectGrid, 'grid');
    
    // Simulate network delay (remove in production)
    setTimeout(() => {
        // Render all content
        renderSkills();
        renderProjects();
        renderAchievements();
        
        // Update visitor counter
        updateVisitorCounter();
        
        // Setup interactions
        setupResumeButton();
        setupSmoothScrolling();
        setupLazyLoading();
        setupScrollAnimation();
        setupThemeToggle();
        
        console.log('All content rendered');
    }, 300); // Small delay to show loading states
});

// ===== ERROR HANDLING =====
window.addEventListener('error', (e) => {
    console.error('Page error:', e.error);
    
    // You could send this to an error tracking service
    // e.g., Sentry, LogRocket, etc.
});

// ===== SERVICE WORKER REGISTRATION (for offline capability) =====
if ('serviceWorker' in navigator && location.hostname !== 'localhost') {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(registrationError => {
            console.log('SW registration failed:', registrationError);
        });
    });
}

// ===== EXPORT FOR TESTING (if needed) =====
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { portfolioData, renderSkills, renderProjects };
}