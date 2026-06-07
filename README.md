# Shersha M - Professional Portfolio Website

A modern, premium, fully responsive personal portfolio website built with React, Framer Motion, and advanced animations.

## Features

✨ **Modern Design**
- Dark luxury theme with blue/purple gradients
- Glassmorphism effects
- Smooth animations and transitions
- Fully responsive (mobile-first design)

📱 **Sections**
- Hero section with animated background
- About Me with highlights
- Education timeline
- Skills with animated cards
- Featured projects showcase
- Achievements & statistics
- Certifications display
- Career timeline
- Contact form with EmailJS integration
- Footer with social links

🎨 **Technologies Used**
- React.js 18
- Framer Motion (animations)
- React Icons
- EmailJS (contact form)
- CSS with glassmorphism effects
- SEO optimized

## Quick Start

### Installation

Visit the live portfolio: **https://shershaportfolio.vercel.app/**

### Local Development

```bash
# Install dependencies
npm install

# Start development server
npm start
```

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions for:
- Vercel (Recommended)
- Netlify
- GitHub Pages
- Traditional hosting (AWS, GCP, Azure)

### Quick Deploy to Vercel

```bash
npm install -g vercel
vercel
```

## Configuration

### EmailJS Setup

To enable contact form emails:

1. Go to [EmailJS](https://www.emailjs.com)
2. Sign up and create an account
3. Get your Service ID, Template ID, and Public Key
4. Update in `src/components/Contact.jsx`:

```javascript
emailjs.init('YOUR_EMAILJS_PUBLIC_KEY');
// And update template ID and service ID
```

### Customize Content

Edit the data in each component file to customize the portfolio with your information.

## File Structure

```
shersha-portfolio/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Education.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Achievements.jsx
│   │   ├── Certifications.jsx
│   │   ├── Timeline.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── styles/
│   │   └── [Component CSS files]
│   ├── App.js
│   ├── App.css
│   └── index.css
├── DEPLOYMENT.md
└── README.md
```

## SEO

The portfolio includes:
- Meta descriptions and keywords
- Open Graph tags
- Twitter cards
- Semantic HTML
- Responsive viewport settings
- Fast load times (gzipped: ~114 kB)

## Performance

- **Gzipped JS**: 114.29 kB
- **CSS**: 4.3 kB
- **Optimized animations**: 60 FPS
- **Mobile optimized**: Fully responsive
- **Code splitting**: Automated

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2026 Shersha M. All Rights Reserved.

## Contact

- Email: [shershamj@gmail.com](mailto:shershamj@gmail.com)
- GitHub: [github.com/SHERSHAM](https://github.com/SHERSHAM)
- LinkedIn: [linkedin.com/in/shersha-m/](https://www.linkedin.com/in/shersha-m/)

---

Built with ❤️ using React and Framer Motion
