#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🎵 Audio File Checker');
console.log('====================\n');

const audioPath = 'public/audio/n5/lesson1/sentence1.mp3';
const fullPath = path.resolve(audioPath);

console.log(`Checking: ${audioPath}`);
console.log(`Full path: ${fullPath}`);

if (fs.existsSync(fullPath)) {
  const stats = fs.statSync(fullPath);
  console.log('✅ Audio file found!');
  console.log(`   Size: ${(stats.size / 1024).toFixed(2)} KB`);
  console.log(`   Modified: ${stats.mtime.toLocaleString()}`);
} else {
  console.log('❌ Audio file not found!');
  console.log('   Expected location: public/audio/n5/lesson1/sentence1.mp3');
  console.log('   Make sure the file exists at this path.');
}

// Check directory structure
console.log('\n📁 Directory Structure:');
const checkDir = (dir, level = 0) => {
  const indent = '  '.repeat(level);
  if (fs.existsSync(dir)) {
    console.log(`${indent}✅ ${dir}/`);
    try {
      const items = fs.readdirSync(dir);
      items.forEach(item => {
        const itemPath = path.join(dir, item);
        const stats = fs.statSync(itemPath);
        if (stats.isDirectory()) {
          checkDir(itemPath, level + 1);
        } else {
          console.log(`${indent}  📄 ${item} (${(stats.size / 1024).toFixed(2)} KB)`);
        }
      });
    } catch (error) {
      console.log(`${indent}  ❌ Error reading directory: ${error.message}`);
    }
  } else {
    console.log(`${indent}❌ ${dir}/ (not found)`);
  }
};

checkDir('public');
checkDir('public/audio');
checkDir('public/audio/n5');
checkDir('public/audio/n5/lesson1');

console.log('\n🔧 Troubleshooting:');
console.log('1. Make sure the audio file is in the correct location');
console.log('2. Check file permissions');
console.log('3. Verify the file is a valid MP3');
console.log('4. Try accessing the file directly in browser: http://localhost:3000/audio/n5/lesson1/sentence1.mp3');
