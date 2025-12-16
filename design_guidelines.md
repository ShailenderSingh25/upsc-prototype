# UPSC Prelims Study Assistant - Design Guidelines

## Architecture Decisions

### Authentication
**No Authentication Required**
- This is a single-user utility app with local-only functionality
- No user accounts, login, or data sync needed
- No profile/settings screen required for this prototype

### Navigation
**Stack-Only Navigation**
- Linear flow between two screens (Home → Results)
- Back navigation from Results to Home via "Try another topic" button
- No tab bar or drawer needed
- Simple stack-based routing

## Screen Specifications

### Screen 1: Home / Input Screen

**Purpose**: Allow users to input or select a study topic for analysis

**Layout**:
- **Header**: Custom transparent header
  - App name/logo centered
  - No left/right buttons
  - No search functionality in header
- **Main Content**: Scrollable view
  - Content centered vertically when possible
  - Safe area insets: top = insets.top + Spacing.xl, bottom = insets.bottom + Spacing.xl
- **Components**:
  - Large centered search/text input field
  - Suggestion chips (horizontal scrollable row of 4 example topics)
  - Primary action button "Analyse for Prelims"
  - Secondary text link "Add photo of notes (optional)"

**Interaction**:
- Search bar is a text input (not actual search)
- Suggestion chips are tappable and populate the search bar
- Primary button navigates to Results screen with topic text
- Photo link is non-functional (placeholder only)

### Screen 2: Results Screen

**Purpose**: Display analysis results for the selected topic

**Layout**:
- **Header**: Default navigation header
  - Left button: Back arrow (navigates to Home)
  - Title: Selected topic name
  - No right button
  - No search bar
- **Main Content**: Scrollable view (single column)
  - Safe area insets: top = Spacing.xl, bottom = insets.bottom + Spacing.xl
- **Components**:
  - Topic heading (large text)
  - Three distinct card sections:
    1. Priority Map (with nested subsections)
    2. What's Missing
    3. PYQ Questions (multiple choice format)
  - Bottom action button "Try another topic"

**Section Structure**:
- Each section is a clearly separated card with:
  - Section title
  - White/light background
  - Generous padding
  - Spacing.lg between sections

## Design System

### Color Palette
**Professional Exam-Prep Aesthetic**
- **Primary**: Deep blue (#1E3A8A) - conveys trust and focus
- **Secondary**: Slate gray (#475569) - for secondary text
- **Background**: Off-white (#F8FAFC) - reduces eye strain
- **Surface**: White (#FFFFFF) - for cards and inputs
- **Accent**: Amber (#F59E0B) - sparingly for high priority items
- **Text Primary**: Dark gray (#1E293B)
- **Text Secondary**: Medium gray (#64748B)
- **Border**: Light gray (#E2E8F0)
- **Success**: Green (#10B981) - for correct answers

### Typography
**System Fonts** (platform native)
- **Heading 1**: 28px, Bold (screen titles)
- **Heading 2**: 22px, SemiBold (section titles)
- **Heading 3**: 18px, SemiBold (subsection titles)
- **Body**: 16px, Regular (content, questions)
- **Body Small**: 14px, Regular (secondary text, options)
- **Caption**: 12px, Regular (hints, metadata)

### Spacing System
- **xs**: 4px
- **sm**: 8px
- **md**: 12px
- **lg**: 16px
- **xl**: 24px
- **2xl**: 32px
- **3xl**: 48px

### Component Specifications

**Search/Input Bar** (Home Screen):
- Height: 56px
- Border radius: 12px
- Background: White
- Border: 1px solid Border color
- Placeholder color: Text Secondary
- Font: Body
- Padding: Spacing.lg
- Shadow: subtle (shadowOffset: {width: 0, height: 1}, shadowOpacity: 0.05, shadowRadius: 2)

**Suggestion Chips**:
- Height: 36px
- Border radius: 18px
- Background: White
- Border: 1px solid Border color
- Padding: Spacing.sm horizontal, Spacing.xs vertical
- Font: Body Small
- Spacing between chips: Spacing.sm
- Active state: Border color changes to Primary

**Primary Button**:
- Height: 52px
- Border radius: 12px
- Background: Primary color
- Text: White, Body, SemiBold
- Full width minus horizontal margins (Spacing.lg)
- Press feedback: Opacity 0.8
- No shadow

**Secondary Link**:
- Font: Body Small
- Color: Secondary
- Underline on press
- No background

**Section Cards**:
- Background: White
- Border radius: 12px
- Padding: Spacing.xl
- Shadow: subtle (shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.05, shadowRadius: 4)
- Margin horizontal: Spacing.lg
- Margin between cards: Spacing.lg

**Priority Subsections**:
- Title: Heading 3
- Bullet points: Body, with 8px circle indicator
- High Priority: Amber accent for title and bullets
- Medium Priority: Primary color for title, gray bullets
- Low Priority: Secondary color for title and bullets
- Spacing between bullets: Spacing.sm

**MCQ Questions**:
- Question number: Caption, Secondary color
- Question text: Body, Text Primary
- Options: Body Small
- Option format: "A. [option text]"
- Padding between options: Spacing.md
- Correct answer: Success color, SemiBold
- Container per question: Light background (#F1F5F9), Border radius: 8px, Padding: Spacing.lg

### Accessibility
- Minimum touch target: 44px
- Color contrast ratio: 4.5:1 for body text, 3:1 for large text
- All interactive elements have visual press states
- Text remains readable at 200% zoom

### Visual Design Principles
- **Minimalist**: No decorative graphics, emojis, or illustrations
- **Focused**: Clear visual hierarchy with generous white space
- **Professional**: Neutral color palette, system fonts
- **Clean Separation**: Clear boundaries between content sections
- **Mobile-First**: Single column layout, thumb-friendly spacing

### Assets Required
**None** - This prototype uses:
- System icons only (back arrow from Expo vector icons)
- Text-only interface
- No custom images or graphics