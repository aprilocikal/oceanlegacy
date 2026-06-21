#!/usr/bin/env node
/**
 * Ocean Legacy Bank - Image to WebP Converter
 * Usage: node scripts/convert-to-webp.js [source-dir] [output-dir]
 * Default: converts all images in public/images-raw to public/images
 */

import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SOURCE_DIR = process.argv[2] || path.join(__dirname, '../public/images-raw');
const OUTPUT_DIR = process.argv[3] || path.join(__dirname, '../public/images');

const SUPPORTED_FORMATS = ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.tiff', '.tif'];

async function convertToWebP(filePath, outputDir) {
  const ext = path.extname(filePath).toLowerCase();
  if (!SUPPORTED_FORMATS.includes(ext)) return;

  const baseName = path.basename(filePath, ext);
  const outputPath = path.join(outputDir, `${baseName}.webp`);

  try {
    await sharp(filePath)
      .webp({ quality: 85 })
      .toFile(outputPath);
    console.log(`✅ Converted: ${path.basename(filePath)} → ${baseName}.webp`);
  } catch (err) {
    console.error(`❌ Error converting ${filePath}:`, err.message);
  }
}

async function processDirectory(sourceDir, outputDir) {
  if (!fs.existsSync(sourceDir)) {
    console.log(`📁 Source directory not found: ${sourceDir}`);
    console.log('Creating it for you...');
    fs.mkdirSync(sourceDir, { recursive: true });
    console.log(`✅ Created: ${sourceDir}`);
    console.log('Place your images in this folder and run the script again.');
    return;
  }

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
    console.log(`✅ Created output directory: ${outputDir}`);
  }

  const files = fs.readdirSync(sourceDir);
  const imageFiles = files.filter(f => 
    SUPPORTED_FORMATS.includes(path.extname(f).toLowerCase())
  );

  if (imageFiles.length === 0) {
    console.log('No image files found in source directory.');
    return;
  }

  console.log(`🖼️  Found ${imageFiles.length} image(s) to convert...\n`);

  for (const file of imageFiles) {
    await convertToWebP(path.join(sourceDir, file), outputDir);
  }

  console.log('\n🎉 Conversion complete!');
  console.log(`📂 WebP images saved to: ${outputDir}`);
}

processDirectory(SOURCE_DIR, OUTPUT_DIR);
