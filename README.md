# Premium Restaurant Website Template

A reusable, high-end restaurant website template built with HTML, CSS, and vanilla JavaScript. No frameworks required.

## File Structure

```
/
├── index.html     # Main HTML structure (do not edit for content)
├── style.css     # Styling (CSS variables are overridden by config.js)
├── script.js     # Interactions and content population
├── config.js     # ALL client-specific data goes here
└── README.md     # This file
```

## Quick Start

1. Edit `config.js` with the client's information
2. Open `index.html` in a browser
3. That's it — the site renders entirely from `config.js`

## config.js Structure

### Brand
```js
brand: {
    name: "Client Restaurant Name",
    logo: "CRS", // Short initials
    tagline: "Your tagline here",
    badge: "Est. Year"
}
```

### Colors
Change these to update the entire color scheme instantly:
```js
colors: {
    primary: "#c9a962",        // Main accent (gold)
    primaryDark: "#b8943d",
    primaryLight: "#dfc78a",
    secondary: "#d4783c",       // Secondary accent
    darkBg: "#0a0a0a",
    darkBgSecondary: "#111111",
    darkBgTertiary: "#1a1a1a",
    cardBg: "#141414",
    textPrimary: "#ffffff",
    textSecondary: "#a0a0a0",
    textMuted: "#666666"
}
```

### Hero Section
```js
hero: {
    badge: "Fine Dining Excellence",
    title: "Restaurant Name",
    subtitle: "Your tagline",
    ctaPrimary: { text: "Button Text", link: "#menu" },
    ctaSecondary: { text: "Button Text", link: "#contact" },
    backgroundImage: "https://your-image-url.jpg"
}
```

### Menu Items
```js
menu: {
    categories: ["Starters", "Main Course", "Desserts", "Drinks"],
    items: [
        {
            category: "Starters",  // Must match a category above
            name: "Dish Name",
            description: "Dish description",
            price: "GH₵ 85"      // Currency format configurable
        },
        // ... more items
    ]
}
```

### Testimonials
```js
testimonials: {
    reviews: [
        {
            stars: 5,
            text: "Review text here",
            name: "Customer Name",
            company: "Customer Title/Company",
            avatar: "https://avatar-url.jpg"
        },
        // ... more reviews
    ]
}
```

### Contact Info
```js
contact: {
    info: {
        address: {
            icon: "📍",
            title: "Address",
            lines: ["Line 1", "Line 2"]
        },
        phone: { icon: "📞", title: "Phone", lines: ["+233..."] },
        hours: { icon: "🕐", title: "Hours", lines: ["Mon-Fri: 9-5"] },
        whatsapp: { icon: "💬", title: "WhatsApp", lines: ["+233..."] }
    }
}
```

### Social Links
```js
socials: {
    facebook: "https://facebook.com/client",
    instagram: "https://instagram.com/client",
    twitter: "https://twitter.com/client"
}
```

## Adding/Removing Sections

### Add a new menu category
1. Add the category name to `menu.categories`
2. Add items with that category name

### Add/remove testimonials
Simply add or remove objects from the `testimonials.reviews` array.

### Add/remove menu items
Add or remove objects from the `menu.items` array.

## Color System

All CSS colors are defined as CSS variables. When `config.js` loads, it calls `applyColors()` which sets these variables:

```css
:root {
    --accent-gold: /* from config */
    --bg-primary: /* from config */
    /* etc */
}
```

To change the theme for a new client, only edit `config.js` — no CSS changes needed.

## Images

All images use Unsplash placeholder URLs by default. Replace with:
- Client's own hosted images
- Unsplash URLs with specific photos
- Any public URL

Format:
```js
image: "https://images.unsplash.com/photo-XXXXX?w=800&q=80"
```

## Form Handling

The reservation form currently shows a success message on submit. To connect to a backend:

1. Edit `script.js` → `contactForm.addEventListener`
2. Replace the success simulation with your API call
3. Example with fetch:
```js
const formData = new FormData(contactForm);
fetch('/api/reserve', {
    method: 'POST',
    body: formData
}).then(res => res.json()).then(data => {
    // handle response
});
```

## Navigation

Navigation links are generated from the `NAV_LINKS` array at the bottom of `config.js`:
```js
const NAV_LINKS = ["Home", "About", "Menu", "Gallery", "Contact"];
```

To add/remove nav links, edit this array and the corresponding section IDs in `index.html`.

## Deployment

Simply host all files on any static web server or CDN:
- GitHub Pages
- Netlify
- Vercel
- Any Apache/Nginx server

No build step required.
