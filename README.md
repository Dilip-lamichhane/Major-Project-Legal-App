# Nepal Legal Adviser

A React Native app that provides legal information and advice for common legal issues in Nepal. The app uses AI to respond to questions in various legal categories, helping users understand Nepalese laws in an accessible way.

## Features

- **Categorized Legal Topics**: Browse through different legal categories like Vehicle Laws, Land Laws, Women's Rights, and more.
- **Interactive AI Chat**: Ask questions about specific legal topics and get relevant responses with law references.
- **Category Locking**: Ensures responses stay relevant to the selected category.
- **Animated UI**: Smooth, responsive interface with beautiful animations.
- **Emergency Clear**: Quick "panic button" to clear chat history for privacy.

## Technology Stack

- **React Native** with **Expo**
- **TypeScript** for type safety
- **NativeWind** (TailwindCSS for React Native)
- **Anime.js** for animations
- **Lottie** for loading animations
- **React Navigation** for app navigation
- **React Native Paper** for UI components

## Getting Started

### Prerequisites

- Node.js (v16 or later)
- npm or yarn
- Expo CLI

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Install dependencies:
   ```
   cd Legal-App
   npm install
   ```

3. Start the development server:
   ```
   npm start
   ```

4. Use the Expo Go app on your device to scan the QR code, or run on an emulator.

## Project Structure

```
Legal-App/
├── app/                      # Main application screens
│   ├── _layout.jsx           # Root layout with navigation setup
│   ├── index.jsx             # Home screen with categories
│   └── chat/[id].tsx         # Chat screen for each category
├── components/               # Reusable UI components
│   ├── categories/           # Category-related components
│   ├── chat/                 # Chat interface components
│   └── ui/                   # General UI components
├── utils/                    # Utility functions and data
│   ├── animations.js         # Animation utilities
│   ├── categoryData.js       # Legal category data
│   └── theme.js              # Theme configuration
└── assets/                   # Static assets
    └── lottie/               # Lottie animation files
```

## Legal Disclaimer

This app provides general legal information for educational purposes only. It is not a substitute for professional legal advice. Always consult with a qualified legal professional for specific legal issues.

## License

This project is licensed under the MIT License.

## Acknowledgments

- Designed and developed for educational purposes
- Legal information is simulated for demonstration purposes
