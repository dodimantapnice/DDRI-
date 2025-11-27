// ============ LOGIN CHECK ============
function checkLoginStatus() {
  const isLoggedIn = localStorage.getItem("isLoggedIn")
  if (!isLoggedIn) {
    window.location.href = "login.html"
    return false
  }
  return true
}

// Check login on page load
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", checkLoginStatus)
} else {
  checkLoginStatus()
}

// ============ PAGE LOAD ANIMATION ============
window.addEventListener("load", () => {
  document.body.style.opacity = "1"
  console.log("[v0] Page loaded and animations started")
})

document.body.style.opacity = "0"
document.body.style.transition = "opacity 0.5s ease-in"

// ============ DARK MODE TOGGLE ============
const themeToggle = document.getElementById("themeToggle")
const htmlElement = document.documentElement
const body = document.body

// Check for saved theme preference
const savedTheme = localStorage.getItem("theme")
if (savedTheme === "dark") {
  body.classList.add("dark-mode")
  themeToggle.innerHTML = "☀️"
}

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark-mode")
  const isDarkMode = body.classList.contains("dark-mode")
  themeToggle.innerHTML = isDarkMode ? "☀️" : "🌙"
  localStorage.setItem("theme", isDarkMode ? "dark" : "light")
  showNotification("Theme changed!", isDarkMode ? "Dark Mode" : "Light Mode")
})

// ============ MOBILE MENU TOGGLE ============
const mobileMenuBtn = document.getElementById("mobileMenuBtn")
const navMenu = document.getElementById("navMenu")

if (mobileMenuBtn && navMenu) {
  mobileMenuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("active")
    // Animate hamburger menu
    const spans = mobileMenuBtn.querySelectorAll("span")
    if (navMenu.classList.contains("active")) {
      spans[0].style.transform = "rotate(45deg) translateY(10px)"
      spans[1].style.opacity = "0"
      spans[2].style.transform = "rotate(-45deg) translateY(-10px)"
    } else {
      spans[0].style.transform = "none"
      spans[1].style.opacity = "1"
      spans[2].style.transform = "none"
    }
  })

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active")
      const spans = mobileMenuBtn.querySelectorAll("span")
      spans[0].style.transform = "none"
      spans[1].style.opacity = "1"
      spans[2].style.transform = "none"
    })
  })

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".navbar-container")) {
      navMenu.classList.remove("active")
      const spans = mobileMenuBtn.querySelectorAll("span")
      spans[0].style.transform = "none"
      spans[1].style.opacity = "1"
      spans[2].style.transform = "none"
    }
  })

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      navMenu.classList.remove("active")
      const spans = mobileMenuBtn?.querySelectorAll("span")
      if (spans) {
        spans.forEach((span) => {
          span.style.transform = "none"
          span.style.opacity = "1"
        })
      }
    }
  })
}

// ============ GALLERY SLIDER ============
let currentSlide = 0
const galleryTrack = document.getElementById("galleryTrack")
const prevBtn = document.getElementById("prevBtn")
const nextBtn = document.getElementById("nextBtn")
const sliderDots = document.getElementById("sliderDots")

if (galleryTrack) {
  const galleryItems = document.querySelectorAll(".gallery-item")
  const totalSlides = galleryItems.length

  // Create dots
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement("div")
    dot.className = `dot ${i === 0 ? "active" : ""}`
    dot.addEventListener("click", () => goToSlide(i))
    sliderDots.appendChild(dot)
  }

  const dots = document.querySelectorAll(".dot")

  function updateSlider() {
    const offset = -currentSlide * 100
    galleryTrack.style.transform = `translateX(${offset}%)`

    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentSlide)
    })
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides
    updateSlider()
  }

  function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides
    updateSlider()
  }

  function goToSlide(index) {
    currentSlide = index
    updateSlider()
  }

  nextBtn.addEventListener("click", nextSlide)
  prevBtn.addEventListener("click", prevSlide)

  // Auto-slide with keyboard support
  let autoSlideInterval = setInterval(nextSlide, 5000)

  // Stop auto-slide on hover
  document.getElementById("gallerySlider").addEventListener("mouseenter", () => {
    clearInterval(autoSlideInterval)
  })

  document.getElementById("gallerySlider").addEventListener("mouseleave", () => {
    autoSlideInterval = setInterval(nextSlide, 5000)
  })

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") prevSlide()
    if (e.key === "ArrowRight") nextSlide()
  })
}

// ============ FORM VALIDATION ============
const contactForm = document.getElementById("contactForm")

if (contactForm) {
  const formInputs = {
    name: document.getElementById("name"),
    email: document.getElementById("email"),
    phone: document.getElementById("phone"),
    subject: document.getElementById("subject"),
    message: document.getElementById("message"),
  }

  Object.values(formInputs).forEach((input) => {
    input.addEventListener("blur", () => validateField(input))
    input.addEventListener("input", () => {
      if (input.classList.contains("invalid")) {
        validateField(input)
      }
    })

    // Add visual feedback on focus
    input.addEventListener("focus", () => {
      input.style.borderColor = "var(--primary-color)"
    })
  })

  function validateField(input) {
    const errorElement = document.getElementById(`${input.id}Error`)
    let isValid = true
    let errorMessage = ""

    if (input.id === "name") {
      isValid = input.value.trim().length >= 3
      errorMessage = "Nama harus minimal 3 karakter"
    } else if (input.id === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      isValid = emailRegex.test(input.value)
      errorMessage = "Email tidak valid"
    } else if (input.id === "phone") {
      const phoneRegex = /^[\d\s+\-()]{10,}$/
      isValid = phoneRegex.test(input.value) && input.value.replace(/\D/g, "").length >= 10
      errorMessage = "Nomor telepon tidak valid (minimal 10 digit)"
    } else if (input.id === "subject") {
      isValid = input.value !== ""
      errorMessage = "Silakan pilih subjek"
    } else if (input.id === "message") {
      isValid = input.value.trim().length >= 10
      errorMessage = "Pesan harus minimal 10 karakter"
    }

    if (!isValid) {
      input.classList.add("invalid")
      input.style.borderColor = "var(--error-color)"
      errorElement.textContent = errorMessage
      errorElement.classList.add("show")
    } else {
      input.classList.remove("invalid")
      input.style.borderColor = "var(--success-color)"
      errorElement.classList.remove("show")
    }

    return isValid
  }

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()

    let allValid = true
    Object.values(formInputs).forEach((input) => {
      if (!validateField(input)) {
        allValid = false
      }
    })

    if (allValid) {
      // Simulate form submission
      const formStatus = document.getElementById("formStatus")
      formStatus.textContent = "Pesan Anda telah terkirim! Kami akan menghubungi Anda segera."
      formStatus.className = "form-status success"

      // Reset form
      contactForm.reset()
      Object.values(formInputs).forEach((input) => {
        input.style.borderColor = ""
        input.classList.remove("invalid")
      })

      // Hide success message after 5 seconds
      setTimeout(() => {
        formStatus.className = "form-status"
      }, 5000)

      showNotification("Sukses!", "Pesan Anda telah terkirim")
      console.log("[v0] Form submitted successfully")
    } else {
      const formStatus = document.getElementById("formStatus")
      formStatus.textContent = "Mohon lengkapi semua field dengan benar!"
      formStatus.className = "form-status error"
      showNotification("Error", "Ada field yang belum valid", "error")
      console.log("[v0] Form validation failed")
    }
  })
}

// ============ SMOOTH SCROLL FOR CTA BUTTONS ============
const exploreBtn = document.getElementById("exploreBtn")
const contactBtn = document.getElementById("contactBtn")

if (exploreBtn) {
  exploreBtn.addEventListener("click", () => {
    document.getElementById("gallery").scrollIntoView({ behavior: "smooth" })
  })
}

if (contactBtn) {
  contactBtn.addEventListener("click", () => {
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" })
  })
}

// ============ NAVBAR SCROLL EFFECT ============
const navbar = document.getElementById("navbar")
let lastScrollTop = 0

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY

  if (scrollTop > 50) {
    navbar.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.15)"
    navbar.style.backgroundColor = "rgba(30, 58, 138, 0.95)"
  } else {
    navbar.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.1)"
    navbar.style.backgroundColor = "rgba(30, 58, 138, 0.98)"
  }

  if (scrollTop > lastScrollTop) {
    // Scrolling DOWN
    navbar.style.transform = "translateY(0)"
  } else {
    // Scrolling UP
    navbar.style.transform = "translateY(0)"
  }
  lastScrollTop = scrollTop
})

// ============ INTERSECTION OBSERVER FOR FADE-IN ANIMATIONS ============
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
      observer.unobserve(entry.target)
    }
  })
}, observerOptions)

// Observe all feature cards and gallery items
document.querySelectorAll(".feature-card, .gallery-item, .about-content").forEach((el) => {
  el.style.opacity = "0"
  el.style.transform = "translateY(20px)"
  el.style.transition = "all 0.6s ease"
  observer.observe(el)
})

// ============ NOTIFICATION SYSTEM ============
function showNotification(title, message, type = "success") {
  const notification = document.createElement("div")
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${type === "error" ? "#ef4444" : "#10b981"};
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    font-weight: 600;
    z-index: 1000;
    animation: slideIn 0.3s ease;
  `
  notification.innerHTML = `<strong>${title}</strong>: ${message}`
  document.body.appendChild(notification)

  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease"
    setTimeout(() => notification.remove(), 300)
  }, 3000)
}

// Add animation styles for notification
const style = document.createElement("style")
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`
document.head.appendChild(style)

// ============ BUTTON INTERACTION FEEDBACK ============
document.querySelectorAll(".btn, .model-btn, .cta-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    // Add ripple effect
    const ripple = document.createElement("div")
    ripple.style.cssText = `
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.5);
      transform: scale(0);
      animation: ripple 0.6s ease-out;
      pointer-events: none;
    `
    this.style.position = "relative"
    this.style.overflow = "hidden"

    const rect = this.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height)
    const x = arguments[0]?.clientX - rect.left || rect.width / 2
    const y = arguments[0]?.clientY - rect.top || rect.height / 2

    ripple.style.width = ripple.style.height = size + "px"
    ripple.style.left = x - size / 2 + "px"
    ripple.style.top = y - size / 2 + "px"

    this.appendChild(ripple)
    setTimeout(() => ripple.remove(), 600)
  })
})

// Add ripple animation
if (!document.querySelector("style[data-ripple]")) {
  const rippleStyle = document.createElement("style")
  rippleStyle.setAttribute("data-ripple", "true")
  rippleStyle.textContent = `
    @keyframes ripple {
      to {
        transform: scale(4);
        opacity: 0;
      }
    }
  `
  document.head.appendChild(rippleStyle)
}

// ============ CAR MODELS DATA AND RENDERING ============
const carModels = [
  {
    id: 1,
    name: "Mercedes-Benz S-Class",
    type: "Luxury Sedan",
    price: "Rp 2,5 Miliar",
    image: "/mercedes-benz-luxury-sedan.jpg",
    engine: "3.0L V6 Turbocharged",
    accel: "4.7 detik",
    speed: "250 km/h",
    features: ["AI-Powered Driver Assistance", "Panoramic Sunroof", "Premium Audio System", "Adaptive Suspension"],
  },
  {
    id: 2,
    name: "Porsche 911 Turbo",
    type: "Sports Car",
    price: "Rp 3,2 Miliar",
    image: "/classic-porsche-911.png",
    engine: "3.8L Twin-Turbo",
    accel: "2.8 detik",
    speed: "320 km/h",
    features: ["AWD System", "Carbon Ceramic Brakes", "Sport Chrono Package", "Racing Seats"],
  },
  {
    id: 3,
    name: "BMW X7 M",
    type: "Luxury SUV",
    price: "Rp 2,8 Miliar",
    image: "/bmw-x7-luxury-suv.png",
    engine: "4.4L V8 Twin-Turbo",
    accel: "3.8 detik",
    speed: "250 km/h",
    features: ["M Sport Package", "7-Seater", "Air Suspension", "Quad Exhaust"],
  },
  {
    id: 4,
    name: "Audi RS E-Tron GT",
    type: "Electric Sports",
    price: "Rp 2,2 Miliar",
    image: "/audi-electric-sports-car.jpg",
    engine: "Dual Motor Electric",
    accel: "3.4 detik",
    speed: "260 km/h",
    features: ["820V Charging", "600+ km Range", "Quattro AWD", "Virtual Cockpit"],
  },
  {
    id: 5,
    name: "Lamborghini Urus",
    type: "Super SUV",
    price: "Rp 3,5 Miliar",
    image: "/luxury-urus-suv.png",
    engine: "4.0L V8 Twin-Turbo",
    accel: "3.6 detik",
    speed: "305 km/h",
    features: ["Carbon Fiber", "Night Vision", "Adaptive Chassis", "Bi-Turbo"],
  },
  {
    id: 6,
    name: "Tesla Model S Plaid",
    type: "Electric Sedan",
    price: "Rp 1,8 Miliar",
    image: "/tesla-model-s-electric-sedan.jpg",
    engine: "Tri Motor Electric",
    accel: "2.0 detik",
    speed: "322 km/h",
    features: ["Autopilot", "Tri Motor", "Supercharging", "Over-The-Air Updates"],
  },
]

function renderModels() {
  const modelsGrid = document.getElementById("modelsGrid")
  if (!modelsGrid) return

  modelsGrid.innerHTML = carModels
    .map(
      (car) => `
    <div class="model-card" onclick="openCarModal(${car.id})">
      <img src="${car.image}" alt="${car.name}" class="model-image">
      <div class="model-info">
        <h3 class="model-name">${car.name}</h3>
        <p class="model-type">${car.type}</p>
        <p class="model-price">${car.price}</p>
        <p class="model-features">${car.features.slice(0, 2).join(" • ")}</p>
        <button class="model-button">Lihat Detail</button>
      </div>
    </div>
  `,
    )
    .join("")
}

function openCarModal(carId) {
  const car = carModels.find((c) => c.id === carId)
  if (!car) return

  const modal = document.getElementById("carModal")
  document.getElementById("modalCarImage").src = car.image
  document.getElementById("modalCarName").textContent = car.name
  document.getElementById("modalCarType").textContent = car.type
  document.getElementById("modalCarPrice").textContent = car.price
  document.getElementById("modalCarEngine").textContent = car.engine
  document.getElementById("modalCarAccel").textContent = car.accel
  document.getElementById("modalCarSpeed").textContent = car.speed

  const featuresList = document.getElementById("modalCarFeatures")
  featuresList.innerHTML = car.features.map((f) => `<li>${f}</li>`).join("")

  modal.classList.add("show")
}

document.getElementById("modalClose")?.addEventListener("click", () => {
  document.getElementById("carModal").classList.remove("show")
})

window.addEventListener("click", (e) => {
  const modal = document.getElementById("carModal")
  if (e.target === modal) {
    modal.classList.remove("show")
  }
})

// ============ ADVANCED FEATURES WITH CONTENT ============
const featureContent = {
  showroom: `
    <h2>🎨 Virtual Showroom 3D</h2>
    <p>Jelajahi kendaraan dalam tampilan 3D interaktif yang memukau. Anda dapat merotasi, zoom, dan melihat setiap detail dari berbagai sudut pandang.</p>
    <ul>
      <li>Visualisasi 360° dari setiap model</li>
      <li>Interior dan exterior view</li>
      <li>Detail mesin dan komponen</li>
      <li>Customization preview</li>
    </ul>
    <p><strong>Status:</strong> Segera hadir! Teknologi AR/VR terintegrasi untuk pengalaman maksimal.</p>
  `,
  voice: `
    <h2>🎤 Voice Search</h2>
    <p>Cari mobil impian Anda hanya dengan suara. Teknologi AI kami memahami preferensi Anda dan memberikan rekomendasi akurat.</p>
    <ul>
      <li>Natural language processing</li>
      <li>Multi-bahasa support</li>
      <li>Instant results</li>
      <li>Personalized suggestions</li>
    </ul>
    <p><strong>Contoh:</strong> Cukup katakan "Saya mencari SUV mewah dengan harga di bawah 3 miliar" dan sistem akan menampilkan opsi terbaik.</p>
  `,
  ai: `
    <h2>🤖 AI Recommendation</h2>
    <p>Dapatkan rekomendasi mobil yang dipersonalisasi berdasarkan budget, preferensi fitur, dan gaya hidup Anda.</p>
    <ul>
      <li>Machine learning algorithm</li>
      <li>Behavioral analysis</li>
      <li>Real-time market data</li>
      <li>Best value suggestions</li>
    </ul>
    <p><strong>Keuntungan:</strong> Hemat waktu dan temukan mobil yang benar-benar sesuai dengan kebutuhan Anda.</p>
  `,
  negotiation: `
    <h2>💬 Smart Negotiation Bot</h2>
    <p>Negosiasikan harga mobil dengan chatbot AI kami yang responsif 24/7. Dapatkan penawaran terbaik tanpa harus datang ke showroom.</p>
    <ul>
      <li>Real-time negotiation</li>
      <li>Best price guarantee</li>
      <li>Flexible payment options</li>
      <li>Trade-in evaluation</li>
    </ul>
    <p><strong>Layanan:</strong> Hubungi bot kami kapan saja untuk diskusi harga dan penawaran khusus.</p>
  `,
  financing: `
    <h2>💰 Financing Calculator</h2>
    <p>Hitung cicilan, bunga, dan simulasi pembiayaan dengan akurat. Rencanakan keuangan Anda dengan lebih baik sebelum membeli.</p>
    <ul>
      <li>Multiple financing options</li>
      <li>Real interest rates</li>
      <li>Trade-in value calculation</li>
      <li>Insurance estimation</li>
    </ul>
    <p><strong>Buka halaman:</strong> <a href="calculator.html" style="color: var(--secondary-color); font-weight: bold;">Financial Calculator</a></p>
  `,
  comparison: `
    <h2>📊 Model Comparison</h2>
    <p>Bandingkan spesifikasi, harga, dan fitur berbagai model mobil secara side-by-side untuk membuat keputusan terbaik.</p>
    <ul>
      <li>Performance metrics</li>
      <li>Price comparison</li>
      <li>Feature matrix</li>
      <li>User reviews</li>
    </ul>
    <p><strong>Cara menggunakan:</strong> Pilih hingga 3 model mobil untuk membandingkan secara detail.</p>
  `,
}

function openFeature(featureName) {
  const featureModal = document.getElementById("featureModal")
  const featureContent_el = document.getElementById("featureContent")
  featureContent_el.innerHTML = featureContent[featureName] || ""
  featureModal.classList.add("show")
}

function closeFeature() {
  document.getElementById("featureModal").classList.remove("show")
}

window.addEventListener("click", (e) => {
  const featureModal = document.getElementById("featureModal")
  if (e.target === featureModal) {
    featureModal.classList.remove("show")
  }
})

// ============ TEST DRIVE FUNCTION ============
function testDrive() {
  showNotification("Terima kasih!", "Request test drive Anda telah dikirim. Kami akan menghubungi Anda segera!")
}

document.addEventListener("DOMContentLoaded", () => {
  renderModels()
  console.log("[v0] Models rendered and advanced features initialized")
})

console.log("[v0] Main script loaded successfully with enhanced features")
