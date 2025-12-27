# Prelims Prep - UPSC Study Assistant

## Overview
A mobile-first UPSC Prelims study assistant that helps students analyze topics for exam preparation using AI-powered analysis. Features user authentication and saves recent topic history.

## Current State
- **Phase**: Production ready
- **Status**: Full-stack app with authentication, AI analysis, and topic history
- **Published URL**: https://ups-prototype--shailenders690.replit.app
- **Last Updated**: December 2024

## Building a Standalone Mobile App (APK)

### Step-by-Step Guide (Important!)

Follow this exact order to avoid login/connection issues:

| Step | Action | Details |
|------|--------|---------|
| 1 | Finish building the app | Complete all features and testing |
| 2 | Publish on Replit | Click "Publish" button and wait for completion |
| 3 | Get your published URL | Copy the URL (like `your-app.replit.app`) |
| 4 | Update the configuration | Ask me to update with your published URL |
| 5 | Download project as ZIP | Use the three-dot menu in Files panel |
| 6 | Build the APK | Run `eas build --platform android --profile production` |
| 7 | Install and use | Download APK and install on your phone |

### Key Rule
**Always publish first, then build APK.** This ensures your mobile app connects to your live server.

### Configuration Files
- `eas.json` - Contains the production API URL for standalone builds
- `client/lib/query-client.ts` - API connection settings

## Architecture

### Technology Stack
- **Frontend**: React Native with Expo SDK 54
- **Backend**: Express.js with TypeScript
- **Database**: PostgreSQL (users, sessions, topic history)
- **AI**: OpenAI API for topic analysis
- **Navigation**: React Navigation 7 (Stack Navigator)

### Project Structure
```
client/
├── App.tsx                 # Root component with providers
├── components/             # Reusable UI components
├── contexts/
│   └── AuthContext.tsx     # Authentication state management
├── constants/
│   └── theme.ts            # Colors, spacing, typography
├── lib/
│   └── query-client.ts     # API connection (update URL here)
├── navigation/
│   └── RootStackNavigator.tsx
└── screens/
    ├── AuthScreen.tsx      # Login/signup screen
    ├── HomeScreen.tsx      # Topic input + recent topics
    └── ResultsScreen.tsx   # AI analysis results

server/
├── api/
│   ├── auth.ts             # Authentication endpoints
│   └── history.ts          # Topic history endpoints
├── storage.ts              # Database operations
└── routes.ts               # API route registration

shared/
└── schema.ts               # Database schema (users, sessions, topics)
```

## Features

### Authentication
- Email or phone number sign-up/login
- Secure password hashing with bcrypt
- Session-based authentication with bearer tokens

### Topic Analysis
- AI-powered analysis using OpenAI
- Priority levels (High/Medium/Low) for exam relevance
- Missing important points identification
- Practice MCQ questions with answers

### Topic History
- Automatically saves last 3 analyzed topics
- Quick access to previous analyses
- Tied to user account

## Design System

### Color Palette
- **Primary**: Deep blue (#1E3A8A)
- **Accent**: Amber (#F59E0B)
- **Background**: Off-white (#F8FAFC)
- **Success**: Green (#10B981)

### Typography
- System fonts with defined hierarchy (H1-H4, Body, Small, Caption)

## User Preferences
- Mobile-first design priority
- Clean, professional exam-prep aesthetic
- No emojis or playful elements
- Stack-based navigation (no tab bar)

## Development Notes
- Run with `npm run all:dev` to start both Expo and Express servers
- Expo runs on port 8081, Express on port 5000
- Test on physical device via Expo Go QR code
- OpenAI API key stored in Replit Secrets
