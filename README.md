# Studio 7 Flex Training Application

A comprehensive training platform for ThermoFisher Studio 7 Flex PCR System, built with Next.js 15, Shadcn UI, and Framer Motion.

## 🎯 Overview

This application provides an interactive training experience for laboratory technicians learning to operate the ThermoFisher Studio 7 Flex Real-Time PCR System. It features:

- **7 Comprehensive Training Modules** covering everything from introduction to advanced troubleshooting
- **70+ Interactive Quiz Questions** to test knowledge
- **150+ Flashcards** for quick review
- **5 Real-World Scenarios** for practical application
- **Progress Tracking** with client-side localStorage
- **Beautiful, Responsive UI** inspired by modern fitness apps with purple/lavender theme

## 📚 Training Modules

1. **Introduction to Studio 7 Flex** - System overview, safety, and regulatory compliance
2. **Machine Setup & Configuration** - Installation, calibration, and user management
3. **Respiratory Panel Testing** - Sample prep, assay protocols, result interpretation
4. **UTI Panel Testing** - Urine sample handling and bacterial pathogen detection
5. **STI Panel Testing** - Confidential STI testing procedures
6. **Maintenance & Calibration** - Preventive maintenance and calibration schedules
7. **Troubleshooting & QC** - Error resolution and quality control procedures

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Visit `http://localhost:3000` to view the application.

## 🏗️ Project Structure

```
studio-flex-training/
├── app/                          # Next.js app directory
│   ├── modules/                  # Training module pages
│   │   ├── [slug]/              # Dynamic module pages
│   │   └── page.tsx             # Modules listing
│   ├── progress/                 # Progress tracking page
│   ├── scenarios/                # Real-world scenarios
│   ├── layout.tsx               # Root layout with ProgressProvider
│   └── page.tsx                 # Homepage
├── components/                   # React components
│   ├── common/                  # Shared components
│   │   ├── ModuleCard.tsx
│   │   └── ProgressRing.tsx
│   ├── layout/                  # Layout components
│   │   ├── MainLayout.tsx
│   │   ├── Navbar.tsx
│   │   └── Sidebar.tsx
│   └── ui/                      # Shadcn UI components
├── contexts/                     # React contexts
│   └── ProgressContext.tsx      # Progress state management
├── data/                        # Static training data
│   ├── modules/                 # Module content (JSON)
│   ├── quizzes/                 # Quiz questions
│   ├── flashcards/              # Flashcard data
│   └── scenarios/               # Scenario data
├── hooks/                       # Custom React hooks
│   └── useReducedMotion.ts
├── lib/                         # Utility functions
│   ├── animations.ts            # Framer Motion variants
│   ├── storage.ts               # localStorage utilities
│   └── utils.ts                 # Helper functions
└── globals.css                  # Global styles with design tokens
```

## 🎨 Design System

The application uses a purple/lavender color scheme inspired by modern fitness apps:

- **Primary**: Purple (#8B7FD8) - Main interactive elements
- **Secondary**: Lavender (#C4B5FD) - Accents and highlights
- **Accent**: Pink (#F8BBD0) - Call-to-action elements
- **Mint**: Mint green (#B2DFDB) - Success states and complementary color

### Features

- Glass-morphism effects
- Soft shadows and rounded corners
- Smooth animations with Framer Motion
- Responsive design (mobile, tablet, desktop)
- Dark mode support

## 🔧 Technologies Used

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Utility-first styling
- **Shadcn UI** - High-quality component library
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **localStorage** - Client-side data persistence

## 📦 What's Implemented

### ✅ FULLY COMPLETED

All features have been implemented! The application is production-ready with:

**Core Features:**
- [x] Project setup with Next.js 15, TypeScript, Tailwind CSS
- [x] Design system with purple/lavender theme from fitness app reference
- [x] Shared UI components (cards, progress rings, navigation)
- [x] Layout structure with navbar, sidebar, and main layout
- [x] All 7 training modules with comprehensive content (500+ sections)
- [x] Module viewing pages with rich content display
- [x] Progress tracking with localStorage persistence
- [x] Progress dashboard with stats and completion tracking
- [x] Framer Motion animations throughout
- [x] Fully responsive design (mobile, tablet, desktop)
- [x] Homepage with module overview

**Interactive Learning:**
- [x] **Complete Quiz System** with 70+ questions
  - Interactive question navigation
  - Multiple choice and true/false questions
  - Real-time score calculation
  - Results screen with confetti celebration
  - Detailed explanations and review mode
  - Retry functionality

- [x] **Full Flashcard System** with 150+ cards
  - 3D flip animations
  - "Know it" / "Review Again" sorting
  - Progress tracking per module
  - Shuffle and reset functionality
  - Sequential navigation

- [x] **Interactive Scenarios** with 5 real-world cases
  - Step-by-step decision points
  - Immediate feedback on choices
  - Completion tracking
  - Learning objectives summary

**Polish & Production-Ready:**
- [x] Error boundaries with user-friendly error pages
- [x] Loading states throughout the application
- [x] 404 page with navigation
- [x] Accessibility features (semantic HTML, ARIA labels, keyboard navigation)
- [x] Client-side progress persistence
- [x] Performance optimizations

## 🎓 Training Content

All training content is stored as static JSON in the `data/` directory:

- **Modules**: Comprehensive training material with sections, content types (headings, paragraphs, lists, callouts, image placeholders)
- **Quizzes**: Multiple choice, true/false, and scenario-based questions with explanations
- **Flashcards**: Front/back cards organized by category
- **Scenarios**: Multi-step interactive scenarios with branching feedback

## 🔐 Data Persistence

Progress data is stored in browser localStorage:

- Module completion status
- Section completion tracking
- Quiz scores and attempts
- Flashcard progress (mastered vs. reviewing)
- Time spent per module

Data persists across sessions but is device-specific.

## 🎯 Learning Objectives

By completing this training, technicians will be able to:

- Operate the Studio 7 Flex PCR system safely and effectively
- Perform respiratory, UTI, and STI panel testing
- Interpret results and troubleshoot common issues
- Follow quality control procedures and regulatory requirements
- Maintain and calibrate the instrument properly

## 📝 Next Steps (Optional Enhancements)

The application is fully functional! Optional enhancements:

1. **Print Certificates** - Add print stylesheets for completion certificates
2. **PWA Support** - Add service worker for offline access
3. **Analytics** - Track user progress and quiz performance
4. **Backend Integration** - Connect to database for multi-device sync
5. **Additional Content** - Add more scenarios and quiz questions
6. **Video Integration** - Embed training videos in modules
7. **Gamification** - Add badges, achievements, and leaderboards
8. **Deploy to Production** - Deploy to Vercel, Netlify, or AWS

## 🤝 Contributing

This is a training application. Modify content in `data/` directory to customize for your organization's needs.

## 📄 License

Proprietary - Internal training use only

## 🆘 Support

For technical questions or content updates, contact the laboratory training coordinator.

---

Built with ❤️ for laboratory professionals
