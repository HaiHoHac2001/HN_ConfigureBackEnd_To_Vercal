# 🎌 Japanese Listening Master - Quick Start Guide

## What We've Built

A comprehensive Japanese listening comprehension application with the following features:

### ✅ Core Features Implemented
- **ReactJS Frontend** with modern UI using Tailwind CSS
- **Salesforce Integration** for user authentication and progress tracking
- **HTML5 Audio Player** with sentence-by-sentence playback control
- **Multiple Input Modes**: Romaji, Hiragana, Katakana, Kanji
- **Smart Answer Checking** with fuzzy matching
- **Guest Mode** for trying lessons without registration
- **Progress Tracking** with scoring and analytics
- **JLPT Level Support** (N5-N1)

### 🏗️ Project Structure
```
source/
├── src/
│   ├── components/          # Reusable UI components
│   ├── contexts/           # React contexts (Auth)
│   ├── pages/              # Main application pages
│   ├── data/               # Demo lesson data
│   └── utils/              # Text processing utilities
├── public/audio/           # Audio files directory
├── package.json            # Dependencies and scripts
├── tailwind.config.js      # Tailwind CSS configuration
└── README.md               # Detailed documentation
```

## 🚀 Quick Start (3 Steps)

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment (Optional for Demo)
```bash
# Edit .env file with your Salesforce credentials
# For demo purposes, you can skip this step
```

### 3. Start Development Server
```bash
npm start
```

The application will be available at `http://localhost:3000`

## 🎯 How to Use

### Guest Mode (No Registration Required)
1. Visit `http://localhost:3000`
2. Select a JLPT level (N5-N1)
3. Choose a lesson
4. Listen to audio and type your answers
5. View results (progress not saved)

### Registered Mode (Full Features)
1. Click "Login" to authenticate with Salesforce
2. Access dashboard with progress tracking
3. Complete lessons with persistent progress
4. View detailed analytics and streaks

## 🎧 Adding Audio Files

Place your audio files in the following structure:
```
public/audio/
├── n5/lesson1/
│   ├── sentence1.mp3
│   ├── sentence2.mp3
│   └── sentence3.mp3
├── n4/lesson1/
│   ├── sentence1.mp3
│   └── sentence2.mp3
└── ...
```

**Audio Requirements:**
- Maximum 30 seconds per file
- Clear Japanese pronunciation
- Single sentence per file
- MP3 format recommended

## 🔧 Configuration

### Salesforce Setup (Optional)
1. Create a Salesforce Connected App
2. Update `.env` with your credentials:
   ```
   REACT_APP_SALESFORCE_CLIENT_ID=your_client_id
   REACT_APP_SALESFORCE_CLIENT_SECRET=your_client_secret
   ```

### Customizing Lessons
Edit `src/data/demoLessons.js` to add your own lesson content.

## 📱 Features Overview

### Audio Player
- Play/pause/restart controls
- Volume control and mute
- Progress bar with seeking
- Auto-advance after completion

### Input System
- **Romaji Mode**: Type "konnichiwa" → converts to こんにちは
- **Hiragana Mode**: Direct hiragana input
- **Katakana Mode**: Katakana input (converted for comparison)
- **Kanji Mode**: Mixed script with IME support

### Answer Checking
- Exact match comparison
- Fuzzy matching with Levenshtein distance
- Real-time feedback with color coding
- Detailed answer review

### Progress Tracking
- Score calculation and accuracy metrics
- Streak tracking
- Level-based progress (N5-N1)
- Detailed analytics dashboard

## 🎨 UI Components

- **Modern Design**: Clean, responsive interface
- **Japanese Typography**: Noto Sans JP font
- **Color-coded Feedback**: Green for correct, red for incorrect
- **Progress Indicators**: Visual progress tracking
- **Responsive Layout**: Works on desktop and mobile

## 🔍 Testing the Application

1. **Start the app**: `npm start`
2. **Try Guest Mode**: Select N5 level, lesson 1
3. **Test Audio Player**: Click play to hear audio (demo files needed)
4. **Test Input Modes**: Try different input modes
5. **Check Results**: Complete a lesson to see scoring

## 📚 Next Steps

1. **Add Real Audio Files**: Replace demo audio with actual Japanese recordings
2. **Configure Salesforce**: Set up Connected App for full functionality
3. **Customize Lessons**: Add your own lesson content
4. **Deploy**: Build and deploy to your hosting platform

## 🆘 Troubleshooting

### Common Issues
- **Audio not playing**: Check if audio files exist in `public/audio/`
- **Login not working**: Verify Salesforce credentials in `.env`
- **Build errors**: Run `npm install` to ensure all dependencies are installed

### Getting Help
- Check `README.md` for detailed documentation
- Review `src/data/demoLessons.js` for lesson structure
- Examine `src/components/` for component usage

## 🎉 You're Ready!

Your Japanese Listening Master application is now ready to use. Start with guest mode to test the features, then configure Salesforce for full functionality.

**Happy Learning! 頑張ってください！** 🎌

