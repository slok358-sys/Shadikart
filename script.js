// ═══════════════════════════════════════
// MULTIPAGE NAVBAR LOGIC
// ═══════════════════════════════════════
const currentPath = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
    const linkPath = link.getAttribute('href');
    if (linkPath === currentPath) {
        link.classList.add('active');
    } else {
        link.classList.remove('active');
    }
});

// Hamburger Mobile Menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('open');
    });
}

// ═══════════════════════════════════════
// SCROLL EFFECTS
// ═══════════════════════════════════════
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Scroll-reveal animation for cards
const revealCards = document.querySelectorAll('.product-card, .category-card, .blog-post');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

revealCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    revealObserver.observe(card);
});

// Dynamic Reveal Style
const style = document.createElement('style');
style.textContent = `
    .revealed { opacity: 1 !important; transform: translateY(0) !important; }
    .navbar.scrolled { box-shadow: 0 4px 20px rgba(194, 24, 91, 0.1); background: rgba(255,255,255,0.98); }
`;
document.head.appendChild(style);

// ═══════════════════════════════════════
// HERO SEARCH — Multipage Navigation
// ═══════════════════════════════════════
function handleHeroSearch() {
    const vendorPage = document.getElementById('vendorType').value;
    const city = document.getElementById('citySelect').value;

    if (!vendorPage && !city) {
        showToast('⚠️ Please select a vendor type and city');
        return;
    }
    if (!vendorPage) {
        showToast('⚠️ Please select a vendor type');
        return;
    }
    if (!city) {
        showToast('⚠️ Please select a city');
        return;
    }

    // Append city to URL properly
    const sep = vendorPage.includes('?') ? '&' : '?';
    window.location.href = vendorPage + sep + 'city=' + encodeURIComponent(city);
}

// ═══════════════════════════════════════
// BOOKING MODAL SYSTEM
// ═══════════════════════════════════════
function openOrderModal(btn) {
    const card = btn.closest('.product-card');
    const name = card.getAttribute('data-product');
    const price = card.getAttribute('data-price');

    document.getElementById('modalProductName').textContent = name;
    document.getElementById('modalProductPrice').textContent = price;
    document.getElementById('orderModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeOrderModal() {
    document.getElementById('orderModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

if (document.getElementById('orderModal')) {
    document.getElementById('orderModal').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeOrderModal();
    });
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeOrderModal();
});

// ═══════════════════════════════════════
// ORDER SUBMISSION
// ═══════════════════════════════════════
function submitOrder(event) {
    event.preventDefault();

    const booking = {
        id: Math.random().toString(36).substr(2, 9).toUpperCase(),
        product: document.getElementById('modalProductName').textContent,
        price: document.getElementById('modalProductPrice').textContent,
        name: document.getElementById('customerName').value,
        phone: document.getElementById('customerPhone').value,
        email: document.getElementById('customerEmail').value,
        weddingDate: document.getElementById('weddingDate').value,
        eventType: document.getElementById('eventType').value,
        notes: document.getElementById('customerNotes').value,
        timestamp: new Date().toISOString(),
        status: 'pending'
    };

    const existing = JSON.parse(localStorage.getItem('sk_bookings') || '[]');
    existing.unshift(booking);
    localStorage.setItem('sk_bookings', JSON.stringify(existing));

    closeOrderModal();
    showToast('💐 Booking inquiry sent! We will contact you soon.');
    document.getElementById('orderForm').reset();
}

function showToast(message) {
    const toast = document.getElementById('successToast');
    if (message && toast.querySelector('span:last-child')) {
        toast.querySelector('span:last-child').textContent = message;
    }
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3500);
}

// ═══════════════════════════════════════
// DYNAMIC CATEGORIES LOADING
// ═══════════════════════════════════════
function loadAllCategories() {
    const categories = [
        { name: "Wedding Decorators", desc: "Mandaps & Themes", img: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=600&q=80" },
        { name: "Wedding Planners", desc: "A-Z Coordination", img: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80" },
        { name: "Bridal Mehendi Artists", desc: "Intricate Designs", img: "https://images.unsplash.com/photo-1606213797453-29ec1e9c56eb?auto=format&fit=crop&w=600&q=80" },
        { name: "Wedding Catering", desc: "Buffets & Live Counters", img: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=600&q=80" },
        { name: "Wedding Cards", desc: "Invites & E-Cards", img: "https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?auto=format&fit=crop&w=600&q=80" },
        { name: "DJ", desc: "Music & Beats", img: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80" },
        { name: "Wedding Entertainment", desc: "Live Bands & Shows", img: "https://images.unsplash.com/photo-1470229722913-7c090be5c276?auto=format&fit=crop&w=600&q=80" },
        { name: "Family Makeup", desc: "For Guests & Relatives", img: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=600&q=80" },
        { name: "Sangeet Choreographers", desc: "Dance Routines", img: "https://images.unsplash.com/photo-1504609774528-694ce22c7b50?auto=format&fit=crop&w=600&q=80" },
        { name: "Pre Wedding Photographers", desc: "Couples Shoots", img: "https://images.unsplash.com/photo-1541250848049-b4f7146120e2?auto=format&fit=crop&w=600&q=80" },
        { name: "Wedding Jewellery", desc: "Bridal Sets & Rings", img: "https://images.unsplash.com/photo-1515562141207-7a8efbc05663?auto=format&fit=crop&w=600&q=80" },
        { name: "Trousseau Packers", desc: "Gifts & Hampers", img: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=600&q=80" },
        { name: "Wedding Favors", desc: "Return Gifts", img: "https://images.unsplash.com/photo-1513885535751-8b9f2eb1c28c?auto=format&fit=crop&w=600&q=80" },
        { name: "Groom Wear", desc: "Sherwanis & Suits", img: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=600&q=80" },
        { name: "Wedding Cakes", desc: "Custom Tiers", img: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=600&q=80" },
        { name: "Wedding Pandits / Priests", desc: "Rituals & Ceremonies", img: "https://images.unsplash.com/photo-1560942485-b2a11cc13456?auto=format&fit=crop&w=600&q=80" },
        { name: "Bartenders", desc: "Cocktails & Mocktails", img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=600&q=80" },
        { name: "Wedding Accessories", desc: "Safa, Kalire, etc.", img: "https://images.unsplash.com/photo-1605881528191-68f38c78e3d3?auto=format&fit=crop&w=600&q=80" },
        { name: "Pre Wedding Shoot Locations", desc: "Sets & Resorts", img: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=600&q=80" },
        { name: "Beauty and Wellness", desc: "Spa & Salon Services", img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80" }
    ];

    const grid = document.getElementById('categoryGrid');
    const btn = document.getElementById('loadCategoriesBtn');

    if (!grid) return;

    categories.forEach((cat, index) => {
        const a = document.createElement('a');
        // Generate physical filename: lowercased, spaces and " / " replaced by hyphens
        const filename = cat.name.toLowerCase().replace(/ \/ /g, '-').replace(/ /g, '-') + '.html';
        a.href = filename;
        a.className = 'cat-card-premium';
        a.style.backgroundImage = `url('${cat.img}')`;
        a.style.opacity = '0';
        a.style.transform = 'translateY(30px)';
        
        a.innerHTML = `
            <div class="cat-card-content">
                <h3>${cat.name}</h3>
                <p>${cat.desc}</p>
            </div>
        `;
        grid.appendChild(a);

        setTimeout(() => {
            a.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
            a.style.opacity = '1';
            a.style.transform = 'translateY(0)';
        }, 100 + (index * 50));
    });

    if (btn) btn.style.display = 'none';
}

// ═══════════════════════════════════════
// DYNAMIC VENDOR PAGE LOGIC
// ═══════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname.includes('vendors.html')) {
        const urlParams = new URLSearchParams(window.location.search);
        const category = urlParams.get('category');
        
        if (category) {
            // Update Page Titles
            document.title = `${category} — ShadiKart`;
            const headerTitle = document.querySelector('.page-header h1');
            if (headerTitle) headerTitle.textContent = category;
            
            const sectionTitle = document.querySelector('.section-header h2');
            if (sectionTitle) sectionTitle.textContent = `Explore ${category}`;

            // Update Breadcrumbs / Subtitles
            const subtitle = document.querySelector('.page-header p');
            if (subtitle) subtitle.textContent = `Discover top-rated professionals for ${category.toLowerCase()}.`;

            // Make sure the nav links point to the right place
            document.querySelectorAll('.nav-links a').forEach(link => {
                if (link.textContent.trim() === 'Vendors') link.classList.add('active');
            });
        }
    }
});
