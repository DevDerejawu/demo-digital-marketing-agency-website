/**
 * Zemen Digital — Sanity seed script
 *
 * Reads every *.json file in this directory (except this script itself),
 * combines all documents into a single atomic transaction, and writes
 * them with createOrReplace() so the script is safe to re-run.
 *
 * Setup:
 *   1. npm install @sanity/client dotenv
 *   2. Create a .env file in this directory with:
 *        SANITY_PROJECT_ID=your-project-id
 *        SANITY_DATASET=production
 *        SANITY_API_TOKEN=your-write-token   (Editor or Administrator role)
 *   3. Run: node seed.js
 *
 * Notes:
 *   - Image fields (logo, avatar, photo, backgroundImage, shareImage,
 *     project images) are intentionally NOT included in the JSON data.
 *     Sanity image fields require an uploaded asset reference, which
 *     can't be faked from plain JSON. Upload real images through Studio,
 *     or extend this script with client.assets.upload() and patch the
 *     relevant documents afterward.
 *   - useCdn is set to false because writes must go through the live API,
 *     never the CDN.
 */

require('dotenv/config')
const fs = require('fs')
const path = require('path')
const {createClient} = require('@sanity/client')

const requiredEnvVars = ['SANITY_PROJECT_ID', 'SANITY_DATASET', 'SANITY_API_TOKEN']
for (const key of requiredEnvVars) {
  if (!process.env[key]) {
    console.error(`Missing required environment variable: ${key}`)
    process.exit(1)
  }
}

const client = createClient({
  projectId: process.env.SANITY_PROJECT_ID,
  dataset: process.env.SANITY_DATASET,
  token: process.env.SANITY_API_TOKEN,
  apiVersion: '2024-01-01',
  useCdn: false,
})

function loadDocumentsFromDataDir() {
  const dataDir = __dirname
  const files = fs
    .readdirSync(dataDir)
    .filter((file) => file.endsWith('portfolio-section.json'))
    .sort() 

  if (files.length === 0) {
    throw new Error(`No .json files found in ${dataDir}`)
  }
  let allDocuments = []
  for (const file of files) {
    const filePath = path.join(dataDir, file)
    const raw = fs.readFileSync(filePath, 'utf-8')

    let parsed
    try {
      parsed = JSON.parse(raw)
    } catch (err) {
      throw new Error(`Failed to parse ${file}: ${err.message}`)
    }
    if (!Array.isArray(parsed)) {
      throw new Error(`${file} must contain a JSON array of documents`)
    }
    for (const doc of parsed) {
      if (!doc._id || !doc._type) {
        throw new Error(`Document in ${file} is missing "_id" or "_type": ${JSON.stringify(doc).slice(0, 100)}...`)
      }
    }
    console.log(`Loaded ${parsed.length} document(s) from ${file}`)
    allDocuments = allDocuments.concat(parsed)
  }
  return allDocuments
}

async function seed() {
  console.log(`Seeding project "${process.env.SANITY_PROJECT_ID}", dataset "${process.env.SANITY_DATASET}"...\n`)

  const documents = loadDocumentsFromDataDir()
  

  console.log(`\nTotal documents to write: ${documents.length}`)

  const transaction = client.transaction()

  for (const doc of documents) {
    transaction.createOrReplace(doc)
  }

  try {
    const result = await transaction.commit()
    console.log(`\nSuccess. ${result.results.length} document(s) written.`)
  } catch (err) {
    console.error('\nSeed transaction failed:')
    console.error(err.message)
    process.exit(1)
  }
}

seed()