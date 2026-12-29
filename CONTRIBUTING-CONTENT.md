# Publishing a LittleVacancy article

Adding a guide is one new file. The site picks it up on the next build: the homepage, the listings, the sitemap, the canonical URL, and the social cards. You do not edit a route, a menu, or the sitemap by hand.

## Add an article

Create `content/articles/your-slug.mdx`. The filename is the URL, so that file is published at `https://littlevacancy.com/your-slug`.

Use lowercase words separated by hyphens. The slug must not match an existing site path (`about`, `articles`, `contact`, `search`, `from`, `for`, `region`, and the other top-level pages). The build rejects a reserved slug.

### Required frontmatter

```mdx
---
title: "Your Article Title"
excerpt: "One or two sentences for cards and search results."
featuredImage: "https://images.unsplash.com/photo-..."
featuredImageAlt: "What the photo shows"
categorySlug: "weekend-getaways"
destinationSlug: "savannah-ga"
authorSlug: "littlevacancy-team"
audience: "couples"
duration: "2-3 days"
publishedAt: "2026-04-02"
---

## Getting There

The guide itself is Markdown after the frontmatter.
```

| Field | What it is |
| --- | --- |
| `title` | The headline on the page and in cards |
| `excerpt` | The short summary under the headline and in listings |
| `featuredImage` | Absolute image URL, or a path in `public/` |
| `featuredImageAlt` | A description of that image |
| `categorySlug` | Filename (without `.json`) in `content/categories/` |
| `destinationSlug` | Filename (without `.json`) in `content/destinations/` |
| `authorSlug` | Filename (without `.json`) in `content/authors/` |
| `audience` | `family`, `couples`, or `both` |
| `duration` | How long the trip is, such as `2 days` or `3-4 days` |
| `publishedAt` | `YYYY-MM-DD` |

`categorySlug`, `destinationSlug`, and `authorSlug` have to match a file that already exists. A typo fails the build with the filename and the missing slug.

### Optional frontmatter

| Field | What it is |
| --- | --- |
| `metaTitle` | Title used for the browser tab, canonical page title, and social cards. Leave it out to use `title`. Do not put a year in it. |
| `metaDescription` | Description used for search and social cards. Leave it out to use `excerpt`. |
| `tags` | List of short strings. Search matches them. |
| `updatedAt` | `YYYY-MM-DD`, when the guide was revised. |
| `faqs` | List of `{ question, answer }`. Rendered on the page, and emitted as FAQPage JSON-LD. |

```yaml
tags: ["historic", "food"]
updatedAt: "2026-04-10"
faqs:
  - question: "How many days do you need?"
    answer: "Two full days cover the historic district."
```

## What the build does with that file

No other code change is required.

- The guide is listed on the homepage and on `/articles`, newest `publishedAt` first.
- It appears on its category page (`/category/your-category`), destination page (`/destination/your-destination`), audience page (`/for/family` or `/for/couples`; `both` appears on each), and on departure-city pages whose nearby destinations include that place.
- `/sitemap.xml` includes `https://littlevacancy.com/your-slug`. Search and empty hub pages stay out of the sitemap.
- `/llms.txt` and `/feed.xml` pick up the new guide automatically.
- The page canonical is that same URL. Open Graph and Twitter cards use the meta title, meta description, and featured image.
- The page emits BlogPosting JSON-LD. If `faqs` has at least one item, it also emits FAQPage JSON-LD.

## Add a destination, category, hub city, or author

These are JSON files. The filename, without `.json`, is the slug other files refer to.

`content/destinations/savannah-ga.json`

```json
{
  "id": "savannah-ga",
  "name": "Savannah",
  "region": "Southeast",
  "country": "USA",
  "description": "Historic charm meets Southern hospitality",
  "featuredImage": "https://images.unsplash.com/...",
  "highlights": ["Historic District", "Forsyth Park"],
  "bestTimeToVisit": "March-May, October-November",
  "averageTripCost": "$400-600 per person"
}
```

Optional destination fields: `headline` (page H1), `metaTitle`, `metaDescription`, `overview` (paragraphs), and `relatedLinks` (`{ "href", "label" }` items). Leave them out to keep the default destination title and short description.

A new region name on a destination creates `/region/that-slug` and a Destinations menu item. Regions that have no destination are not linked.

`content/categories/weekend-getaways.json`

```json
{
  "id": "weekend-getaways",
  "name": "Weekend Getaways",
  "description": "Perfect 2-day escapes",
  "icon": "🌴"
}
```

`content/hub-cities/houston.json`

```json
{
  "id": "houston",
  "name": "Houston",
  "state": "Texas",
  "country": "USA",
  "description": "Gateway to Gulf Coast and Hill Country trips",
  "featuredImage": "https://images.unsplash.com/...",
  "nearbyDestinations": ["san-antonio-tx", "fredericksburg-tx"]
}
```

`nearbyDestinations` entries must be destination slugs. The header only lists hub cities that have a file.

`content/authors/littlevacancy-team.json` is the byline used by current guides. To add another author, add a JSON file and point `authorSlug` at its filename. The bio is shown on the guide. Leave `avatar` unset unless the photo is actually of that author.

## Check before you open a pull request

`npm run check:content` verifies required frontmatter and the JSON-LD builders. `npm run build` reads every article and exits with an error that names the file when frontmatter is missing, a slug does not match, a date is invalid, or `faqs` is shaped wrong. GitHub Actions also checks outbound links in the MDX files. Root-relative links such as `/destination/savannah-ga` are resolved against the production build, so a missing internal page still fails CI.

Open a pull request for every content or code change. Do not push directly to `main`. Frank reviews the pull request and merges it after explicit approval.
