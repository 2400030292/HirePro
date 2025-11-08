// Enhanced professional data with more details
const professionals = [
  {
    id: 1,
    name: "John Doe",
    expertise: "Full Stack Developer",
    category: "developer",
    rating: 4.8,
    price: "$65/hr",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop&crop=face",
    skills: ["React", "Node.js", "MongoDB", "AWS"],
    description: "Experienced full-stack developer with 5+ years building scalable web applications.",
    location: "San Francisco, CA",
    reviews: 127,
    responseTime: "1 hour"
  },
  {
    id: 2,
    name: "Jane Smith",
    expertise: "UI/UX Designer",
    category: "designer",
    rating: 4.9,
    price: "$55/hr",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=200&fit=crop&crop=face",
    skills: ["Figma", "Adobe Creative Suite", "User Research", "Prototyping"],
    description: "Creative designer specializing in user-centered design and modern interfaces.",
    location: "New York, NY",
    reviews: 89,
    responseTime: "2 hours"
  },
  {
    id: 3,
    name: "Mike Johnson",
    expertise: "Math & Science Tutor",
    category: "tutor",
    rating: 4.7,
    price: "$45/hr",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=200&fit=crop&crop=face",
    skills: ["Mathematics", "Physics", "Chemistry", "SAT Prep"],
    description: "Passionate educator with 8+ years helping students achieve academic excellence.",
    location: "Boston, MA",
    reviews: 156,
    responseTime: "30 minutes"
  },
  {
    id: 4,
    name: "Anna Lee",
    expertise: "Wedding Photographer",
    category: "photographer",
    rating: 4.8,
    price: "$120/hr",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=200&fit=crop&crop=face",
    skills: ["Wedding Photography", "Portrait", "Photo Editing", "Drone Photography"],
    description: "Award-winning photographer capturing life's most precious moments with artistic flair.",
    location: "Los Angeles, CA",
    reviews: 203,
    responseTime: "4 hours"
  },
  {
    id: 5,
    name: "David Chen",
    expertise: "Mobile App Developer",
    category: "developer",
    rating: 4.6,
    price: "$70/hr",
    image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=300&h=200&fit=crop&crop=face",
    skills: ["React Native", "Flutter", "iOS", "Android"],
    description: "Mobile development expert creating innovative apps for iOS and Android platforms.",
    location: "Seattle, WA",
    reviews: 94,
    responseTime: "2 hours"
  },
  {
    id: 6,
    name: "Sarah Wilson",
    expertise: "Brand Designer",
    category: "designer",
    rating: 4.9,
    price: "$60/hr",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=200&fit=crop&crop=face",
    skills: ["Brand Identity", "Logo Design", "Marketing Materials", "Typography"],
    description: "Strategic brand designer helping businesses create compelling visual identities.",
    location: "Austin, TX",
    reviews: 78,
    responseTime: "1 hour"
  }
];

// Current filter state
let currentFilter = 'all';
let currentProfessionals = [...professionals];

// DOM elements
const loginPage = document.getElementById('loginPage');
const mainApp = document.getElementById('mainApp');
const loginForm = document.getElementById('loginForm');
const cardsContainer = document.getElementById('cardsContainer');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
  // Add login form event listener
  if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
  }
  
  // Add smooth scrolling for navigation links
  addSmoothScrolling();
  
  // Add intersection observer for animations
  addScrollAnimations();
});

// Handle login form submission
function handleLogin(e) {
  e.preventDefault();
  
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  
  // Simple validation
  if (email && password) {
    // Add loading animation to button
    const loginBtn = document.querySelector('.login-btn');
    const originalContent = loginBtn.innerHTML;
    loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing In...';
    loginBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
      // Hide login page and show main app
      loginPage.style.display = 'none';
      mainApp.style.display = 'block';
      
      // Initialize main app
      displayProfessionals(professionals);
      
      // Add welcome animation
      mainApp.style.opacity = '0';
      mainApp.style.animation = 'fadeIn 0.8s ease-out forwards';
      
    }, 2000);
  }
}

// Show signup form (placeholder)
function showSignup() {
  alert('Signup functionality would be implemented here!');
}

// Toggle password visibility
function togglePassword() {
  const passwordInput = document.getElementById('password');
  const toggleIcon = document.querySelector('.toggle-password');
  
  if (passwordInput.type === 'password') {
    passwordInput.type = 'text';
    toggleIcon.classList.remove('fa-eye');
    toggleIcon.classList.add('fa-eye-slash');
  } else {
    passwordInput.type = 'password';
    toggleIcon.classList.remove('fa-eye-slash');
    toggleIcon.classList.add('fa-eye');
  }
}

// Display professionals with enhanced cards
function displayProfessionals(list) {
  if (!cardsContainer) return;
  
  cardsContainer.innerHTML = "";

  if (list.length === 0) {
    cardsContainer.innerHTML = `
      <div class="no-results">
        <i class="fas fa-search"></i>
        <h3>No professionals found</h3>
        <p>Try adjusting your search criteria</p>
      </div>
    `;
    return;
  }

  list.forEach((pro, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.style.animationDelay = `${index * 0.1}s`;
    
    card.innerHTML = `
      <img src="${pro.image}" alt="${pro.name}" loading="lazy">
      <div class="card-content">
        <h3>${pro.name}</h3>
        <p class="expertise">${pro.expertise}</p>
        <p class="description">${pro.description}</p>
        <div class="skills">
          ${pro.skills.slice(0, 3).map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
        </div>
        <div class="card-stats">
          <div class="stat-item">
            <i class="fas fa-map-marker-alt"></i>
            <span>${pro.location}</span>
          </div>
          <div class="stat-item">
            <i class="fas fa-clock"></i>
            <span>Responds in ${pro.responseTime}</span>
          </div>
        </div>
        <div class="card-footer">
          <div class="price-rating">
            <div class="price">${pro.price}</div>
            <div class="rating">
              <i class="fas fa-star"></i>
              <span>${pro.rating}</span>
              <span class="reviews">(${pro.reviews})</span>
            </div>
          </div>
          <button class="hire-btn" onclick="hireProfessional(${pro.id})">
            <i class="fas fa-paper-plane"></i>
            Hire Now
          </button>
        </div>
      </div>
    `;
    
    // Add click event for card expansion
    card.addEventListener('click', (e) => {
      if (!e.target.closest('.hire-btn')) {
        showProfessionalDetails(pro);
      }
    });
    
    cardsContainer.appendChild(card);
  });
  
  // Add stagger animation to cards
  animateCards();
}

// Animate cards on load
function animateCards() {
  const cards = document.querySelectorAll('.card');
  cards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    
    setTimeout(() => {
      card.style.transition = 'all 0.6s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, index * 100);
  });
}

// Enhanced search functionality
function searchProfessionals() {
  const query = document.getElementById("searchInput").value.toLowerCase().trim();
  
  if (query === '') {
    displayProfessionals(currentFilter === 'all' ? professionals : 
      professionals.filter(p => p.category === currentFilter));
    return;
  }
  
  const filtered = professionals.filter((p) => {
    const matchesQuery = 
      p.name.toLowerCase().includes(query) ||
      p.expertise.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.skills.some(skill => skill.toLowerCase().includes(query)) ||
      p.location.toLowerCase().includes(query);
    
    const matchesFilter = currentFilter === 'all' || p.category === currentFilter;
    
    return matchesQuery && matchesFilter;
  });
  
  currentProfessionals = filtered;
  displayProfessionals(filtered);
  
  // Add search animation
  const searchBtn = document.querySelector('.search-btn');
  searchBtn.style.transform = 'scale(0.95)';
  setTimeout(() => {
    searchBtn.style.transform = 'scale(1)';
  }, 150);
}

// Filter professionals by category
function filterProfessionals(category) {
  currentFilter = category;
  
  // Update active filter button
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  event.target.classList.add('active');
  
  const query = document.getElementById("searchInput")?.value.toLowerCase() || '';
  
  let filtered = category === 'all' ? professionals : 
    professionals.filter(p => p.category === category);
  
  if (query) {
    filtered = filtered.filter((p) =>
      p.name.toLowerCase().includes(query) ||
      p.expertise.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.skills.some(skill => skill.toLowerCase().includes(query))
    );
  }
  
  currentProfessionals = filtered;
  displayProfessionals(filtered);
}

// Show professional details in modal
function showProfessionalDetails(professional) {
  const modal = document.createElement('div');
  modal.className = 'professional-modal';
  modal.innerHTML = `
    <div class="modal-content">
      <button class="modal-close" onclick="closeModal()">&times;</button>
      <div class="modal-header">
        <img src="${professional.image}" alt="${professional.name}">
        <div class="modal-info">
          <h2>${professional.name}</h2>
          <p class="modal-expertise">${professional.expertise}</p>
          <div class="modal-rating">
            <i class="fas fa-star"></i>
            <span>${professional.rating}</span>
            <span>(${professional.reviews} reviews)</span>
          </div>
          <div class="modal-location">
            <i class="fas fa-map-marker-alt"></i>
            <span>${professional.location}</span>
          </div>
        </div>
        <div class="modal-price">
          <span class="price-label">Starting at</span>
          <span class="price-value">${professional.price}</span>
        </div>
      </div>
      <div class="modal-body">
        <div class="modal-section">
          <h3>About</h3>
          <p>${professional.description}</p>
        </div>
        <div class="modal-section">
          <h3>Skills</h3>
          <div class="skills-list">
            ${professional.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
          </div>
        </div>
        <div class="modal-section">
          <h3>Response Time</h3>
          <p><i class="fas fa-clock"></i> Typically responds in ${professional.responseTime}</p>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn-secondary" onclick="closeModal()">Close</button>
        <button class="btn-primary" onclick="hireProfessional(${professional.id})">
          <i class="fas fa-paper-plane"></i>
          Hire ${professional.name}
        </button>
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  // Add animation
  setTimeout(() => {
    modal.classList.add('show');
  }, 10);
}

// Close modal
function closeModal() {
  const modal = document.querySelector('.professional-modal');
  if (modal) {
    modal.classList.remove('show');
    setTimeout(() => {
      modal.remove();
    }, 300);
  }
}

// Hire professional
function hireProfessional(professionalId) {
  const professional = professionals.find(p => p.id === professionalId);
  
  // Close modal if open
  closeModal();
  
  // Show hire confirmation
  const notification = document.createElement('div');
  notification.className = 'notification success';
  notification.innerHTML = `
    <i class="fas fa-check-circle"></i>
    <div>
      <h4>Hire Request Sent!</h4>
      <p>Your request to hire ${professional.name} has been sent successfully.</p>
    </div>
    <button onclick="this.parentElement.remove()">&times;</button>
  `;
  
  document.body.appendChild(notification);
  
  // Auto remove notification
  setTimeout(() => {
    if (notification.parentElement) {
      notification.remove();
    }
  }, 5000);
}

// Add smooth scrolling to navigation links
function addSmoothScrolling() {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
      if (this.getAttribute('href').startsWith('#')) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
          
          // Update active nav link
          document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
          this.classList.add('active');
        }
      }
    });
  });
}

// Add scroll animations
function addScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
      }
    });
  }, observerOptions);
  
  // Observe sections for animation
  setTimeout(() => {
    document.querySelectorAll('.categories, .about, .hero').forEach(section => {
      observer.observe(section);
    });
  }, 1000);
}

// Add search input event listener
document.addEventListener('DOMContentLoaded', function() {
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        searchProfessionals();
      }
    });
    
    // Add real-time search with debouncing
    let searchTimeout;
    searchInput.addEventListener('input', function() {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        if (mainApp.style.display !== 'none') {
          searchProfessionals();
        }
      }, 300);
    });
  }
});

// Add additional CSS for new components
const additionalStyles = `
<style>
.skill-tag {
  display: inline-block;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  padding: 0.2rem 0.5rem;
  border-radius: 15px;
  font-size: 0.8rem;
  margin: 0.1rem;
}

.card-stats {
  margin: 1rem 0;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
}

.stat-item i {
  color: #667eea;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #eee;
}

.price-rating {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.reviews {
  color: #999;
  font-size: 0.9rem;
}

.hire-btn {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
}

.hire-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.3);
}

.professional-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.8);
  z-index: 10000;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.professional-modal.show {
  opacity: 1;
}

.modal-content {
  background: white;
  border-radius: 20px;
  max-width: 600px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  position: relative;
  transform: scale(0.9);
  transition: transform 0.3s ease;
}

.professional-modal.show .modal-content {
  transform: scale(1);
}

.modal-close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #999;
  z-index: 1;
}

.modal-header {
  display: flex;
  padding: 2rem;
  gap: 1rem;
  border-bottom: 1px solid #eee;
}

.modal-header img {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
}

.modal-info {
  flex: 1;
}

.modal-info h2 {
  margin-bottom: 0.5rem;
}

.modal-expertise {
  color: #667eea;
  font-weight: 500;
  margin-bottom: 0.5rem;
}

.modal-rating {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  color: #feca57;
  margin-bottom: 0.5rem;
}

.modal-location {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  color: #666;
}

.modal-price {
  text-align: right;
}

.price-label {
  display: block;
  color: #666;
  font-size: 0.9rem;
}

.price-value {
  font-size: 1.5rem;
  font-weight: 700;
  color: #333;
}

.modal-body {
  padding: 2rem;
}

.modal-section {
  margin-bottom: 1.5rem;
}

.modal-section h3 {
  margin-bottom: 1rem;
  color: #333;
}

.skills-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.modal-footer {
  display: flex;
  gap: 1rem;
  padding: 1rem 2rem 2rem;
}

.btn-secondary {
  flex: 1;
  padding: 1rem;
  border: 2px solid #ddd;
  background: white;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 500;
}

.btn-primary {
  flex: 2;
  padding: 1rem;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border: none;
  border-radius: 10px;
  color: white;
  cursor: pointer;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.notification {
  position: fixed;
  top: 20px;
  right: 20px;
  background: white;
  border-radius: 10px;
  padding: 1rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  gap: 1rem;
  min-width: 300px;
  z-index: 10001;
  animation: slideInRight 0.3s ease;
}

.notification.success {
  border-left: 4px solid #4ecdc4;
}

.notification i {
  color: #4ecdc4;
  font-size: 1.5rem;
}

.notification h4 {
  margin-bottom: 0.2rem;
  color: #333;
}

.notification p {
  color: #666;
  margin: 0;
  font-size: 0.9rem;
}

.notification button {
  background: none;
  border: none;
  font-size: 1.2rem;
  color: #999;
  cursor: pointer;
  margin-left: auto;
}

@keyframes slideInRight {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

.no-results {
  grid-column: 1 / -1;
  text-align: center;
  padding: 3rem;
  color: #666;
}

.no-results i {
  font-size: 3rem;
  margin-bottom: 1rem;
  color: #ddd;
}

.animate-in {
  animation: fadeInUp 0.8s ease forwards;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
`;

// Inject additional styles
document.head.insertAdjacentHTML('beforeend', additionalStyles);
