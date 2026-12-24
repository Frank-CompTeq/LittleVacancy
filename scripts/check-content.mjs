#!/usr/bin/env node
/**
 * Deterministic MDX and JSON-LD checks for LittleVacancy.
 * Run before the production build for frontmatter, and again with --built
 * after `next build` to confirm article pages emit the expected schema.
 */
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const root = process.cwd();
const articlesDir = path.join(root, 'content/articles');
const categoriesDir = path.join(root, 'content/categories');
const destinationsDir = path.join(root, 'content/destinations');
const authorsDir = path.join(root, 'content/authors');
const jsonLdPath = path.join(root, 'src/components/seo/JsonLd.tsx');
const articlePagePath = path.join(root, 'src/app/[slug]/page.tsx');

const REQUIRED_ARTICLE_FIELDS = [
  'title',
  'excerpt',
  'featuredImage',
  'featuredImageAlt',
  'categorySlug',
  'destinationSlug',
  'authorSlug',
  'audience',
  'duration',
  'publishedAt',
];

const REQUIRED_JSON_LD_MARKERS = [
  { file: jsonLdPath, needle: "'@type': 'BlogPosting'", label: 'BlogPosting schema builder' },
  { file: jsonLdPath, needle: "'@type': 'FAQPage'", label: 'FAQPage schema builder' },
  { file: jsonLdPath, needle: "'@type': 'BreadcrumbList'", label: 'BreadcrumbList schema builder' },
  { file: jsonLdPath, needle: "'@type': 'Organization'", label: 'Organization schema builder' },
  { file: jsonLdPath, needle: "'@type': 'WebSite'", label: 'WebSite schema builder' },
  { file: jsonLdPath, needle: "'@type': 'TouristTrip'", label: 'TouristTrip schema builder' },
  { file: jsonLdPath, needle: "'@type': 'TouristDestination'", label: 'TouristDestination schema builder' },
  { file: articlePagePath, needle: 'ArticleJsonLd', label: 'article page BlogPosting JSON-LD' },
  { file: articlePagePath, needle: 'FAQJsonLd', label: 'article page FAQ JSON-LD' },
  { file: articlePagePath, needle: 'BreadcrumbJsonLd', label: 'article page breadcrumb JSON-LD' },
];

const errors = [];

function fail(message) {
  errors.push(message);
}

function listFiles(dir, extension) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((file) => file.endsWith(extension));
}

function readJsonSlugs(dir) {
  return new Set(listFiles(dir, '.json').map((file) => file.replace(/\.json$/, '')));
}

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim() !== '';
}

function checkArticles() {
  const files = [...listFiles(articlesDir, '.mdx'), ...listFiles(articlesDir, '.md')];
  if (files.length === 0) {
    fail('content/articles/ has no MDX guides.');
    return [];
  }

  const categories = readJsonSlugs(categoriesDir);
  const destinations = readJsonSlugs(destinationsDir);
  const authors = readJsonSlugs(authorsDir);
  const slugs = [];

  for (const file of files) {
    const slug = file.replace(/\.mdx?$/, '');
    const fullPath = path.join(articlesDir, file);
    const raw = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(raw);
    slugs.push(slug);

    for (const field of REQUIRED_ARTICLE_FIELDS) {
      if (!isNonEmptyString(data[field])) {
        fail(`content/articles/${file}: missing required frontmatter "${field}".`);
      }
    }

    if (isNonEmptyString(data.audience) && !['family', 'couples', 'both'].includes(data.audience.trim())) {
      fail(`content/articles/${file}: audience must be family, couples, or both.`);
    }

    if (isNonEmptyString(data.publishedAt) && Number.isNaN(Date.parse(data.publishedAt))) {
      fail(`content/articles/${file}: publishedAt "${data.publishedAt}" is not a valid date.`);
    }

    if (data.updatedAt !== undefined && data.updatedAt !== null && data.updatedAt !== '') {
      if (!isNonEmptyString(data.updatedAt) || Number.isNaN(Date.parse(data.updatedAt))) {
        fail(`content/articles/${file}: updatedAt must be a YYYY-MM-DD date when it is set.`);
      }
    }

    if (isNonEmptyString(data.categorySlug) && !categories.has(data.categorySlug.trim())) {
      fail(`content/articles/${file}: categorySlug "${data.categorySlug}" has no matching JSON file.`);
    }
    if (isNonEmptyString(data.destinationSlug) && !destinations.has(data.destinationSlug.trim())) {
      fail(`content/articles/${file}: destinationSlug "${data.destinationSlug}" has no matching JSON file.`);
    }
    if (isNonEmptyString(data.authorSlug) && !authors.has(data.authorSlug.trim())) {
      fail(`content/articles/${file}: authorSlug "${data.authorSlug}" has no matching JSON file.`);
    }

    if (data.tags !== undefined) {
      if (!Array.isArray(data.tags) || data.tags.some((tag) => !isNonEmptyString(tag))) {
        fail(`content/articles/${file}: tags must be a list of non-empty strings.`);
      }
    }

    if (data.faqs !== undefined) {
      if (!Array.isArray(data.faqs)) {
        fail(`content/articles/${file}: faqs must be a list of { question, answer } items.`);
      } else {
        data.faqs.forEach((faq, index) => {
          if (!faq || !isNonEmptyString(faq.question) || !isNonEmptyString(faq.answer)) {
            fail(`content/articles/${file}: faqs[${index}] needs both a question and an answer.`);
          }
        });
      }
    }

    if (!content || content.trim() === '') {
      fail(`content/articles/${file}: article body is empty.`);
    }
  }

  return slugs;
}

function checkJsonLdSources() {
  for (const marker of REQUIRED_JSON_LD_MARKERS) {
    if (!fs.existsSync(marker.file)) {
      fail(`Missing ${path.relative(root, marker.file)} (${marker.label}).`);
      continue;
    }
    const source = fs.readFileSync(marker.file, 'utf8');
    if (!source.includes(marker.needle)) {
      fail(`${path.relative(root, marker.file)} is missing ${marker.label}.`);
    }
  }
}

function findBuiltHtml(slug) {
  const candidates = [
    path.join(root, '.next/server/app', `${slug}.html`),
    path.join(root, '.next/server/app', slug, 'index.html'),
  ];
  return candidates.find((candidate) => fs.existsSync(candidate));
}

function extractJsonLd(html) {
  const blocks = [];
  const pattern = /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = pattern.exec(html))) {
    try {
      blocks.push(JSON.parse(match[1]));
    } catch {
      fail('Built HTML contains JSON-LD that is not valid JSON.');
    }
  }
  return blocks;
}

function checkBuiltJsonLd(slugs) {
  const appDir = path.join(root, '.next/server/app');
  if (!fs.existsSync(appDir)) {
    fail('No production build found. Run npm run build before --built.');
    return;
  }

  for (const slug of slugs) {
    const htmlPath = findBuiltHtml(slug);
    if (!htmlPath) {
      fail(`Built article HTML for "${slug}" was not found.`);
      continue;
    }
    const html = fs.readFileSync(htmlPath, 'utf8');
    const blocks = extractJsonLd(html);
    const blogPosting = blocks.find((block) => block && block['@type'] === 'BlogPosting');
    if (!blogPosting) {
      fail(`${slug}: built page is missing BlogPosting JSON-LD.`);
      continue;
    }
    for (const field of ['headline', 'description', 'datePublished', 'url']) {
      if (!blogPosting[field]) {
        fail(`${slug}: BlogPosting JSON-LD is missing "${field}".`);
      }
    }
    const breadcrumb = blocks.find((block) => block && block['@type'] === 'BreadcrumbList');
    if (!breadcrumb) {
      fail(`${slug}: built page is missing BreadcrumbList JSON-LD.`);
    }
  }
}

const built = process.argv.includes('--built');
const slugs = checkArticles();
checkJsonLdSources();
if (built) {
  checkBuiltJsonLd(slugs);
}

if (errors.length > 0) {
  console.error(`Content check failed with ${errors.length} error(s):`);
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log(
  built
    ? `Content check passed for ${slugs.length} guides, including built JSON-LD.`
    : `Content check passed for ${slugs.length} guides.`
);
