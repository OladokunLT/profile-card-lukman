# Frontend Wizards — Stage 1B

**Build a Testable Profile Card**

A fully semantic, accessible, responsive Profile Card built with **pure HTML, CSS, and vanilla JavaScript** as part of the Frontend Wizards Stage 1B challenge.

---

<p align="center">
  <img src="./profile-card-lukman-screenshot.png" 
       alt="Frontend Wizards Stage 0 - Testable Todo Card" 
       width="800" 
       style="border-radius: 12px; border: 1px solid #374151;">
</p>

## ✨ Live Demo

**[View Live Profile Card →](https://profile-card-lukman.vercel.app)**

---

## 📋 Task Requirements Met

✅ All required `data-testid` attributes are present exactly as specified  
✅ Semantic HTML (`<article>`, `<figure>`, `<nav>`, `<section>`, headings)  
✅ Live epoch time in milliseconds using `Date.now()` (updates every 1 second)  
✅ Avatar supports both static image and file upload  
✅ Social links open in new tabs with proper `rel="noopener noreferrer"`  
✅ Fully responsive (mobile → tablet → desktop)  
✅ Excellent accessibility (WCAG AA contrast, keyboard navigation, focus styles, meaningful alt text)  
✅ Pure traditional CSS + vanilla JS (no Tailwind, no frameworks)

---

## 🚀 Features

- **Live Time**: Displays current epoch time in milliseconds (real-time update)
- **Avatar Upload**: Click "Upload new avatar" to replace the profile picture instantly
- **Responsive Design**: Beautiful on mobile, tablet, and desktop
- **Social Links**: Real profiles (X, LinkedIn, GitHub)
- **Hobbies & Dislikes**: Clearly separated lists
- **Accessibility First**: Semantic markup, focus indicators, proper alt text
- **Modern Styling**: Glassmorphism effect with backdrop blur

---

## 🛠️ Tech Stack

- **HTML5** – Semantic markup
- **CSS3** – Traditional CSS (Flexbox + Grid + Custom Properties)
- **Vanilla JavaScript** – No frameworks or libraries
- **Google Fonts** – Inter font family

---

## 📁 Project Structure

profile-card-lukman/
├── index.html

├── style.css

├── main.js

└── README.md

---

## 🏠 How to Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/oladokunlt/profile-card-lukman.git
   cd profile-card-lukman

   ```

2. Open index.html in your browser:

- Double-click the file, or
- Use Live Server (VS Code extension), or
- Run with any local server
  `npx serve`

## 📱 Responsiveness

**Screen Size - LayoutMobile**

- (< 768px) - Vertical stackTablet
- (≥ 768px) - Two-column listsDesktop
- (≥ 1024px) - Avatar left + Content right

## ♿ Accessibility

- All interactive elements are keyboard-focusable
- Visible focus styles (outline with primary color)
- Meaningful alt text on avatar
- Semantic HTML structure
- High contrast colors (WCAG AA compliant)
- Proper ARIA-ready markup

## 🧪 Testing Notes

This project was built specifically for automated testing:

- All `data-testid` attributes match the task specification exactly
- Time element updates with real `Date.now()` value
- Avatar image has `data-testid="test-user-avatar`"
- Social links are individually testable
- Hobbies and Dislikes lists are present with correct test IDs

## 👨‍💻 Author

Lukman
Frontend Developer | Ibadan, Nigeria

- X / Twitter: [@oladokun_lukman](https://x.com/oladokun_lukman)
- LinkedIn: [oladokunlt-webdev](https://linkedin.com/in/oladokunlt-webdev)
- GitHub: [oladokunlt](https://github.com/oladokunlt)
- Live demo **[View Live Profile Card →](https://profile-card-lukman.vercel.app)**

⭐ **Star this repo** if you found it helpful!

Made with ❤️ for the Frontend Wizards challenge.
