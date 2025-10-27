import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Developed by CEO – Chukwuka Emmanuel Ogugua for EmmanuelOS

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const inputDir = path.join(__dirname, '../public/images');
const outputDir = path.join(__dirname, '../public/optimized-images');

// Ensure output directory exists
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Get all image files
const imageFiles = fs.readdirSync(inputDir)
  .filter(file => /\.(png|jpg|jpeg)$/i.test(file) && !file.includes('backup'));

// Function to optimize a single image
async function optimizeImage(filename) {
  const inputPath = path.join(inputDir, filename);
  const outputFilename = filename.replace(/\.(png|jpg|jpeg)$/i, '.webp');
  const outputPath = path.join(outputDir, outputFilename);
  
  try {
    await sharp(inputPath)
      .resize(1200, 630, { // Standard blog post image size
        fit: 'cover',
        withoutEnlargement: true
      })
      .webp({ 
        quality: 80,
        effort: 6
      })
      .toFile(outputPath);
    
    const originalSize = fs.statSync(inputPath).size / 1024;
    const optimizedSize = fs.statSync(outputPath).size / 1024;
    const savings = ((originalSize - optimizedSize) / originalSize * 100).toFixed(2);
    
    console.log(`✅ Optimized ${filename}: ${originalSize.toFixed(2)}KB → ${optimizedSize.toFixed(2)}KB (${savings}% saved)`);
    
    return {
      original: filename,
      optimized: outputFilename,
      path: `/optimized-images/${outputFilename}`
    };
  } catch (error) {
    console.error(`❌ Error processing ${filename}:`, error.message);
    return null;
  }
}

// Process all images
async function processAllImages() {
  console.log('Starting image optimization...\n');
  
  const results = [];
  for (const file of imageFiles) {
    const result = await optimizeImage(file);
    if (result) {
      results.push(result);
    }
  }
  
  // Generate a mapping file
  const mapping = {};
  results.forEach(({ original, path }) => {
    mapping[original] = path;
  });
  
  fs.writeFileSync(
    path.join(__dirname, '../src/lib/image-mapping.json'),
    JSON.stringify(mapping, null, 2)
  );
  
  console.log('\n✅ Image optimization complete!');
  console.log(`📝 Mapping file saved to: src/lib/image-mapping.json`);
  
  return results;
}

// Run the optimization
processAllImages().catch(console.error);
