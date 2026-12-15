# How to add a blog post

One post = one file: `posts/YYYY-MM-DD-slug.json` (date = publish date, slug from `plan.json`).
`npm run build` validates every post and fails with a clear message if something is wrong.

## File format

```json
{
  "slug": "google-ads-cost-dubai",
  "date": "2026-12-18",
  "tag": "Google Ads",
  "title": "Google Ads Cost in Dubai (2027 Guide)",
  "h1": "How Much Do Google Ads Cost in Dubai?",
  "desc": "70–160 characters: what the reader gets, with the main keyword near the start.",
  "excerpt": "1–2 sentences shown on the blog list.",
  "keywords": ["google ads cost dubai", "ppc cost uae", "google ads budget dubai"],
  "body": [
    ["p", "Intro paragraph. Supports **bold** and [internal links](/services/ppc-freelancer-dubai/google-ads-dubai/)."],
    ["h2", "Section heading"],
    ["h3", "Sub-heading"],
    ["ul", ["Bullet one", "Bullet two"]],
    ["ol", ["Step one", "Step two"]],
    ["quote", "A key takeaway."]
  ],
  "faqs": [["Question?", "Answer in 1–3 sentences."]]
}
```

Rules enforced by the build: title ≤ 60 characters, desc 70–160 characters, slug lowercase-with-dashes, date YYYY-MM-DD, unique slug.

## Quality bar (every post)

- 1,000–1,600 words, written for UAE/Dubai business owners; practical steps, local examples, real numbers only when verified.
- Main keyword in title, h1, desc, first paragraph and one h2; 3–6 related keywords used naturally (no stuffing).
- Check facts that change (prices, platform features, UAE rules, dates) with a web search the same day; no invented statistics or quotes.
- At least 3 internal links: the plan's `link`, one other service page, and one earlier blog post if relevant. Optional 1–2 links to authoritative sources (https).
- 3–5 FAQs (these become FAQ rich results).
- End with a short call to action mentioning WhatsApp / a free plan from Shuhaib.
- Written in Shuhaib's voice: first person ("I"), friendly, direct, no hype.
