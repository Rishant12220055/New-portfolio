# Rishant Vikramaditya - Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS showcasing my skills, projects, and achievements as a Full Stack Developer.

## 🚀 Features

- **Modern Design**: Clean, professional layout with dark/light mode support
- **Responsive**: Fully responsive design that works on all devices
- **Interactive**: Smooth animations and transitions using Framer Motion
- **SEO Optimized**: Built with Next.js for optimal performance and SEO
- **TypeScript**: Fully typed for better development experience
- **Tailwind CSS**: Utility-first CSS framework for rapid styling

## 🛠️ Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Deployment**: Vercel (recommended)

## 📂 Project Structure

```
rishant-portfolio/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Projects.tsx
│   ├── Achievements.tsx
│   ├── Education.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
├── public/
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Rishant12220055/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the portfolio.

## 🎨 Customization

### Colors
The color scheme can be customized in `tailwind.config.js`. The primary colors are currently set to blue variants.

### Content
Update the content in each component file to reflect your own information:

- **Personal Info**: Update in `components/Hero.tsx` and `components/About.tsx`
- **Skills**: Modify the skills array in `components/Skills.tsx`
- **Projects**: Update project data in `components/Projects.tsx`
- **Achievements**: Edit achievements in `components/Achievements.tsx`
- **Education**: Update education details in `components/Education.tsx`
- **Contact**: Modify contact information in `components/Contact.tsx`

### Adding New Sections
1. Create a new component in the `components/` directory
2. Import and add it to `app/page.tsx`
3. Add navigation link in `components/Header.tsx`

## 📱 Sections

- **Hero**: Introduction with animated typewriter effect
- **About**: Personal information and quick facts
- **Skills**: Technical skills with progress bars and tools
- **Projects**: Featured projects with detailed descriptions
- **Achievements**: Certifications and accomplishments
- **Education**: Academic background
- **Contact**: Contact form and social links

## 🌟 Key Features

### Dark Mode
Automatically detects system preference and includes a manual toggle.

### Responsive Design
Optimized for all screen sizes from mobile to desktop.

### Performance
- Built with Next.js for optimal performance
- Optimized images and lazy loading
- Minimal bundle size

### SEO
- Meta tags optimized for search engines
- Semantic HTML structure
- Fast loading times

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with automatic builds

### Manual Build
```bash
npm run build
npm start
```

### Static Export
```bash
npm run build
```
The static files will be in the `out/` directory.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/Rishant12220055/portfolio/issues).

## 📧 Contact

- **Email**: rishantvik@gmail.com
- **LinkedIn**: [linkedin.com/in/rishant08](https://www.linkedin.com/in/rishant08/)
- **GitHub**: [github.com/Rishant12220055](https://github.com/Rishant12220055)

---

⭐ Star this repository if you found it helpful!
