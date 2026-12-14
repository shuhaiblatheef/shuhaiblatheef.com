# Blog posts – format and quality rules

Each blog post is one JSON file in this folder, named `<date>-<slug>.json`
(for example `2026-12-14-ai-marketing-dubai-2027.json`). `npm run build` reads every
such file and makes the page `blog/<slug>/`, adds it to the blog list, the footer
(latest 5), the sitemap and the chatbot knowledge base. The newest post shows first.

`plan.json` is the 30-day keyword plan. Each day, write the first plan entry whose
slug has no post file yet. Keep the plan's slug and keyword.

> Important: uploading a `site.zip` replaces the whole project source. If you ever
> upload a new site.zip, make sure it includes this `posts/` folder, or the posts will be removed.

## JSON format

```json
{
  "slug": "ai-marketing-dubai-2027",
  "title": "SEO title, max ~60 characters, with the main keyword",
  "h1": "Page heading with the main keyword",
  "desc": "Meta description, 140–160 characters, with the main keyword",
  "date": "2026-12-14",
  "robot": "robot-wave",
  "tag": "AI marketing",
  "excerpt": "One or two sentences shown on the blog list and under the heading.",
  "keyword": "AI marketing Dubai",
  "related": ["AI marketing tools", "generative AI for business"],
  "body": [
    ["p", "Paragraph text. Links: [text](/services/seo-freelancer-dubai/) or [text](https://example.com). Bold: **text**."],
    ["h2", "Section heading"],
    ["h3", "Sub heading"],
    ["ul", ["item", "item"]],
    ["ol", ["step", "step"]]
  ],
  "faqs": [["Question?", "Answer."]],
  "sources": [["Page title – Publisher", "https://..."]]
}
```

- `date` and `slug` must match the file name.
- `robot` is one of: `robot-wave`, `robot-cool`, `robot-heart`, `robot-swirl`.
- Links starting with `/` are internal (site pages). External links must be `https://`.
- Do not write a WhatsApp button; the page adds "Chat on WhatsApp" after the text.
- `faqs` are shown as an FAQ section with FAQ schema. `sources` are listed at the end.

## Quality rules

- 1,000–1,600 words in `body` (FAQs not counted).
- Main keyword in `title`, `h1`, `desc`, the first paragraph and at least one `h2`.
- 3–6 related keywords, used naturally. No keyword stuffing.
- At least 3 internal links: the plan's `link`, another service page, and an earlier blog post.
- 3–5 FAQs with short, direct answers.
- First person, as Shuhaib ("I", "my clients"). Simple, clear English. Short paragraphs.
- Dubai/UAE angle: local platforms, rules, seasons, prices in AED where verified.
- Research what is new this week. Verify every fact, price, feature, rule and date,
  and only cite real pages that were opened. Never invent statistics, quotes or client results.
- Do not repeat the angle of an earlier post.
- End with a short call to action to message on WhatsApp.
- `npm run build` must succeed before publishing.
