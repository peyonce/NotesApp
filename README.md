# Notes App

A secure and responsive note-taking application built with React Native, Expo, and TypeScript. This app allows users to create, manage, and organize their notes with authentication and category support.

## Features

### Authentication & User Management
- **User Registration** - Create account with email, username, and password
- **User Login** - Secure authentication system
- **Profile Management** - Basic user profile functionality
- **Protected Routes** - Secure access to authenticated features

### Notes Management
- **Create Notes** - Add new notes with title, content, and category
- **Read Notes** - View all your notes in an organized list
- **Update Notes** - Edit existing notes with timestamp tracking
- **Delete Notes** - Remove notes with confirmation
- **Search Functionality** - Search through note content and titles
- **Sorting** - Sort notes by date (newest/oldest first)
- **Categories** - Organize notes into Personal, Work, and Study categories

### Technical Features
- **Responsive Design** - Optimized for mobile, tablet, and desktop
- **TypeScript** - Full type safety and better development experience
- **Modern UI** - Clean and intuitive user interface
- **Real-time Updates** - Instant search and filtering

##  Screens

### Authentication Screens
- **Login Screen** (`/login`) - User sign in
- **Register Screen** (`/register`) - User registration
- **Combined Auth Screen** (`/auth`) - All-in-one authentication

### Main Application
- **Notes Dashboard** (`/(tabs)`) - Main notes interface with:
  - Notes list with categories
  - Search and sort controls
  - Add new note functionality
  - Edit and delete options

## Technology Stack

- **Frontend**: React Native with Expo
- **Navigation**: Expo Router (File-based routing)
- **Language**: TypeScript
- **Styling**: React Native StyleSheet
- **State Management**: React Hooks (useState)
- **Development**: Expo Dev Client

## Installation & Setup

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn
- Expo CLI

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   
 