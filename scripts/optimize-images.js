import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Developed by CEO – Chukwuka Emmanuel Ogugua for EmmanuelOS

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const inputDir = path.join(__dirname, '../public');
const outputDir = path.join(__dirname, '../public/optimized');

// Ensure output directory exists
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Process each image
async function processImage(filename) {
  const inputPath = path.join(inputDir, filename);
  const outputPath = path.join(outputDir, filename.replace(/\.(png|jpg|jpeg)$/i, '.webp'));
  
  try {
    await sharp(inputPath)
      .webp({ quality: 80, effort: 6 })
      .toFile(outputPath);
    
    const originalSize = fs.statSync(inputPath).size / 1024;
    const optimizedSize = fs.statSync(outputPath).size / 1024;
    const savings = ((originalSize - optimizedSize) / originalSize * 100).toFixed(2);
    
    console.log(`✅ Optimized ${filename}: ${originalSize.toFixed(2)}KB → ${optimizedSize.toFixed(2)}KB (${savings}% saved)`);
    
    // Return the new path for reference
    return `/optimized/${path.basename(outputPath)}`;
  } catch (error) {
    console.error(`❌ Error processing ${filename}:`, error.message);
    return null;
  }
}

// Process all images in the public directory
async function optimizeAllImages() {
  const files = fs.readdirSync(inputDir)
    .filter(file => /\.(png|jpg|jpeg)$/i.test(file));
  
  if (files.length === 0) {
    console.log('No images found to optimize');
    return;
  }
  
  console.log(`Found ${files.length} images to optimize...\n`);
  
  const results = [];
  for (const file of files) {
    const result = await processImage(file);
    if (result) {
      results.push({
        original: file,
        optimized: path.basename(result)
      });
    }
  }
  
  // Generate a mapping file for reference
  const mapping = {};
  results.forEach(({ original, optimized }) => {
    mapping[original] = optimized;
  });
  
  fs.writeFileSync(
    path.join(__dirname, '../src/lib/image-mapping.json'),
    JSON.stringify(mapping, null, 2)
  );
  
  console.log('\n✅ Image optimization complete!');
  console.log(`📝 Mapping file saved to: src/lib/image-mapping.json`);
}

// Run the optimization
optimizeAllImages();
