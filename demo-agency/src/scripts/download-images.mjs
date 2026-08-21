import fs from "fs";
import path from "path";
import { pipeline } from "stream/promises";
import { createWriteStream } from "fs";
import { Readable } from "stream";
import { imageConfig, defaultImageConfig } from "./imageConfig.js";

const projectId = process.env.VITE_SANITY_PROJECT_ID;
const dataset = process.env.VITE_SANITY_DATASET;
const IMAGES_DIR = path.join(process.cwd(), "public", "images");

function getHotspotHash(hotspot) {
  if (!hotspot) return '';
  const x = Math.round(hotspot.x * 100);
  const y = Math.round(hotspot.y * 100);
  const w = Math.round(hotspot.width * 100);
  const h = Math.round(hotspot.height * 100);
  return `-h${x}${y}${w}${h}`;
}

function convertRefToSanityCdnPath(ref) {
  const cleanRef = ref.replace(/^image-/, "");
  const lastDashIndex = cleanRef.lastIndexOf("-");
  if (lastDashIndex === -1) return cleanRef;
  const idAndDimensions = cleanRef.substring(0, lastDashIndex);
  const extension = cleanRef.substring(lastDashIndex + 1);
  return `${idAndDimensions}.${extension}`;
}

function deleteOldImages(ref, imagesDir) {
  const files = fs.readdirSync(imagesDir);
  const oldFiles = files.filter(f => f.startsWith(ref) && f.endsWith('.webp'));
  for (const file of oldFiles) {
    fs.unlinkSync(path.join(imagesDir, file));
    console.log(`  🗑️ Deleted old: ${file}`);
  }
}

/**
 * Download a single image using streams (memory-efficient)
 */
async function downloadImage(imgData, config) {
  const ref = imgData.image;        
  const hotspot = imgData.hotspot;  
  const crop = imgData.crop; // ✅ Accept crop bounds from GROQ
  const { w, h, q } = config;

  const cdnFilename = convertRefToSanityCdnPath(ref);

  const hotspotHash = getHotspotHash(hotspot);
  const filename = `${ref}${hotspotHash}.webp`;
  const filepath = path.join(IMAGES_DIR, filename); 

  // Check if file exists early to prevent deleting older files unnecessarily
  if (fs.existsSync(filepath)) {
    return { status: "skipped", ref, filename };
  }

  deleteOldImages(ref, IMAGES_DIR);

  // ✅ Step 1: Base URL configuration
  let url = `https://cdn.sanity.io/images/${projectId}/${dataset}/${cdnFilename}?fm=webp&w=${w}&q=${q}`;

  // ✅ Step 2: Dynamically append native Sanity Crop values if present
  if (crop) {
    // Translates percentages directly into crop offset boundaries
    const left = Math.round(crop.left * 100);
    const top = Math.round(crop.top * 100);
    const right = Math.round(crop.right * 100);
    const bottom = Math.round(crop.bottom * 100);
    // url += `&rect=${left}%,${top}%,${100 - left - right}%,${100 - top - bottom}%`; // Alternative native approach
  }

  // ✅ Step 3: Handle Focal Point parameters cleanly
  if (h) {
    url += `&h=${h}&fit=crop`; // Height requires fit=crop to trigger matching slices

    if (hotspot) {
      // 🚀 THE FIX: Use focal point coordinates instead of hard pixel math
      url += `&crop=focalpoint&fp-x=${hotspot.x}&fp-y=${hotspot.y}`;
    }
  }

  try {
    const response = await fetch(url);
    if (!response.ok || !response.body) {
      throw new Error(`Failed to fetch ${ref}: ${response.status}`);
    }

    await pipeline(
      Readable.fromWeb(response.body),
      createWriteStream(filepath)
    );

    return {
      status: "downloaded",
      ref,
      filename,
      size: (await fs.promises.stat(filepath)).size,
    };
  } catch (error) {
    console.error(`❌ Failed to download ${ref}:`, error.message);
    return { status: "failed", ref, error: error.message };
  }
}

/**
 * Download all images from the image refs array
 */
export async function downloadAllImages(imageRefs) {
  if (!fs.existsSync(IMAGES_DIR)) {
    fs.mkdirSync(IMAGES_DIR, { recursive: true });
  }

  console.log(`📸 Downloading ${imageRefs.length} images...`);

  const results = [];
  const BATCH_SIZE = 5;

  for (let i = 0; i < imageRefs.length; i += BATCH_SIZE) {
    const batch = imageRefs.slice(i, i + BATCH_SIZE);
    const batchResults = await Promise.all(
      batch.map(async (img) => {
        const key = `${img.docId}.${img.field}`;
        const config = imageConfig[key] || defaultImageConfig;
        return await downloadImage(img, config); 
      })
    );
    results.push(...batchResults);

    const done = results.filter((r) => r.status === "downloaded").length;
    const skipped = results.filter((r) => r.status === "skipped").length;
    const failed = results.filter((r) => r.status === "failed").length;
    console.log(`  Progress: ${done} downloaded, ${skipped} skipped, ${failed} failed`);
  }

  const total = results.length;
  const downloaded = results.filter((r) => r.status === "downloaded").length;
  const skipped = results.filter((r) => r.status === "skipped").length;
  const failed = results.filter((r) => r.status === "failed").length;

  console.log(`\n✅ Image download complete!`);
  console.log(`  Total: ${total}`);
  console.log(`  Downloaded: ${downloaded}`);
  console.log(`  Skipped (already exist): ${skipped}`);
  console.log(`  Failed: ${failed}`);

  return results;
}
