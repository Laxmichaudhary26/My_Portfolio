/* Simple portfolio interactions using beginner-friendly vanilla JS.
   Hooks into elements defined in your HTML without removing or changing any lines.
*/
document.addEventListener("DOMContentLoaded", () => {
  var htmlEl = document.documentElement
  var body = document.body

  var progressBar = document.querySelector(".scroll-progress")
  var themeBtn = document.getElementById("themeToggle")
  var particlesContainer = document.getElementById("particles")

  var easterEggOverlay = document.getElementById("easterEggOverlay")
  var easterEgg = document.getElementById("easterEgg")

  var mobileToggle = document.querySelector(".mobile-toggle")
  var navLinks = document.querySelector(".nav-links")
  var navAnchors = document.querySelectorAll(".nav-links a")

  var sections = document.querySelectorAll("section[id]")
  var greetingEl = document.getElementById("dynamicGreeting")

  var typedTextEl = document.getElementById("typed-text")
  // Note: the blinking cursor is already handled by CSS via .typing-cursor in your HTML

  var contactForm = document.querySelector(".contact-form")

  // 1) Scroll progress bar
  function updateProgress() {
    if (!progressBar) return
    var sTop = window.scrollY || document.documentElement.scrollTop
    var doc = document.documentElement
    var height = doc.scrollHeight - window.innerHeight
    var pct = height > 0 ? (sTop / height) * 100 : 0
    progressBar.style.width = pct + "%"
  }
  window.addEventListener("scroll", updateProgress)
  updateProgress()

  // 2) Theme toggle (persists to localStorage)
  function applyTheme(theme) {
    var icon = themeBtn ? themeBtn.querySelector("i") : null
    if (theme === "dark") {
      htmlEl.classList.add("dark") // uses your CSS variable theme
      body.classList.add("dark-mode") // optional, used by some footer styles
      if (icon) {
        icon.classList.remove("fa-moon")
        icon.classList.add("fa-sun")
      }
    } else {
      htmlEl.classList.remove("dark")
      body.classList.remove("dark-mode")
      if (icon) {
        icon.classList.remove("fa-sun")
        icon.classList.add("fa-moon")
      }
    }
  }

  var savedTheme = localStorage.getItem("theme")
  if (!savedTheme) {
    // Respect OS preference on first visit
    savedTheme = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
  }
  applyTheme(savedTheme)

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      var newTheme = htmlEl.classList.contains("dark") ? "light" : "dark"
      localStorage.setItem("theme", newTheme)
      applyTheme(newTheme)
    })
  }

  // 3) Background particles
  function createParticles(count) {
    if (!particlesContainer) return
    count = count || 50
    for (var i = 0; i < count; i++) {
      var p = document.createElement("div")
      p.className = "particle"
      // Randomize position and animation values for variety
      p.style.left = Math.random() * 100 + "%"
      p.style.top = Math.random() * 100 + "%"
      p.style.animationDelay = (Math.random() * 8).toFixed(2) + "s"
      p.style.animationDuration = (6 + Math.random() * 6).toFixed(2) + "s"
      particlesContainer.appendChild(p)
    }
  }
  createParticles(50)

  // 4) Easter egg (exposed as global functions to match inline HTML handlers)
  window.triggerEasterEgg = () => {
    if (!easterEgg || !easterEggOverlay) return

    // Basic overlay styles to ensure visibility
    easterEggOverlay.style.display = "block"
    easterEggOverlay.style.position = "fixed"
    easterEggOverlay.style.left = "0"
    easterEggOverlay.style.top = "0"
    easterEggOverlay.style.width = "100%"
    easterEggOverlay.style.height = "100%"
    easterEggOverlay.style.background = "rgba(0, 0, 0, 0.6)"
    easterEggOverlay.style.zIndex = "1002"

    // Modal styling
    easterEgg.style.display = "block"
    easterEgg.style.position = "fixed"
    easterEgg.style.left = "50%"
    easterEgg.style.top = "50%"
    easterEgg.style.transform = "translate(-50%, -50%)"
    easterEgg.style.background = "var(--card)"
    easterEgg.style.color = "var(--card-foreground)"
    easterEgg.style.padding = "1.25rem"
    easterEgg.style.borderRadius = "var(--radius)"
    easterEgg.style.boxShadow = "0 20px 60px rgba(0,0,0,0.35)"
    easterEgg.style.zIndex = "1003"
  }

  window.closeEasterEgg = () => {
    if (!easterEgg || !easterEggOverlay) return
    easterEgg.style.display = "none"
    easterEggOverlay.style.display = "none"
  }

  if (easterEggOverlay) {
    easterEggOverlay.addEventListener("click", window.closeEasterEgg)
  }

  // 5) Dynamic greeting
  function updateGreeting() {
    if (!greetingEl) return
    var hour = new Date().getHours()
    var msg = "Hello"
    if (hour < 12) msg = "Good morning"
    else if (hour < 18) msg = "Good afternoon"
    else msg = "Good evening"
    greetingEl.textContent = msg + ", I'm Laxmi Chaudhary"
  }
  updateGreeting()

  // 6) Typing effect
  var phrases = [
    "I build responsive UIs.",
    "I write accessible HTML.",
    "I style with modern CSS.",
    "I bring ideas to life with JavaScript.",
  ]
  var wordIndex = 0
  var charIndex = 0
  var deleting = false

  function typeLoop() {
    if (!typedTextEl) return

    var current = phrases[wordIndex]
    if (!deleting) {
      charIndex++
      typedTextEl.textContent = current.slice(0, charIndex)
      if (charIndex === current.length) {
        deleting = true
        setTimeout(typeLoop, 1200)
        return
      }
    } else {
      charIndex--
      typedTextEl.textContent = current.slice(0, charIndex)
      if (charIndex === 0) {
        deleting = false
        wordIndex = (wordIndex + 1) % phrases.length
      }
    }
    var delay = deleting ? 50 : 90
    setTimeout(typeLoop, delay)
  }
  if (typedTextEl) typeLoop()

  // 7) Mobile nav toggle
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active")
    })

    // Close menu when a link is clicked (useful on mobile)
    var links = navLinks.querySelectorAll("a")
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener("click", () => {
        navLinks.classList.remove("active")
      })
    }
  }

  // 8) Smooth scroll for in-page links
  var anchorLinks = document.querySelectorAll('a[href^="#"]')
  for (var j = 0; j < anchorLinks.length; j++) {
    anchorLinks[j].addEventListener("click", function (e) {
      var href = this.getAttribute("href")
      if (!href) return
      var id = href.slice(1)
      var target = document.getElementById(id)
      if (target) {
        e.preventDefault()
        target.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    })
  }

  // 9) Active nav link based on scroll position
  function setActiveLink() {
    var fromTop = (window.scrollY || document.documentElement.scrollTop) + 120 // offset for fixed header
    for (var k = 0; k < navAnchors.length; k++) {
      navAnchors[k].classList.remove("active")
    }
    for (var s = 0; s < sections.length; s++) {
      var sec = sections[s]
      var top = sec.offsetTop
      var bottom = top + sec.offsetHeight
      if (top <= fromTop && bottom > fromTop) {
        var id = sec.getAttribute("id")
        var active = document.querySelector('.nav-links a[href="#' + id + '"]')
        if (active) {
          active.classList.add("active")
        }
      }
    }
  }
  window.addEventListener("scroll", setActiveLink)
  setActiveLink()

  // 10) Reveal animations for elements
  var revealEls = document.querySelectorAll(".fade-in, .reveal-left, .reveal-right")
  if ("IntersectionObserver" in window && revealEls.length) {
    var revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible")
          }
        })
      },
      { threshold: 0.15 },
    )

    for (var r = 0; r < revealEls.length; r++) {
      revealObserver.observe(revealEls[r])
    }
  } else {
    for (var rv = 0; rv < revealEls.length; rv++) {
      revealEls[rv].classList.add("visible")
    }
  }

  // 11) Animate skill progress bars when visible
  var skillCards = document.querySelectorAll(".skill-card")
  if ("IntersectionObserver" in window && skillCards.length) {
    var skillObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate") // CSS uses this class to expand .skill-progress
            skillObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.3 },
    )

    for (var sc = 0; sc < skillCards.length; sc++) {
      skillObserver.observe(skillCards[sc])
    }
  } else {
    for (var sc2 = 0; sc2 < skillCards.length; sc2++) {
      skillCards[sc2].classList.add("animate")
    }
  }

  // 12) Contact form (basic validation + success message)
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault()
      var required = contactForm.querySelectorAll("input[required], textarea[required]")
      var valid = true

      for (var i = 0; i < required.length; i++) {
        var field = required[i]
        if (!field.value || !field.value.trim()) {
          field.style.borderColor = "var(--destructive)"
          valid = false
        } else {
          field.style.borderColor = "var(--border)"
        }
      }

      if (!valid) {
        alert("Please fill in all fields.")
        return
      }

      alert("Thanks! Your message has been sent.")
      contactForm.reset()
    })
  }

  // 13) Fix email social link if it lacks mailto:
  var emailLink = document.querySelector('.social-links a[title="Email"]')
  if (emailLink) {
    var href = emailLink.getAttribute("href") || ""
    if (!href.startsWith("mailto:")) {
      emailLink.setAttribute("href", "mailto:laxmichaudhary0803@gmail.com")
    }
  }
})
