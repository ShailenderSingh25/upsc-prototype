# Prelims Prep - UPSC Study Assistant

## Overview
A mobile-first UPSC Prelims study assistant prototype that helps students analyze topics for exam preparation. This is a UX/flow prototype with static placeholder content focused on clean layout, navigation, and user experience.

## Current State
- **Phase**: Frontend prototype (complete)
- **Status**: Fully functional two-screen navigation with placeholder content
- **Last Updated**: December 2024

## Architecture

### Technology Stack
- **Frontend**: React Native with Expo SDK 54
- **Navigation**: React Navigation 7 (Stack Navigator)
- **Styling**: React Native StyleSheet with custom theme constants

### Project Structure
```
client/
├── App.tsx                 # Root component with providers
├── components/             # Reusable UI components
│   ├── Button.tsx          # Primary button with spring animation
│   ├── Card.tsx            # Elevated card component
│   ├── ErrorBoundary.tsx   # App crash handler
│   ├── HeaderTitle.tsx     # Custom header with app icon
│   ├── ThemedText.tsx      # Themed text component
│   └── ThemedView.tsx      # Themed view component
├── constants/
│   └── theme.ts            # Colors, spacing, typography
├── hooks/
│   ├── useColorScheme.ts   # System color scheme
│   ├── useScreenOptions.ts # Navigation options
│   └── useTheme.ts         # Theme hook
├── navigation/
│   └── RootStackNavigator.tsx  # Main stack navigation
└── screens/
    ├── HomeScreen.tsx      # Topic input screen
    └── ResultsScreen.tsx   # Analysis results screen
```

## Features

### Screen 1: Home / Input Screen
- App name and subtitle header
- Search input for topic entry
- Suggestion chips (4 example UPSC topics)
- "Analyse for Prelims" button
- Optional photo notes link (placeholder)

### Screen 2: Results Screen
- Topic displayed as heading
- Prelims Priority Map (High/Medium/Low priority sections)
- "What's Missing" section with important gaps
- PYQ-style multiple choice questions
- "Try another topic" navigation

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
