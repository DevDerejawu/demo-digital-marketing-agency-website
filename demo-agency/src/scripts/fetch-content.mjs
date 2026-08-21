import { createClient } from "@sanity/client";
import { writeFileSync, mkdirSync } from "fs";
import "dotenv/config";
import { downloadAllImages } from "./download-images.mjs";

// Sanity client with useCdn: false for guaranteed fresh data during build
const client = createClient({
  projectId: process.env.VITE_SANITY_PROJECT_ID,
  dataset: process.env.VITE_SANITY_DATASET,
  apiVersion: "2024-01-01",
  useCdn: false,
});

// Combined GROQ query fetching all content in one request
const ALL_CONTENT_QUERY = `{
  "siteSettings": *[_id == "siteSettings"][0],
  "hero": *[_id == "hero"][0],
  "contact": *[_id == "contact"][0],
  "leadForm": *[_id == "leadForm"][0],
  "formDestination": *[_id == "formDestination"][0],
  "about": *[_id == "about"][0],
  "servicesSection": *[_id == "servicesSection"][0],
  "featuresSection": *[_id == "featuresSection"][0],
  "pricingSection": *[_id == "pricingSection"][0],
  "portfolioSection": *[_id == "portfolioSection"][0],
  "testimonialsSection": *[_id == "testimonialsSection"][0],
  "teamSection": *[_id == "teamSection"][0],
  "faqSection": *[_id == "faqSection"][0],
  "blogSection": *[_id == "blogSection"][0],
  "policySection": *[_id == "policySection"][0],
  "howItWorksSection": *[_id == "howItWorksSection"][0],
  "allImageRefs": (
  // ============================================
  // SITE SETTINGS
  // ============================================
  *[_id == "siteSettings"]{
    "images": [
      {
        "docId": "siteSettings",
        "field": "logo",
        "image": logo.image.asset._ref,
        "hotspot": logo.image.hotspot,
        "crop": logo.image.crop
      },
      {
        "docId": "siteSettings",
        "field": "seo",
        "image": seo.ogImage.image.asset._ref,
        "hotspot": seo.ogImage.image.hotspot,
        "crop": seo.ogImage.image.crop
      }
    ][defined(image)]
  }[0].images +

  // ============================================
  // HERO
  // ============================================
  *[_id == "hero"]{
    "images": [
      {
        "docId": "hero",
        "field": "backgroundImage",
        "image": backgroundImage.image.asset._ref,
        "hotspot": backgroundImage.image.hotspot,
        "crop": backgroundImage.image.crop
      }
    ][defined(image)]
  }[0].images +

  // ============================================
  // ABOUT
  // ============================================
  *[_id == "about"]{
    "images": [
      {
        "docId": "about",
        "field": "image",
        "image": image.image.asset._ref,
        "hotspot": image.image.hotspot,
        "crop": image.image.crop
      },
      {
        "docId": "about",
        "field": "seo",
        "image": seo.ogImage.image.asset._ref,
        "hotspot": seo.ogImage.image.hotspot,
        "crop": seo.ogImage.image.crop
      }
    ][defined(image)]
  }[0].images +

  // ============================================
  // CONTACT
  // ============================================
  *[_id == "contact"]{
    "images": [
      {
        "docId": "contact",
        "field": "seo",
        "image": seo.ogImage.image.asset._ref,
        "hotspot": seo.ogImage.image.hotspot,
        "crop": seo.ogImage.image.crop
      }
    ][defined(image)]
  }[0].images +

  // ============================================
  // SERVICES SECTION
  // ============================================
  *[_id == "servicesSection"]{
    "images": (
      cards[]{
        "docId": "servicesSection",
        "field": "cards",
        "image": image.image.asset._ref,
        "hotspot": image.image.hotspot,
        "crop": image.image.crop
      } + [
        {
          "docId": "servicesSection",
          "field": "seo",
          "image": seo.ogImage.image.asset._ref,
          "hotspot": seo.ogImage.image.hotspot,
          "crop": seo.ogImage.image.crop
        }
      ]
    )[defined(image)]
  }[0].images +

  // ============================================
  // FEATURES SECTION
  // ============================================
  *[_id == "featuresSection"]{
    "images": [
      {
        "docId": "featuresSection",
        "field": "seo",
        "image": seo.ogImage.image.asset._ref,
        "hotspot": seo.ogImage.image.hotspot,
        "crop": seo.ogImage.image.crop
      }
    ][defined(image)]
  }[0].images +

  // ============================================
  // PRICING SECTION
  // ============================================
  *[_id == "pricingSection"]{
    "images": [
      {
        "docId": "pricingSection",
        "field": "seo",
        "image": seo.ogImage.image.asset._ref,
        "hotspot": seo.ogImage.image.hotspot,
        "crop": seo.ogImage.image.crop
      }
    ][defined(image)]
  }[0].images +

  // ============================================
  // PORTFOLIO SECTION
  // ============================================
  *[_id == "portfolioSection"]{
    "images": (
      cards[]{
        "docId": "portfolioSection",
        "field": "cards",
        "image": image.image.asset._ref,
        "hotspot": image.image.hotspot,
        "crop": image.image.crop
      } + [
        {
          "docId": "portfolioSection",
          "field": "seo",
          "image": seo.ogImage.image.asset._ref,
          "hotspot": seo.ogImage.image.hotspot,
          "crop": seo.ogImage.image.crop
        }
      ]
    )[defined(image)]
  }[0].images +

  // ============================================
  // TESTIMONIALS SECTION
  // ============================================
  *[_id == "testimonialsSection"]{
    "images": (
      cards[]{
        "docId": "testimonialsSection",
        "field": "cards",
        "image": avatar.image.asset._ref,
        "hotspot": avatar.image.hotspot,
        "crop": avatar.image.crop
      } + [
        {
          "docId": "testimonialsSection",
          "field": "seo",
          "image": seo.ogImage.image.asset._ref,
          "hotspot": seo.ogImage.image.hotspot,
          "crop": seo.ogImage.image.crop
        }
      ]
    )[defined(image)]
  }[0].images +

  // ============================================
  // TEAM SECTION
  // ============================================
  *[_id == "teamSection"]{
    "images": (
      cards[]{
        "docId": "teamSection",
        "field": "cards",
        "image": photo.image.asset._ref,
        "hotspot": photo.image.hotspot,
        "crop": photo.image.crop
      } + [
        {
          "docId": "teamSection",
          "field": "seo",
          "image": seo.ogImage.image.asset._ref,
          "hotspot": seo.ogImage.image.hotspot,
          "crop": seo.ogImage.image.crop
        }
      ]
    )[defined(image)]
  }[0].images +

  // ============================================
  // FAQ SECTION
  // ============================================
  *[_id == "faqSection"]{
    "images": [
      {
        "docId": "faqSection",
        "field": "seo",
        "image": seo.ogImage.image.asset._ref,
        "hotspot": seo.ogImage.image.hotspot,
        "crop": seo.ogImage.image.crop
      }
    ][defined(image)]
  }[0].images +

  // ============================================
  // BLOG SECTION
  // ============================================
  *[_id == "blogSection"]{
    "images": (
      cards[]{
        "docId": "blogSection",
        "field": "blogCover",
        "image": coverImage.image.asset._ref,
        "hotspot": coverImage.image.hotspot,
        "crop": coverImage.image.crop
      } + 
      cards[]{
        "docId": "blogSection",
        "field": "authorPhoto",
        "image": author.photo.image.asset._ref,
        "hotspot": author.photo.image.hotspot,
        "crop": author.photo.image.crop
      } + 
      [
        {
          "docId": "blogSection",
          "field": "seo",
          "image": seo.ogImage.image.asset._ref,
          "hotspot": seo.ogImage.image.hotspot,
          "crop": seo.ogImage.image.crop
        }
      ]
    )[defined(image)]
  }[0].images +

  // ============================================
  // POLICY SECTION
  // ============================================
  *[_id == "policySection"]{
    "images": [
      {
        "docId": "policySection",
        "field": "seo",
        "image": seo.ogImage.image.asset._ref,
        "hotspot": seo.ogImage.image.hotspot,
        "crop": seo.ogImage.image.crop
      }
    ][defined(image)]
  }[0].images +

  // ============================================
  // LEAD FORM
  // ============================================
  *[_id == "leadForm"]{
    "images": [
      {
        "docId": "leadForm",
        "field": "seo",
        "image": seo.ogImage.image.asset._ref,
        "hotspot": seo.ogImage.image.hotspot,
        "crop": seo.ogImage.image.crop
      }
    ][defined(image)]
  }[0].images
)[defined(@)]
}`;

// REQUIRED documents - build FAILS if any are missing
const REQUIRED_KEYS = [
  "siteSettings",
  "hero",
  "contact",
  "leadForm",
  "formDestination",
];

// OPTIONAL documents - build continues with warnings if missing
const OPTIONAL_KEYS = [
  "about",
  "servicesSection",
  "featuresSection",
  "pricingSection",
  "portfolioSection",
  "testimonialsSection",
  "teamSection",
  "faqSection",
  "blogSection",
  "policySection",
  "howItWorksSection",
];

async function fetchContent() {
  console.log("🔄 Fetching content from Sanity...");
  console.log(`   Project ID: ${client.config().projectId}`);
  console.log(`   Dataset: ${client.config().dataset}`);

  try {
    const result = await client.fetch(ALL_CONTENT_QUERY);
    console.log("🔍 Full result keys:", Object.keys(result));
    console.log("🔍 allImageRefs:", result.allImageRefs);
    console.log("🔍 allImageRefs length:", result.allImageRefs?.length);

    const { allImageRefs, ...data } = result;
    // ============================================
    // STEP 1: Validate REQUIRED documents
    // ============================================
    // ============================================
    // STEP 1: Validate REQUIRED documents
    // ============================================
    const missingRequired = REQUIRED_KEYS.filter(
      (key) => data[key] === null || data[key] === undefined,
    );

    if (missingRequired.length > 0) {
      console.error("\n❌❌❌ BUILD FAILED: Missing REQUIRED content ❌❌❌");
      console.error(
        "The following required singleton documents are missing or unpublished:\n",
      );

      missingRequired.forEach((key) => {
        switch (key) {
          case "siteSettings":
            console.error(
              `   ✗ siteSettings - Agency name, contact info, logo, social links`,
            );
            break;
          case "hero":
            console.error(
              `   ✗ hero - Homepage hero section with headline, CTA buttons, background image`,
            );
            break;
          case "contact":
            console.error(
              `   ✗ contact - Contact page content (title, subtitle, form messages)`,
            );
            break;
          case "leadForm":
            console.error(
              `   ✗ leadForm - Form field configuration (fields, labels, submit button)`,
            );
            break;
          case "formDestination":
            console.error(
              `   ✗ formDestination - Form routing (email/telegram destinations)`,
            );
            break;
          default:
            console.error(`   ✗ ${key}`);
        }
      });

      console.error("\n📋 Required Documents Checklist:");
      console.error(
        "   ✓ siteSettings - Published?",
        data.siteSettings ? "✅" : "❌",
      );
      console.error("   ✓ hero - Published?", data.hero ? "✅" : "❌");
      console.error("   ✓ contact - Published?", data.contact ? "✅" : "❌");
      console.error("   ✓ leadForm - Published?", data.leadForm ? "✅" : "❌");
      console.error(
        "   ✓ formDestination - Published?",
        data.formDestination ? "✅" : "❌",
      );

      console.error("\n🔧 How to fix:");
      console.error("   1. Open the Sanity Studio");
      console.error("   2. Navigate to the missing document(s) listed above");
      console.error("   3. Create and publish each document");
      console.error("   4. Run this build command again");

      process.exit(1);
    }

    console.log("✅ All required documents present:");
    REQUIRED_KEYS.forEach((key) => {
      console.log(`   ✓ ${key}`);
    });

    // ============================================
    // STEP 3: Check OPTIONAL documents (warnings only)
    // ============================================
    const missingOptional = OPTIONAL_KEYS.filter(
      (key) => data[key] === null || data[key] === undefined,
    );

    if (missingOptional.length > 0) {
      console.warn("\n⚠️⚠️⚠️ WARNING: Optional content missing ⚠️⚠️⚠️");
      console.warn("The following optional documents are not published:");
      missingOptional.forEach((key) => {
        console.warn(`   ○ ${key}`);
      });
      console.warn("\nSections will be hidden from the site until published.");
      console.warn(
        "To fix: Publish these documents in the Sanity Studio when ready.\n",
      );
    } else {
      console.log("✅ All optional documents present");
    }

    // ============================================
    // STEP 4: Validate OPTIONAL nested fields (warnings only)
    // ============================================
    // Blog section validation (if present)
    if (
      data.blogSection &&
      data.blogSection.cards &&
      data.blogSection.cards.length === 0
    ) {
      console.warn(
        "⚠️ blogSection has no blog posts - blog listing will be empty",
      );
    }

    // Policy section validation (if present)
    if (
      data.policySection &&
      data.policySection.cards &&
      data.policySection.cards.length === 0
    ) {
      console.warn(
        "⚠️ policySection has no policies - policy listing will be empty",
      );
    }

    // Services section validation (if present)
    if (
      data.servicesSection &&
      data.servicesSection.cards &&
      data.servicesSection.cards.length === 0
    ) {
      console.warn(
        "⚠️ servicesSection has no services - services section will be empty",
      );
    }

    // Features section validation (if present)
    if (
      data.featuresSection &&
      data.featuresSection.cards &&
      data.featuresSection.cards.length === 0
    ) {
      console.warn(
        "⚠️ featuresSection has no features - features section will be empty",
      );
    }

    // Pricing section validation (if present)
    if (
      data.pricingSection &&
      data.pricingSection.cards &&
      data.pricingSection.cards.length === 0
    ) {
      console.warn(
        "⚠️ pricingSection has no pricing packages - pricing section will be empty",
      );
    }

    // Portfolio section validation (if present)
    if (
      data.portfolioSection &&
      data.portfolioSection.cards &&
      data.portfolioSection.cards.length === 0
    ) {
      console.warn(
        "⚠️ portfolioSection has no projects - portfolio section will be empty",
      );
    }

    // Testimonials section validation (if present)
    if (
      data.testimonialsSection &&
      data.testimonialsSection.cards &&
      data.testimonialsSection.cards.length === 0
    ) {
      console.warn(
        "⚠️ testimonialsSection has no testimonials - testimonials section will be empty",
      );
    }

    // Team section validation (if present)
    if (
      data.teamSection &&
      data.teamSection.cards &&
      data.teamSection.cards.length === 0
    ) {
      console.warn(
        "⚠️ teamSection has no team members - team section will be empty",
      );
    }

    // FAQ section validation (if present)
    if (
      data.faqSection &&
      data.faqSection.cards &&
      data.faqSection.cards.length === 0
    ) {
      console.warn("⚠️ faqSection has no FAQs - FAQ section will be empty");
    }

    // About validation (if present)
    if (data.about && !data.about.sectionTitle?.en) {
      console.warn(
        "⚠️ about.sectionTitle.en is missing - about page will have no title",
      );
    }

    // ============================================
    // STEP 5: Write the content file
    // ============================================
    const outputDir = "./src/generated";
    mkdirSync(outputDir, { recursive: true });

    const outputPath = `${outputDir}/content.json`;
    writeFileSync(outputPath, JSON.stringify(data, null, 2));

    // ============================================
    // STEP 6: Summary report
    // ============================================
    console.log("\n📊 Content Summary:");
    console.log(`   ✅ ${REQUIRED_KEYS.length} required documents fetched`);
    console.log(
      `   ✅ ${OPTIONAL_KEYS.length - missingOptional.length} optional documents fetched`,
    );
    if (missingOptional.length > 0) {
      console.log(`   ⚠️ ${missingOptional.length} optional documents missing`);
    }
    console.log(`   📝 Blog posts: ${data.blogSection?.cards?.length || 0}`);
    console.log(`   📄 Policies: ${data.policySection?.cards?.length || 0}`);
    console.log(`   📋 Form fields: ${data.leadForm?.fields?.length || 0}`);
    console.log(
      `   💳 Pricing packages: ${data.pricingSection?.cards?.length || 0}`,
    );
    console.log(
      `   📁 Portfolio projects: ${data.portfolioSection?.cards?.length || 0}`,
    );
    console.log(`   👥 Team members: ${data.teamSection?.cards?.length || 0}`);
    console.log(
      `   💬 Testimonials: ${data.testimonialsSection?.cards?.length || 0}`,
    );
    console.log(`   ❓ FAQs: ${data.faqSection?.cards?.length || 0}`);
    console.log(`   ⭐ Features: ${data.featuresSection?.cards?.length || 0}`);
    console.log(`   🛠️ Services: ${data.servicesSection?.cards?.length || 0}`);

    if (missingOptional.length > 0) {
      console.log(
        `\n⚠️ Build completed with warnings - optional content missing`,
      );
    } else {
      console.log(`\n✅ Build completed successfully with all content`);
    }

    console.log(`\n📁 Content written to: ${outputPath}`);

    if (allImageRefs && allImageRefs.length > 0) {
      await downloadAllImages(allImageRefs);
    }
  } catch (error) {
    console.error(
      "\n❌❌❌ BUILD FAILED: Failed to fetch content from Sanity ❌❌❌",
    );
    if (error instanceof Error) {
      console.error(`   Error: ${error.message}`);
      if (error.stack) {
        console.error(`   Stack: ${error.stack}`);
      }
    }

    console.error("\nPossible causes:");
    console.error("   - Invalid project ID or dataset");
    console.error("   - Network connection issues");
    console.error("   - Sanity API rate limiting");
    console.error("   - Missing CORS configuration for this domain");
    console.error(
      "\nCheck your environment variables and Sanity configuration.",
    );
    process.exit(1);
  }
}

fetchContent();
