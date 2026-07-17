# Navbar Integration Guide

## Objective

Extract and integrate **only the navigation bar** from the provided website into the existing project.

Do **NOT** migrate any other part of the website (Three.js scene, loaders, hero section, GSAP page animations, statistics, marquee, etc.).

The goal is to recreate the same glassmorphism navigation with identical styling and behavior.

---

# Files to Modify

Depending on the project structure:

- Navbar component
- Global stylesheet
- Global JavaScript (or navbar-specific JS)

Do not modify unrelated components.

---

# 1. Create the Navbar

Create the following structure:

```html
<header id="header">

    <a href="#hero" class="header-logo nav-anchor">
        Burnt Brains
    </a>

    <nav class="glass-nav">

        <a href="#hero" class="nav-link active nav-anchor">
            Home
        </a>

        <a href="#about" class="nav-link nav-anchor">
            Philosophy
        </a>

        <a href="#facts" class="nav-link nav-anchor">
            Metrics
        </a>

        <a href="#team" class="nav-link nav-anchor">
            Collective
        </a>

        <a href="#partners" class="nav-link nav-anchor">
            Partners
        </a>

    </nav>

    <div class="header-right">

        <a href="#about" class="btn-cta-nav nav-anchor">
            Inquire
        </a>

    </div>

</header>
```

Replace the text and links with the project's actual navigation if necessary.

---

# 2. Add Required CSS Variables

```css
:root {

    --bg: #1a0a04;

    --text: #e5dacf;

    --primary: #ff7a2a;

    --accent: #ffc46b;

    --accent-muted: rgba(255,196,107,.15);

}
```

If these variables already exist, reuse them instead of duplicating.

---

# 3. Navbar Styling

Add the following styles exactly.

## Header

```css
#header{
    position:fixed;
    top:0;
    left:0;
    width:100%;
    height:100px;

    display:flex;
    align-items:center;
    justify-content:space-between;

    padding:0 4vw;
    box-sizing:border-box;

    z-index:40;

    pointer-events:none;
}
```

---

## Logo

```css
.header-logo{

    font-family:'Space Grotesk',sans-serif;

    font-weight:700;

    font-size:1.4rem;

    letter-spacing:-0.02em;

    color:#fff;

    text-decoration:none;

    pointer-events:auto;

    transition:color .3s ease;

}

.header-logo:hover{

    color:var(--accent);

}
```

---

## Glass Navigation

```css
.glass-nav{

    position:absolute;

    left:50%;

    transform:translateX(-50%);

    display:flex;

    align-items:center;

    gap:4px;

    padding:6px;

    background:rgba(26,10,4,.4);

    backdrop-filter:blur(16px);

    -webkit-backdrop-filter:blur(16px);

    border:1px solid rgba(255,196,107,.08);

    border-radius:40px;

    pointer-events:auto;

}
```

---

## Navigation Links

```css
.nav-link{

    font-family:'Space Grotesk',sans-serif;

    font-size:.85rem;

    font-weight:500;

    color:rgba(229,218,207,.6);

    text-decoration:none;

    padding:10px 20px;

    border-radius:30px;

    transition:all .3s cubic-bezier(.25,1,.5,1);

}

.nav-link:hover,

.nav-link.active{

    color:white;

    background:rgba(255,122,42,.15);

}
```

---

## CTA Button

```css
.header-right{

    pointer-events:auto;

}

.btn-cta-nav{

    font-family:'Space Grotesk',sans-serif;

    font-size:.8rem;

    font-weight:600;

    text-transform:uppercase;

    letter-spacing:.05em;

    color:#fff;

    text-decoration:none;

    border:1px solid rgba(255,196,107,.15);

    padding:12px 24px;

    border-radius:30px;

    background:rgba(255,196,107,.03);

    backdrop-filter:blur(8px);

    -webkit-backdrop-filter:blur(8px);

    transition:all .3s ease;

}

.btn-cta-nav:hover{

    background:var(--primary);

    border-color:var(--primary);

    box-shadow:0 10px 25px rgba(255,122,42,.2);

}
```

---

## Mobile Layout

```css
@media (max-width:900px){

    #header{

        height:80px;

        padding:0 6vw;

    }

    .glass-nav{

        display:none;

    }

}
```

---

# 4. Fonts

Ensure the following font is loaded.

```html
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;600;700&family=Space+Grotesk:wght@300;400;500;700&display=swap" rel="stylesheet">
```

If the project already loads these fonts, do not add another import.

---

# 5. Smooth Scrolling

If the project already has a smooth scrolling solution:

- Keep the existing implementation.
- Do NOT install Lenis.
- Adapt the navbar to use the existing scrolling system.

If the project does not have smooth scrolling:

Install Lenis and use:

```javascript
document.querySelectorAll(".nav-anchor").forEach(anchor => {

    anchor.addEventListener("click", e => {

        e.preventDefault();

        const target = anchor.getAttribute("href");

        if(target.startsWith("#")){

            lenis.scrollTo(target);

        }

    });

});
```

---

# 6. Active Navigation Highlight

The active navigation item should automatically update while scrolling.

Use ScrollTrigger (or IntersectionObserver if GSAP is unavailable).

Reference logic:

```javascript
const sections = document.querySelectorAll(".section");

sections.forEach(section=>{

    ScrollTrigger.create({

        trigger:section,

        start:"top 40%",

        end:"bottom 40%",

        onEnter:()=>updateActiveNav(section.id),

        onEnterBack:()=>updateActiveNav(section.id)

    });

});

function updateActiveNav(activeId){

    document.querySelectorAll(".nav-link").forEach(link=>{

        const target=link.getAttribute("href").substring(1);

        if(target===activeId){

            link.classList.add("active");

        }

        else{

            link.classList.remove("active");

        }

    });

}
```

The active class should always reflect the section currently in view.

---

# 7. Preserve Existing Website

The integration must **NOT**:

- Modify existing layouts.
- Remove existing styles.
- Break responsive behavior.
- Replace the project's color system.
- Change typography outside the navbar.
- Affect existing animations.

Only add the navbar and its dependencies.

---

# 8. Visual Requirements

The navbar must preserve:

- Floating glassmorphism appearance.
- Blur backdrop.
- Rounded pill navigation.
- Soft hover animations.
- Active navigation highlight.
- Fixed positioning.
- Centered navigation.
- Left logo.
- Right CTA button.
- Smooth transitions.
- Responsive layout.

The final result should visually match the original navbar while integrating cleanly into the existing website architecture.