# Guidion

> A production-ready SaaS MVP for validating startup ideas

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18.3-61dafb.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178c6.svg)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38bdf8.svg)

**Guidion** helps early-stage founders validate startup ideas through structured inputs, instant insights, and a clear 7-day action plan.

## ✨ Features

- 🎯 **5-Step Validation Form** - Structured questionnaire covering idea basics, problem, target users, competition, and motivation
- 📊 **Instant Validation Scores** - Get scores for problem clarity, target user strength, market saturation, risk level, and differentiation
- 🔍 **Competitor Analysis** - Understand competitor strengths and identify opportunities for differentiation
- ✅ **7-Day Action Plan** - Interactive checklist with daily tasks to validate your idea with real users
- 🌙 **Dark Mode** - Full dark mode support throughout the application
- 📱 **Responsive Design** - Works seamlessly on mobile, tablet, and desktop
- ⚡ **Fast & Modern** - Built with React 18, Vite, and TypeScript

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Clone or navigate to the project directory
cd guidion

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at **http://localhost:5173**

### Building for Production

```bash
# Create optimized production build
npm run build

# Preview production build locally
npm run preview
```

## 🎨 Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite 5.4
- **Styling**: Tailwind CSS 3.4
- **Animations**: Framer Motion 11.0
- **Routing**: React Router v6
- **State Management**: React Hooks (useState, useEffect)
- **Data Persistence**: localStorage

## 📂 Project Structure

```
src/
├── components/
│   ├── ui/              # Reusable UI components (Button, Card, Input, etc.)
│   ├── landing/         # Landing page sections
│   ├── validate/        # Multi-step form components
│   └── dashboard/       # Validation results components
├── pages/               # Route pages (Landing, Validate, Dashboard)
├── lib/                 # Business logic & utilities
├── types/               # TypeScript type definitions
└── App.tsx              # Main application with routing
```

## 💡 Usage

### 1. Landing Page
Visit the homepage to learn about Guidion and see how it works.

### 2. Validate Your Idea
Click "Validate Your Idea" to start the 5-step form:
1. Enter your idea title and description
2. Describe the problem you're solving
3. Define your target user persona
4. List existing competitors and alternatives
5. Explain your motivation and unique insight

### 3. View Results
After submission, review your:
- **Validation scores** across 5 key metrics
- **Competitor analysis** with strengths and gaps
- **7-Day action plan** with interactive task tracking

### 4. Track Progress
Mark tasks as complete in your action plan and track your validation journey.

## 🎨 Customization

### For Designers

All components include `// DESIGNER NOTE:` comments marking where to modify styling:

```tsx
// DESIGNER NOTE: Modify these classes to change button appearance
const baseClasses = 'px-6 py-3 rounded-lg font-medium ...';
```

### Brand Colors

Update colors in `tailwind.config.js`:

```javascript
colors: {
  primary: {
    DEFAULT: '#00D9FF',  // Cyan accent
    // ... other shades
  }
}
```

### Fonts

Current font: **Inter**. Change in `src/index.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=YourFont&display=swap');
```

## 📖 Documentation

For detailed documentation, see [walkthrough.md](C:/Users/munna/.gemini/antigravity/brain/cfe24a4d-1120-4514-912a-13ab57665abc/walkthrough.md) which includes:
- Complete architecture overview
- Component documentation
- Design system details
- Testing instructions
- Deployment guidelines

## 🧪 Testing

### Manual Testing

1. Test landing page navigation
2. Complete the 5-step form with sample data
3. Verify validation scores display correctly
4. Test action plan task completion
5. Check responsiveness on different screen sizes
6. Toggle dark mode (system preference)

## 🚢 Deployment

### Recommended Platforms

- **Vercel** (Recommended for Vite + React)
- **Netlify**
- **AWS Amplify**
- **GitHub Pages**

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

## 🛣️ Roadmap

- [ ] Dark mode toggle switch
- [ ] Email export of results
- [ ] PDF report generation
- [ ] User accounts & saved validations
- [ ] Real competitor data via APIs
- [ ] AI-powered validation insights
- [ ] Community showcase of validated ideas

## 📝 License

MIT License - feel free to use this project for your own purposes.

## 🤝 Contributing

This is a production MVP template. Feel free to:
- Fork and customize for your needs
- Add new features
- Improve the validation algorithm
- Enhance the UI/UX

## 📧 Support

For questions or issues:
- Check the [walkthrough documentation](C:/Users/munna/.gemini/antigravity/brain/cfe24a4d-1120-4514-912a-13ab57665abc/walkthrough.md)
- Review component code comments
- Open an issue in your repository

---

**Built with ❤️ for early-stage founders**

*Guidion* - Guide your ideas to success
