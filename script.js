/* ============================================
   SAVORY & SAGE - JAVASCRIPT
   Premium Restaurant Website Interactions
   ============================================ */

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    populateContent();
    initInteractions();
});

/* ---------- POPULATE CONTENT FROM CONFIG ---------- */
function populateContent() {
    const c = CLIENT;

    // Page title
    document.getElementById('pageTitle').textContent = c.brand.name + ' | Fine Dining Restaurant';

    // ----- NAVBAR -----
    document.getElementById('navLogo').textContent = c.brand.name;
    const navLinks = document.getElementById('navLinks');
    NAV_LINKS.forEach((link, i) => {
        const li = document.createElement('li');
        li.innerHTML = `<a href="#${link.toLowerCase()}" ${i === 0 ? 'class="active"' : ''}>${link}</a>`;
        navLinks.appendChild(li);
    });

    // ----- HERO -----
    document.getElementById('heroBadge').textContent = c.hero.badge;
    document.getElementById('heroTitle').textContent = c.hero.title;
    document.getElementById('heroSubtitle').textContent = c.hero.subtitle;
    document.getElementById('heroScrollText').textContent = c.hero.scrollText;

    const heroBtns = document.getElementById('heroBtns');
    heroBtns.innerHTML = `
        <a href="${c.hero.ctaPrimary.link}" class="btn btn-primary">${c.hero.ctaPrimary.text}</a>
        <a href="${c.hero.ctaSecondary.link}" class="btn btn-secondary">${c.hero.ctaSecondary.text}</a>
    `;

    // Hero background
    const hero = document.getElementById('home');
    hero.style.background = `url('${c.hero.backgroundImage}') center/cover no-repeat`;

    // ----- ABOUT -----
    document.getElementById('aboutBadge').textContent = c.about.badge;
    document.getElementById('aboutHeading').textContent = c.about.heading;
    document.getElementById('aboutImage').src = c.about.image;
    document.getElementById('aboutImage').alt = c.about.imageAlt;

    const aboutParas = document.getElementById('aboutParagraphs');
    c.about.paragraphs.forEach(p => {
        const para = document.createElement('p');
        para.textContent = p;
        aboutParas.appendChild(para);
    });

    const aboutStats = document.getElementById('aboutStats');
    c.stats.forEach(stat => {
        aboutStats.innerHTML += `
            <div class="stat">
                <span class="stat-number">${stat.number}</span>
                <span class="stat-label">${stat.label}</span>
            </div>
        `;
    });

    const trustBadges = document.getElementById('trustBadges');
    c.about.trustBadges.forEach(badge => {
        trustBadges.innerHTML += `<span class="trust-badge">${badge.text}</span>`;
    });

    // ----- MENU -----
    document.getElementById('menuBadge').textContent = c.menu.badge;
    document.getElementById('menuHeading').textContent = c.menu.heading;

    const menuTabs = document.getElementById('menuTabs');
    c.menu.categories.forEach((cat, i) => {
        const categoryKey = cat === 'Main Course' ? 'mains' : cat.toLowerCase();
        menuTabs.innerHTML += `<button class="tab-btn ${i === 0 ? 'active' : ''}" data-category="${categoryKey}">${cat}</button>`;
    });

    const menuGrid = document.getElementById('menuGrid');
    c.menu.items.forEach(item => {
        const categoryKey = item.category === 'Main Course' ? 'mains' : item.category.toLowerCase();
        menuGrid.innerHTML += `
            <div class="menu-item" data-category="${categoryKey}">
                <div class="menu-item-header">
                    <h3>${item.name}</h3>
                    <span class="menu-price">${item.price}</span>
                </div>
                <p class="menu-desc">${item.description}</p>
            </div>
        `;
    });

    // ----- GALLERY -----
    document.getElementById('galleryBadge').textContent = c.gallery.badge;
    document.getElementById('galleryHeading').textContent = c.gallery.heading;

    const galleryGrid = document.getElementById('galleryGrid');
    c.gallery.images.forEach(img => {
        galleryGrid.innerHTML += `
            <div class="gallery-item">
                <img src="${img.url}" alt="${img.alt}">
            </div>
        `;
    });

    // ----- TESTIMONIALS -----
    document.getElementById('testimonialsBadge').textContent = c.testimonials.badge;
    document.getElementById('testimonialsHeading').textContent = c.testimonials.heading;

    const testimonialsGrid = document.getElementById('testimonialsGrid');
    c.testimonials.reviews.forEach(review => {
        const stars = '★'.repeat(review.stars) + '☆'.repeat(5 - review.stars);
        testimonialsGrid.innerHTML += `
            <div class="testimonial-card">
                <div class="testimonial-stars">${stars}</div>
                <p class="testimonial-text">"${review.text}"</p>
                <div class="testimonial-author">
                    <img src="${review.avatar}" alt="${review.name}">
                    <div>
                        <span class="author-name">${review.name}</span>
                        <span class="author-title">${review.company}</span>
                    </div>
                </div>
            </div>
        `;
    });

    // ----- CONTACT -----
    document.getElementById('contactBadge').textContent = c.contact.badge;
    document.getElementById('contactHeading').textContent = c.contact.heading;
    document.getElementById('contactFormHeading').textContent = c.contact.form.heading;
    document.getElementById('contactSubmitBtn').textContent = c.contact.form.submitText;

    const contactItems = document.getElementById('contactItems');
    const infoItems = [c.contact.info.address, c.contact.info.phone, c.contact.info.hours, c.contact.info.whatsapp];
    infoItems.forEach(item => {
        contactItems.innerHTML += `
            <div class="contact-item">
                <span class="contact-icon">${item.icon}</span>
                <div>
                    <h4>${item.title}</h4>
                    <p>${item.lines.join('<br>')}</p>
                </div>
            </div>
        `;
    });

    // Form placeholders
    document.getElementById('fieldName').placeholder = c.contact.form.fields.name;
    document.getElementById('fieldEmail').placeholder = c.contact.form.fields.email;
    document.getElementById('fieldPhone').placeholder = c.contact.form.fields.phone;
    document.getElementById('fieldMessage').placeholder = c.contact.form.fields.message;

    // ----- FOOTER -----
    document.getElementById('footerBrand').textContent = c.brand.name;
    document.getElementById('footerDescription').textContent = c.footer.description;
    document.getElementById('footerCopyright').textContent = c.footer.copyright;

    const socialLinks = document.getElementById('socialLinks');
    socialLinks.innerHTML = `
        <a href="${c.socials.instagram}" aria-label="Instagram">📷</a>
        <a href="${c.socials.facebook}" aria-label="Facebook">📘</a>
        <a href="${c.socials.twitter}" aria-label="Twitter">🐦</a>
    `;

    const footerQuickLinks = document.getElementById('footerQuickLinks');
    c.footer.quickLinks.forEach(link => {
        footerQuickLinks.innerHTML += `<li><a href="#${link.toLowerCase()}">${link}</a></li>`;
    });

    document.getElementById('newsletterHeading').textContent = c.footer.newsletter.heading;
    document.getElementById('newsletterText').textContent = c.footer.newsletter.text;
    document.getElementById('newsletterEmail').placeholder = c.footer.newsletter.placeholder;
    document.getElementById('newsletterSubmitBtn').textContent = c.footer.newsletter.button;

    // ----- APPLY COLORS -----
    applyColors();
}

/* ---------- APPLY COLORS FROM CONFIG ---------- */
function applyColors() {
    const c = CLIENT;
    const root = document.documentElement;

    root.style.setProperty('--accent-gold', c.colors.primary);
    root.style.setProperty('--accent-gold-light', c.colors.primaryLight);
    root.style.setProperty('--accent-orange', c.colors.secondary);
    root.style.setProperty('--accent-beige', c.colors.primaryLight);
    root.style.setProperty('--bg-primary', c.colors.darkBg);
    root.style.setProperty('--bg-secondary', c.colors.darkBgSecondary);
    root.style.setProperty('--bg-tertiary', c.colors.darkBgTertiary);
    root.style.setProperty('--bg-card', c.colors.cardBg);
    root.style.setProperty('--text-primary', c.colors.textPrimary);
    root.style.setProperty('--text-secondary', c.colors.textSecondary);
    root.style.setProperty('--text-muted', c.colors.textMuted);
    root.style.setProperty('--success-color', c.colors.success);
}

/* ---------- INTERACTIONS ---------- */
function initInteractions() {

    /* ---------- NAVBAR SCROLL EFFECT ---------- */
    const navbar = document.getElementById('navbar');

    function handleNavbarScroll() {
        if (window.scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleNavbarScroll);


    /* ---------- MOBILE MENU TOGGLE ---------- */
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });


    /* ---------- ACTIVE NAV LINK ON SCROLL ---------- */
    const sections = document.querySelectorAll('section[id]');
    const navLinkItems = document.querySelectorAll('.nav-links a');

    function setActiveNavLink() {
        let current = '';
        const scrollPosition = window.scrollY + 150;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = sectionId;
            }
        });

        navLinkItems.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', setActiveNavLink);


    /* ---------- MENU CATEGORY TABS ---------- */
    const tabButtons = document.querySelectorAll('.tab-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const category = button.getAttribute('data-category');

            menuItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');

                if (category === itemCategory) {
                    item.classList.remove('hidden');
                    item.style.animation = 'fadeInUp 0.5s ease forwards';
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });


    /* ---------- SCROLL REVEAL ANIMATIONS ---------- */
    const revealElements = document.querySelectorAll('.about, .menu, .gallery, .testimonials, .contact, .about-image, .about-content, .stat, .menu-item, .testimonial-card, .contact-item, .contact-form-wrapper');

    revealElements.forEach(el => el.classList.add('reveal'));

    function handleReveal() {
        const windowHeight = window.innerHeight;

        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const revealPoint = 100;

            if (elementTop < windowHeight - revealPoint) {
                element.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', handleReveal);
    handleReveal();


    /* ---------- CONTACT FORM HANDLING ---------- */
    const contactForm = document.getElementById('contactForm');
    const c = CLIENT;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = c.contact.form.successText;
        submitBtn.style.background = c.colors.success;

        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.style.background = '';
            contactForm.reset();
        }, 3000);
    });


    /* ---------- SMOOTH SCROLL FOR ANCHOR LINKS ---------- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });


    /* ---------- NEWSLETTER FORM ---------- */
    const newsletterForm = document.getElementById('newsletterForm');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = newsletterForm.querySelector('input');
            const button = newsletterForm.querySelector('button');
            const successText = CLIENT.footer.newsletter.successText;

            if (input.value.trim()) {
                button.textContent = successText;
                input.value = '';

                setTimeout(() => {
                    button.textContent = CLIENT.footer.newsletter.button;
                }, 2000);
            }
        });
    }


    /* ---------- GALLERY LIGHTBOX EFFECT ---------- */
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const overlay = document.createElement('div');
            overlay.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.95);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 2000;
                cursor: pointer;
            `;

            const lightboxImg = document.createElement('img');
            lightboxImg.src = img.src;
            lightboxImg.style.cssText = `
                max-width: 90%;
                max-height: 90%;
                object-fit: contain;
                border-radius: 8px;
            `;

            overlay.appendChild(lightboxImg);
            document.body.appendChild(overlay);
            document.body.style.overflow = 'hidden';

            overlay.addEventListener('click', () => {
                overlay.remove();
                document.body.style.overflow = '';
            });
        });
    });

}
