/* ============================================
   CONFIG.JS - CLIENT CONFIGURATION
   Edit this file to customize the template for any client.
   DO NOT edit index.html or style.css to change content -
   all client-specific data goes here.
   ============================================ */

const CLIENT = {

    // ---------- BRAND ----------
    brand: {
        name: "Savory & Sage",
        logo: "S&S", // Short initials for logo display
        tagline: "Where culinary art meets warm hospitality",
        badge: "Est. 2010"
    },

    // ---------- COLORS ----------
    // Change these to update the entire color scheme
    colors: {
        primary: "#c9a962",        // Gold accent
        primaryDark: "#b8943d",
        primaryLight: "#dfc78a",
        secondary: "#d4783c",     // Warm orange
        darkBg: "#0a0a0a",
        darkBgSecondary: "#111111",
        darkBgTertiary: "#1a1a1a",
        cardBg: "#141414",
        textPrimary: "#ffffff",
        textSecondary: "#a0a0a0",
        textMuted: "#666666",
        success: "#4ade80",
        error: "#ef4444"
    },

    // ---------- HERO SECTION ----------
    hero: {
        badge: "Fine Dining Excellence",
        title: "Savory & Sage",
        subtitle: "An Elevated Culinary Experience",
        ctaPrimary: { text: "View Menu", link: "#menu" },
        ctaSecondary: { text: "Book a Table", link: "#contact" },
        backgroundImage: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80",
        scrollText: "Scroll"
    },

    // ---------- STATS ----------
    stats: [
        { number: "15+", label: "Years of Excellence" },
        { number: "50k+", label: "Happy Guests" },
        { number: "3", label: "Locations" }
    ],

    // ---------- ABOUT SECTION ----------
    about: {
        badge: "Our Story",
        heading: "A Tradition of Excellence",
        image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
        imageAlt: "Restaurant interior",
        paragraphs: [
            "Founded in 2010, Savory & Sage has been redefining culinary artistry in the heart of the city. Our executive chef combines time-honored techniques with locally sourced, seasonal ingredients to create unforgettable dining experiences that linger on the palate and the soul.",
            "Every dish tells a story — from our hand-crafted appetizers to the final flourish of our dessert service, we invite you to savor each moment."
        ],
        trustBadges: [
            { text: "Locally Sourced" },
            { text: "Award Winning" },
            { text: "5-Star Rated" }
        ]
    },

    // ---------- MENU SECTION ----------
    menu: {
        badge: "Our Offerings",
        heading: "The Menu",
        categories: ["Starters", "Main Course", "Desserts", "Drinks"],
        items: [
            // STARTERS
            {
                category: "Starters",
                name: "Truffle Arancini",
                description: "Crispy risotto balls with black truffle and parmesan, served with aioli",
                price: "GH₵ 85"
            },
            {
                category: "Starters",
                name: "Tuna Tartare",
                description: "Fresh yellowfin tuna with avocado, sesame, and citrus ponzu",
                price: "GH₵ 120"
            },
            {
                category: "Starters",
                name: "Burrata Salad",
                description: "Creamy burrata with heirloom tomatoes, basil oil, and aged balsamic",
                price: "GH₵ 95"
            },
            // MAIN COURSE
            {
                category: "Main Course",
                name: "Grilled Lamb Rack",
                description: "Herb-crusted lamb with root vegetable purée and red wine reduction",
                price: "GH₵ 280"
            },
            {
                category: "Main Course",
                name: "Pan-Seared Halibut",
                description: "Wild halibut with saffron risotto, asparagus, and lemon butter",
                price: "GH₵ 245"
            },
            {
                category: "Main Course",
                name: "Wagyu Beef Tenderloin",
                description: "A5 Wagyu with truffle mashed potatoes, roasted garlic, and jus",
                price: "GH₵ 380"
            },
            // DESSERTS
            {
                category: "Desserts",
                name: "Chocolate Fondant",
                description: "Molten dark chocolate cake with vanilla bean ice cream",
                price: "GH₵ 75"
            },
            {
                category: "Desserts",
                name: "Lemon Tart",
                description: "Tangy lemon curd in a buttery shell with Italian meringue",
                price: "GH₵ 65"
            },
            // DRINKS
            {
                category: "Drinks",
                name: "Signature Martini",
                description: "Grey Goose vodka, dry vermouth, blue cheese-stuffed olives",
                price: "GH₵ 55"
            },
            {
                category: "Drinks",
                name: "Old Fashioned",
                description: "Woodford Reserve bourbon, Angostura bitters, orange zest",
                price: "GH₵ 60"
            }
        ]
    },

    // ---------- GALLERY SECTION ----------
    gallery: {
        badge: "Visual Feast",
        heading: "Gallery",
        images: [
            {
                url: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
                alt: "Gourmet dish"
            },
            {
                url: "https://images.unsplash.com/photo-1546039907-7fa05f864c02?w=600&q=80",
                alt: "Fine dining plating"
            },
            {
                url: "https://images.unsplash.com/photo-1577219491135-ce391da2ccf4?w=600&q=80",
                alt: "Chef at work"
            },
            {
                url: "https://images.unsplash.com/photo-1470337458703-23f4ee5d0cf3?w=600&q=80",
                alt: "Dessert presentation"
            },
            {
                url: "https://images.unsplash.com/photo-1551218808-94e220e4d989?w=600&q=80",
                alt: "Restaurant ambiance"
            },
            {
                url: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=600&q=80",
                alt: "Wine and cuisine"
            }
        ]
    },

    // ---------- TESTIMONIALS SECTION ----------
    testimonials: {
        badge: "Guest Voices",
        heading: "What Our Guests Say",
        reviews: [
            {
                stars: 5,
                text: "An extraordinary evening from start to finish. The Wagyu was perfection, and the service was impeccable. This is fine dining at its finest.",
                name: "Kwame Asante",
                company: "Food Critic, Accra",
                avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80"
            },
            {
                stars: 5,
                text: "We celebrated our anniversary here and felt like royalty. Every detail was thoughtfully curated. Already planning our next visit.",
                name: "Ama Diallo",
                company: "Verified Guest",
                avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&q=80"
            },
            {
                stars: 5,
                text: "The tasting menu was a revelatory experience. Chef's commitment to local ingredients shines through every bite. A must-visit destination.",
                name: "Kofi Mensah",
                company: "Culinary Blogger",
                avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80"
            }
        ]
    },

    // ---------- CONTACT SECTION ----------
    contact: {
        badge: "Get in Touch",
        heading: "Visit Us",
        info: {
            address: {
                icon: "📍",
                title: "Address",
                lines: ["47 Kofi Annan Avenue, Airport Residential Area", "Accra, Ghana"]
            },
            phone: {
                icon: "📞",
                title: "Phone",
                lines: ["+233 302 123 456"]
            },
            hours: {
                icon: "🕐",
                title: "Opening Hours",
                lines: ["Mon – Thu: 12:00 PM – 10:00 PM", "Fri – Sat: 12:00 PM – 11:00 PM", "Sun: 5:00 PM – 9:00 PM"]
            },
            whatsapp: {
                icon: "💬",
                title: "WhatsApp",
                lines: ["+233 501 234 567"]
            }
        },
        form: {
            heading: "Book a Table",
            submitText: "Reserve Now",
            successText: "Reservation Sent!",
            fields: {
                name: "Your Name",
                email: "Your Email",
                phone: "Phone Number",
                date: "",
                time: "",
                guests: "Number of Guests",
                message: "Special Requests (Optional)"
            }
        }
    },

    // ---------- CTA SECTION ----------
    cta: {
        badge: "Special Offer",
        heading: "Experience the Extraordinary",
        text: "Book your table today and immerse yourself in an unforgettable dining experience.",
        button: { text: "Make a Reservation", link: "#contact" }
    },

    // ---------- FOOTER ----------
    footer: {
        description: "Where culinary art meets warm hospitality.",
        copyright: "© 2026 Savory & Sage. All rights reserved.",
        quickLinks: ["Home", "About", "Menu", "Gallery", "Contact"],
        newsletter: {
            heading: "Stay Updated",
            text: "Subscribe to our newsletter for exclusive offers.",
            placeholder: "Your email address",
            button: "Subscribe",
            successText: "Subscribed!"
        }
    },

    // ---------- SOCIALS ----------
    socials: {
        facebook: "#",
        instagram: "#",
        twitter: "#"
    },

    // ---------- MAP ----------
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.6!2d-0.17!3d5.56!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwMzMnMzMuMCJOIDDDsDE5JzAuMCJF!5e0!3m2!1sen!2sgh!4v1234567890"

};

// ---------- NAVIGATION ----------
const NAV_LINKS = ["Home", "About", "Menu", "Gallery", "Contact"];
