#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🎌 Japanese Listening Master - Setup Script');
console.log('==========================================\n');

// Check if package.json exists
if (!fs.existsSync('package.json')) {
  console.error('❌ package.json not found. Please run this script from the project root.');
  process.exit(1);
}

// Check if .env exists
if (!fs.existsSync('.env')) {
  console.log('📝 Creating .env file from template...');
  try {
    fs.copyFileSync('env.example', '.env');
    console.log('✅ .env file created successfully!');
    console.log('⚠️  Please update .env with your Salesforce credentials.\n');
  } catch (error) {
    console.error('❌ Failed to create .env file:', error.message);
  }
} else {
  console.log('✅ .env file already exists\n');
}

// Create public/audio directory structure
const audioDirs = [
  'public/audio/n5/lesson1',
  'public/audio/n4/lesson1',
  'public/audio/n3/lesson1',
  'public/audio/n2/lesson1',
  'public/audio/n1/lesson1'
];

console.log('📁 Creating audio directory structure...');
audioDirs.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`✅ Created ${dir}`);
  } else {
    console.log(`✅ ${dir} already exists`);
  }
});

// Create placeholder audio files info
const placeholderInfo = `
# Audio Files Setup

Place your audio files in the following structure:

public/audio/
├── n5/lesson1/
│   ├── sentence1.mp3
│   ├── sentence2.mp3
│   └── sentence3.mp3
├── n4/lesson1/
│   ├── sentence1.mp3
│   └── sentence2.mp3
└── ...

Each audio file should be:
- Maximum 30 seconds long
- Clear Japanese pronunciation
- Single sentence per file
- MP3 format recommended
`;

fs.writeFileSync('public/audio/README.md', placeholderInfo);
console.log('✅ Created audio setup guide at public/audio/README.md\n');

console.log('🚀 Setup complete! Next steps:');
console.log('1. Update .env with your Salesforce credentials');
console.log('2. Add audio files to public/audio/ directories');
console.log('3. Run: npm install');
console.log('4. Run: npm start');
console.log('\n📚 See README.md for detailed setup instructions.');

