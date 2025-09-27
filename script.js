// Mobile Navigation Toggle
const mobileToggle = document.querySelector(".mobile-toggle")
const navLinks = document.querySelector(".nav-links")

mobileToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active")
  const icon = mobileToggle.querySelector("i")
  icon.classList.toggle("fa-bars")
  icon.classList.toggle("fa-times")
})

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      const headerHeight = document.querySelector("header").offsetHeight
      const targetPosition = target.offsetTop - headerHeight

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      })

      // Close mobile menu if open
      navLinks.classList.remove("active")
      const icon = mobileToggle.querySelector("i")
      icon.classList.add("fa-bars")
      icon.classList.remove("fa-times")
    }
  })
})

// Header Background Change on Scroll
const header = document.querySelector("header")
window.addEventListener("scroll", () => {
  // Update scroll progress
  updateScrollProgress()

  // Header background change
  if (window.scrollY > 100) {
    header.style.background = "rgba(255, 255, 255, 0.95)"
    header.style.backdropFilter = "blur(10px)"
  } else {
    header.style.background = "var(--background)"
    header.style.backdropFilter = "none"
  }

  // Active navigation highlighting
  let current = ""
  const scrollPosition = window.scrollY + 200

  sections.forEach((section) => {
    const sectionTop = section.offsetTop
    const sectionHeight = section.clientHeight

    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      current = section.getAttribute("id")
    }
  })

  navItems.forEach((item) => {
    item.classList.remove("active")
    if (item.getAttribute("href") === `#${current}`) {
      item.classList.add("active")
    }
  })

  // Parallax effect for hero
  const scrolled = window.pageYOffset
  const hero = document.querySelector(".hero")
  const rate = scrolled * -0.3

  if (hero) {
    hero.style.transform = `translateY(${rate}px)`
  }
})

// Intersection Observer for Fade-in Animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible")
    }
  })
}, observerOptions)

// Observe all fade-in and reveal elements
document.querySelectorAll(".fade-in, .reveal-left, .reveal-right").forEach((el) => {
  observer.observe(el)
})

// Scroll Progress Indicator
function updateScrollProgress() {
  const scrollTop = window.pageYOffset
  const docHeight = document.body.scrollHeight - window.innerHeight
  const scrollPercent = (scrollTop / docHeight) * 100
  document.querySelector(".scroll-progress").style.width = scrollPercent + "%"
}

// Enhanced Particle Animation with new colors
function createParticles() {
  const particlesContainer = document.getElementById("particles")
  const particleCount = 60

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div")
    particle.className = "particle"
    particle.style.left = Math.random() * 100 + "%"
    particle.style.top = Math.random() * 100 + "%"
    particle.style.animationDelay = Math.random() * 8 + "s"
    particle.style.animationDuration = Math.random() * 4 + 4 + "s"

    // Add variety to particle sizes and colors
    const size = Math.random() * 4 + 3
    particle.style.width = size + "px"
    particle.style.height = size + "px"

    particlesContainer.appendChild(particle)
  }
}

// Contact Form Handling
const contactForm = document.querySelector(".contact-form")
contactForm.addEventListener("submit", (e) => {
  e.preventDefault()

  // Get form data
  const formData = new FormData(contactForm)
  const name = contactForm.querySelector('input[placeholder="Your Name"]').value
  const email = contactForm.querySelector('input[placeholder="Your Email"]').value
  const subject = contactForm.querySelector('input[placeholder="Subject"]').value
  const message = contactForm.querySelector("textarea").value

  // Simple validation
  if (!name || !email || !subject || !message) {
    showNotification("Please fill in all fields", "error")
    return
  }

  if (!isValidEmail(email)) {
    showNotification("Please enter a valid email address", "error")
    return
  }

  // Simulate form submission
  const submitButton = contactForm.querySelector(".submit-button")
  const originalText = submitButton.textContent

  submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...'
  submitButton.disabled = true

  setTimeout(() => {
    showNotification("Thank you for your message! I'll get back to you soon.", "success")
    contactForm.reset()
    submitButton.textContent = originalText
    submitButton.disabled = false
  }, 2000)
})

// Email validation helper
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Typing Animation for Hero Section
const heroTitle = document.querySelector(".hero h1")
const originalText = heroTitle.textContent
heroTitle.textContent = ""

function typeWriter(text, element, speed = 100) {
  let i = 0
  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i)
      i++
      setTimeout(type, speed)
    }
  }
  type()
}

// Dynamic Greeting Based on Time
function setDynamicGreeting() {
  const now = new Date()
  const hour = now.getHours()
  const greetingElement = document.getElementById("dynamicGreeting")

  let greeting
  if (hour < 12) {
    greeting = "Good morning! ☀️"
  } else if (hour < 17) {
    greeting = "Good afternoon! 🌤️"
  } else {
    greeting = "Good evening! 🌙"
  }

  greetingElement.textContent = greeting
}

// Typing Animation for Hero Section
const typingTexts = [
  "Passionate about creating beautiful, responsive web experiences",
  "Building modern websites with clean code and great UX",
  "Learning new technologies and growing as a developer",
  "Ready to bring your ideas to life with code",
]

let textIndex = 0
let charIndex = 0
let isDeleting = false
const typedTextElement = document.getElementById("typed-text")
const typingSpeed = 100
const deletingSpeed = 50
const pauseTime = 2000

function typeText() {
  const currentText = typingTexts[textIndex]

  if (isDeleting) {
    typedTextElement.textContent = currentText.substring(0, charIndex - 1)
    charIndex--
  } else {
    typedTextElement.textContent = currentText.substring(0, charIndex + 1)
    charIndex++
  }

  let typeSpeed = isDeleting ? deletingSpeed : typingSpeed

  if (!isDeleting && charIndex === currentText.length) {
    typeSpeed = pauseTime
    isDeleting = true
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false
    textIndex = (textIndex + 1) % typingTexts.length
  }

  setTimeout(typeText, typeSpeed)
}

// Skill Progress Animation
function animateSkillProgress() {
  const skillCards = document.querySelectorAll(".skill-card")
  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate")
        }
      })
    },
    { threshold: 0.5 },
  )

  skillCards.forEach((card) => {
    skillObserver.observe(card)
  })
}

// Easter Egg Feature
let clickCount = 0
function triggerEasterEgg() {
  clickCount++
  if (clickCount === 5) {
    showEasterEgg()
    clickCount = 0
  }
}

function showEasterEgg() {
  const overlay = document.getElementById("easterEggOverlay")
  const easterEgg = document.getElementById("easterEgg")

  overlay.style.display = "block"
  easterEgg.style.display = "block"

  // Add confetti effect
  createConfetti()
}

function closeEasterEgg() {
  const overlay = document.getElementById("easterEggOverlay")
  const easterEgg = document.getElementById("easterEgg")

  overlay.style.display = "none"
  easterEgg.style.display = "none"
}

function createConfetti() {
  const colors = ["#3b82f6", "#06b6d4", "#10b981", "#f59e0b", "#ef4444"]

  for (let i = 0; i < 150; i++) {
    const confetti = document.createElement("div")
    confetti.style.position = "fixed"
    confetti.style.left = Math.random() * 100 + "vw"
    confetti.style.top = "-10px"
    confetti.style.width = Math.random() * 8 + 6 + "px"
    confetti.style.height = Math.random() * 8 + 6 + "px"
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)]
    confetti.style.borderRadius = Math.random() > 0.5 ? "50%" : "0"
    confetti.style.zIndex = "10000"
    confetti.style.pointerEvents = "none"
    confetti.style.boxShadow = `0 0 6px ${colors[Math.floor(Math.random() * colors.length)]}`

    document.body.appendChild(confetti)

    const animation = confetti.animate(
      [
        { transform: "translateY(-10px) rotate(0deg)", opacity: 1 },
        { transform: `translateY(100vh) rotate(${Math.random() * 720}deg)`, opacity: 0 },
      ],
      {
        duration: Math.random() * 3000 + 2000,
        easing: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      },
    )

    animation.onfinish = () => confetti.remove()
  }
}

function showNotification(message, type) {
  const notification = document.createElement("div")
  notification.className = `notification ${type}`
  notification.textContent = message
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: var(--radius);
        color: white;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        ${type === "success" ? "background: #10b981;" : "background: #ef4444;"}
    `

  document.body.appendChild(notification)

  setTimeout(() => {
    notification.style.transform = "translateX(0)"
  }, 100)

  setTimeout(() => {
    notification.style.transform = "translateX(100%)"
    setTimeout(() => notification.remove(), 300)
  }, 3000)
}

// Dark/Light Mode Toggle
const themeToggle = document.getElementById("themeToggle")
const body = document.body
const themeIcon = themeToggle.querySelector("i")

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem("theme") || "light"
if (currentTheme === "dark") {
  body.classList.add("dark-theme")
  themeIcon.classList.replace("fa-moon", "fa-sun")
}

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark-theme")
  const isDark = body.classList.contains("dark-theme")

  if (isDark) {
    themeIcon.classList.replace("fa-moon", "fa-sun")
    localStorage.setItem("theme", "dark")
  } else {
    themeIcon.classList.replace("fa-sun", "fa-moon")
    localStorage.setItem("theme", "light")
  }
})

// Active Navigation Link Highlighting
const sections = document.querySelectorAll("section[id]")
const navItems = document.querySelectorAll(".nav-links a")

// Add loading animation
window.addEventListener("load", () => {
  document.body.classList.add("loaded")

  // Initialize all features
  setDynamicGreeting()
  setTimeout(typeText, 1000)
  createParticles()
  animateSkillProgress()

  // Add smooth entrance animation for hero elements
  setTimeout(() => {
    const heroElements = document.querySelectorAll(".hero .container > *")
    heroElements.forEach((el, index) => {
      setTimeout(() => {
        el.style.opacity = "1"
        el.style.transform = "translateY(0)"
      }, index * 200)
    })
  }, 500)
})

// Add CSS for loading state
const loadingStyle = document.createElement("style")
loadingStyle.textContent = `
    body {
        opacity: 0;
        transition: opacity 0.8s ease;
    }
    
    body.loaded {
        opacity: 1;
    }
`
document.head.appendChild(loadingStyle)

// Add CSS for dark theme and easter egg
const uniqueStyles = document.createElement("style")
uniqueStyles.textContent = `
    .dark-theme {
        --background: #0f172a;
        --foreground: #f1f5f9;
        --card: rgba(30, 41, 59, 0.8);
        --card-foreground: #f1f5f9;
        --muted: #1e293b;
        --muted-foreground: #94a3b8;
        --border: #334155;
        --input: #1e293b;
        --ring: rgba(59, 130, 246, 0.3);
        --primary: #3b82f6;
        --accent: #06b6d4;
    }
    
    .dark-theme .skill-card,
    .dark-theme .project-card {
        background: rgba(30, 41, 59, 0.6);
        backdrop-filter: blur(15px);
        border: 1px solid rgba(59, 130, 246, 0.2);
    }
    
    .dark-theme .hero {
        background: linear-gradient(135deg, #1e293b 0%, #0f172a 50%, #111827 100%);
    }
    
    body {
        opacity: 0;
        transition: opacity 0.8s ease;
    }
    
    body.loaded {
        opacity: 1;
    }
    
    .hero .container > * {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
    }
    
    .easter-egg-overlay {
        display: none;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        backdrop-filter: blur(5px);
        z-index: 9999;
    }
    
    .easter-egg {
        display: none;
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: var(--card);
        padding: 2rem;
        border-radius: 15px;
        text-align: center;
        z-index: 10000;
        border: 2px solid #3b82f6;
        box-shadow: 0 20px 40px rgba(59, 130, 246, 0.3);
        backdrop-filter: blur(10px);
    }
    
    .easter-egg h3 {
        color: #3b82f6;
        margin-bottom: 1rem;
        font-family: 'Montserrat', sans-serif;
    }
    
    .easter-egg p {
        color: var(--card-foreground);
        margin-bottom: 1rem;
    }
`
document.head.appendChild(uniqueStyles)
