#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');

console.log('🎌 Japanese Listening Master - Quick Start');
console.log('==========================================\n');

// Check if node_modules exists
if (!fs.existsSync('node_modules')) {
  console.log('📦 Installing dependencies...');
  try {
    execSync('npm install', { stdio: 'inherit' });
    console.log('✅ Dependencies installed successfully!\n');
  } catch (error) {
    console.error('❌ Failed to install dependencies:', error.message);
    process.exit(1);
  }
} else {
  console.log('✅ Dependencies already installed\n');
}

// Check if .env exists
if (!fs.existsSync('.env')) {
  console.log('⚠️  .env file not found. Please run setup.js first or create .env manually.');
  console.log('   Copy env.example to .env and update with your Salesforce credentials.\n');
} else {
  console.log('✅ .env file found\n');
}

console.log('🚀 Starting development server...');
console.log('   The app will be available at http://localhost:3000\n');

try {
  execSync('npm start', { stdio: 'inherit' });
} catch (error) {
  console.error('❌ Failed to start development server:', error.message);
  process.exit(1);
}

