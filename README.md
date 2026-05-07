# VISIONVAULT - Career & Education Adviser

A comprehensive web application that provides personalized career guidance and educational recommendations for students and parents.

## 🚀 Features

- **Multi-language Support**: English, Hindi, and Kannada
- **User Roles**: Student and Parent dashboards
- **Interactive Quiz Flow**: Interest-based course and exam recommendations
- **College Discovery**: Government colleges with map integration
- **Timeline Tracker**: Important exam and application dates
- **Study Materials**: Downloadable resources for offline use
- **Scholarship Finder**: Filtered scholarship opportunities
- **PWA Support**: Offline functionality with cached data
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Works seamlessly on all devices

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS with shadcn/ui components
- **Animations**: Framer Motion
- **Routing**: React Router v6 with lazy loading
- **State Management**: Zustand + React Query
- **Authentication**: Firebase (Email, Google, Phone OTP)
- **Database**: Firestore
- **Forms**: React Hook Form + Zod validation
- **i18n**: i18next + react-i18next
- **Maps**: Leaflet + OpenStreetMap
- **PWA**: Vite PWA plugin + Workbox
- **Testing**: Vitest + React Testing Library

## 📁 Project Structure

```
visionvault/
├── src/
│   ├── app/                 # App components and providers
│   ├── components/ui/        # Reusable UI components
│   ├── routes/              # Page components
│   │   ├── Quiz/            # Quiz flow components
│   │   └── legal/           # Legal pages
│   ├── store/               # Zustand stores
│   ├── services/            # Firebase and API services
│   ├── types/               # TypeScript type definitions
│   ├── lib/                 # Utility functions
│   ├── hooks/               # Custom React hooks
│   ├── i18n.ts              # Internationalization setup
│   └── locales/             # Translation files
├── seed/                    # Mock data files
├── public/                  # Static assets
├── firestore.rules          # Firebase security rules
└── vite.config.ts          # Vite configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Firebase account

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd visionvault
```

2. Install dependencies:
```bash
npm install
```

### Firebase Setup

1. Create a new Firebase project at [Firebase Console](https://console.firebase.google.com/)

2. Enable the following services:
   - Authentication (Email/Password, Google, Phone)
   - Firestore Database
   - (Optional) Cloud Functions

3. Get your Firebase configuration and update `src/services/firebase.ts`:
```typescript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id"
}
```

4. Deploy Firestore security rules:
```bash
firebase deploy --only firestore:rules
```

### Running the Application

1. Start the development server:
```bash
npm run dev
```

2. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production

```bash
npm run build
npm run preview
```

## 📱 PWA Installation

The app supports installation as a Progressive Web App:

1. Open the app in Chrome/Edge
2. Click the install icon in the address bar
3. Follow the prompts to install

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file in the root directory:

```env
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
```

### Firebase Authentication Providers

Enable the following providers in Firebase Console:

1. **Email/Password**: Enable email authentication
2. **Google**: Enable Google Sign-In
3. **Phone**: Enable phone authentication (requires reCAPTCHA)

## 🌐 Internationalization

The app supports three languages:

- **English** (en) - Default
- **Hindi** (hi) - हिन्दी
- **Kannada** (kn) - ಕನ್ನಡ

Translation files are located in `src/locales/{lang}/common.json`.

## 📊 Data Seeding

Mock data is provided in the `seed/` directory:

- `interests.json` - Available interest categories
- `courses.json` - Course information
- `exams.json` - Entrance exam details
- `colleges.json` - Government college data
- `scholarships.json` - Scholarship opportunities
- `timeline.json` - Important dates and events

## 🧪 Testing

Run the test suite:

```bash
npm run test
```

Run tests in watch mode:

```bash
npm run test:watch
```

## 📝 Development Guidelines

### Code Style

- Use TypeScript for all new code
- Follow the existing component structure
- Use Tailwind CSS for styling
- Implement proper error handling
- Add loading states for async operations

### Component Structure

```typescript
import React from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { Button } from '../components/ui/Button'

const ComponentName: React.FC = () => {
  // Component logic
  
  return (
    <motion.div>
      {/* JSX content */}
    </motion.div>
  )
}

export default ComponentName
```

### State Management

- Use Zustand for global state
- Use React Query for server state
- Keep component state local when possible

## 🚀 Deployment

### Vercel

1. Connect your GitHub repository to Vercel
2. Add environment variables
3. Deploy automatically on push to main branch

### Firebase Hosting

```bash
npm run build
firebase deploy
```

### Netlify

1. Connect your repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:

- Email: support@visionvault.app
- GitHub Issues: [Create an issue](https://github.com/your-username/visionvault/issues)

## 🙏 Acknowledgments

- [Firebase](https://firebase.google.com/) for authentication and database
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [shadcn/ui](https://ui.shadcn.com/) for UI components
- [Framer Motion](https://www.framer.com/motion/) for animations
- [React Router](https://reactrouter.com/) for routing
