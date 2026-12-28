/**
 * SEODilated blog: purely informational content inside the SEO and
 * link building niche. One post publishes per day (posts carry a
 * publishDate and only appear once that date arrives, Europe/London time).
 * Every post must include: an answer-first intro (AEO), key takeaways,
 * structured sections, FAQs (schema), and a Sources list of external
 * references, plus one related service for the internal link.
 *
 * INTERNAL LINKING RULE (owner's order, 2026-12-05): every new post MUST
 * include 2-4 in-body internal links written as [label](/path) inside its
 * intro, section paragraphs or FAQ answers (the renderer turns them into
 * real links). Use descriptive, varied anchor text and topically relevant
 * targets (related posts, the matching service or landing page, /websites).
 * Never ship a post with zero in-body internal links.
 */

export const BLOG_CATEGORIES = [
  "SEO",
  "Link Building",
  "Guest Posting",
  "AI Search",
  "Ecommerce SEO",
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  // Optional in-body image (Day 8 onwards): rendered after the section's
  // paragraphs/bullets. Only set for posts whose backlog item asks for one.
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
}

export interface BlogSource {
  label: string;
  url: string;
}

export interface BlogPost {
  slug: string;
  image: string;
  imageAlt: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  excerpt: string;
  category: BlogCategory;
  keyword: string;
  publishDate: string; // YYYY-MM-DD, Europe/London time
  updatedDate?: string; // YYYY-MM-DD
  readingMinutes: number;
  intro: string[];
  keyTakeaways: string[];
  sections: BlogSection[];
  faqs: { q: string; a: string }[];
  sources: BlogSource[];
  relatedService: { label: string; href: string };
}

/** Today's date in Pakistan time as YYYY-MM-DD. */
export function todayLondon(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export const blogPosts: BlogPost[] = [
  {
    "slug": "how-to-appear-in-chatgpt-answers",
    "image": "/blog/chatgpt-answer-citations-mock.webp",
    "imageAlt": "Mock-up of a ChatGPT answer citing SEODilated as a source, showing how numbered citations appear in an AI answer",
    "title": "How to Appear in ChatGPT Answers: A Practical Guide for Businesses",
    "seoTitle": "How to Appear in ChatGPT Answers: Practical Guide",
    "metaDescription": "Learn how to appear in ChatGPT answers with crawlable pages, clear facts, consistent business details, trusted mentions and simple monthly checks over time.",
    "excerpt": "ChatGPT cites businesses it can find, understand and trust. This guide covers the practical work that improves your chances, without tricks or guarantees.",
    "category": "AI Search",
    "keyword": "how to appear in chatgpt",
    "publishDate": "2026-11-15",
    "updatedDate": "2026-12-07",
    "readingMinutes": 7,
    "intro": [
      "To appear in ChatGPT answers, your business needs to be easy to find, easy to understand and worth citing. In practice, that means your key pages must be [crawlable and indexed](https://developers.google.com/search/docs/crawling-indexing/links-crawlable), your facts must be stated plainly, and other trusted websites should mention your brand in the right context. There is no submission form and no paid switch that places you inside an answer.",
      "I treat this as an extension of [ordinary SEO](/services/seo) rather than a separate dark art. When a client asks why a competitor is named and they are not, the cause is usually mundane: the competitor has a clearer page, a more consistent business profile, or better coverage on third-party sites. Work through those basics first, because they are the parts you can control. The same work sits behind our [AEO](/services/aeo) and [GEO](/services/geo) services."
    ],
    "keyTakeaways": [
      "ChatGPT can only cite pages and sources its search system can reach, read and index.",
      "Clear, factual pages with direct answers are easier for AI systems to quote accurately.",
      "Consistent business names, services and contact details help systems connect mentions to one entity.",
      "Mentions and links on relevant third-party sites give AI systems more reasons to trust your brand.",
      "Nobody can guarantee inclusion, so test real questions regularly and improve the gaps you find."
    ],
    "sections": [
      {
        "bullets": [
          "Keep key facts in page text, not only in images, PDFs or pop-ups.",
          "Check that important pages are linked from your navigation or other relevant pages.",
          "Fix broken pages, redirect chains and duplicate versions of the same service page.",
          "Make sure page titles and headings describe the service in plain language."
        ],
        "heading": "Start with pages ChatGPT can actually read",
        "paragraphs": [
          "Before thinking about prompts or citations, check whether your important pages are visible to search systems at all. A page [blocked by robots.txt](https://platform.openai.com/docs/bots), hidden behind a login, or published only inside an image or a script-heavy widget gives an AI system very little to work with. Your core service pages, location pages and contact page should load as normal web pages with the main information present in readable text.",
          "Use Google Search Console and a simple site search to confirm the pages are [indexed](https://developers.google.com/search/docs/appearance/ai-features). Then read each page as a stranger would. Does it say what the business does, who it helps, where it operates and how to make contact, without forcing the reader to hunt through vague claims? If a human cannot summarise the page in one sentence, an AI system will struggle to cite it accurately."
        ]
      },
      {
        "heading": "Write pages that state facts plainly",
        "paragraphs": [
          "AI answers are built from short, extractable statements. Pages that bury the answer under broad marketing language are harder to quote than pages that say, early and clearly, what is offered and who it is for. Put the direct answer near the top, then support it with detail: process, deliverables, constraints, prices where you publish them, and the questions customers ask before buying.",
          "This does not mean writing in a robotic style or repeating one keyword. It means using headings that match real questions, short paragraphs that each make one point, and specific wording instead of filler. For example, “We install heat pumps across Leeds, with surveys booked within five working days” is citable. “We deliver excellence in home comfort solutions” is not, because it contains almost no usable fact."
        ]
      },
      {
        "bullets": [
          "Use one format for your business name everywhere.",
          "Keep service descriptions aligned across your site and profiles.",
          "Add sameAs links only to profiles you control or that are genuinely yours.",
          "Remove or correct duplicate listings that show old addresses or phone numbers."
        ],
        "heading": "Make your business one consistent entity",
        "paragraphs": [
          "AI systems connect information from many places, so small inconsistencies create doubt. Your business name, trading name, phone number, address, service list and description should match across your website, Google Business Profile, LinkedIn company page, directories and trade listings. If you changed name, moved office or dropped a service, old listings need updating rather than leaving the web to guess.",
          "Structured data helps present the same facts in a machine-readable format. Organisation or LocalBusiness schema, where it genuinely applies, can include your name, logo, contact details and sameAs links to official profiles. Treat schema as a tidy label, not a ranking trick. It supports the visible content on the page; it should never claim things the page itself does not say."
        ]
      },
      {
        "heading": "Earn mentions beyond your own website",
        "paragraphs": [
          "Many ChatGPT answers lean on third-party sources, because a business describing itself is only one side of the story. Mentions in relevant trade publications, local news, partner pages, professional directories, review profiles and well-matched [guest articles](/guest-posts) help establish that your business exists in a wider context. The mention does not always need to be a link to matter, although a natural link makes the source easier to follow and verify. [Ahrefs' study of 4,000 ChatGPT answers](https://ahrefs.com/blog/where-does-chatgpt-get-its-information/) found the split depends on the question: for brand questions, 59% of cited links went to company websites, while for best and comparison questions the largest group went to review and advice sites.",
          "Quality and relevance matter more than volume. Ten mentions on unrelated sites with thin articles will not build the same confidence as two solid pieces on websites your customers already read. Avoid buying bulk placements or using networks built only to sell links. Apart from the risk under [Google's spam policies](https://developers.google.com/search/docs/essentials/spam-policies), weak sources are unlikely to be the ones an AI system chooses to cite."
        ]
      },
      {
        "heading": "Test real questions and keep a record",
        "paragraphs": [
          "Choose a short list of questions your buyers would actually ask, such as “best accountant for contractors in Bristol” or “who supplies office plants in Manchester”. Ask them in ChatGPT on a regular schedule, note which businesses are named, and record the sources cited. Patterns appear quickly: perhaps rivals are cited from a directory you have neglected, or from a guide your site does not yet cover properly.",
          "Then improve one gap at a time. Update the thin page, correct the directory entry, [pitch the relevant publication](/blog/digital-pr-campaigns), or add a genuinely useful guide that answers the question better. Recheck after the changes have had time to be crawled. [Answers vary by wording, location and timing](https://ahrefs.com/blog/where-does-chatgpt-get-its-information/), so judge progress over several checks rather than one screenshot. Anyone promising a guaranteed place in ChatGPT answers is selling certainty that the system itself does not offer."
        ]
      }
    ],
    "faqs": [
      {
        "a": "There is no general submission form that guarantees a business will be included in ChatGPT answers. The practical route is to make your site crawlable and indexed, publish clear factual pages, and build trusted mentions elsewhere, so search and AI systems can find and cite you naturally.",
        "q": "Can I submit my website directly to ChatGPT?"
      },
      {
        "a": "No. Structured data can make your business details easier to interpret, especially names, contact information and official profiles, but it does not force a citation. It works best as support for accurate visible content, not as a substitute for it.",
        "q": "Does structured data guarantee that ChatGPT will cite my site?"
      },
      {
        "a": "It varies. A page first needs to be crawled and indexed, and third-party mentions take time to publish and be discovered. In client work I judge this over weeks of repeated checks, not days, and I look for more frequent and more accurate mentions rather than a single appearance.",
        "q": "How long does it take to appear in ChatGPT answers?"
      },
      {
        "a": "They overlap but they are not identical. Good indexing, clear content and trusted references help in both places. The difference is that an AI answer may cite directories, articles and review sources alongside business websites, so your wider web presence matters as much as any single page. We compare the two approaches directly in our [guide to answer engine optimisation versus SEO](/blog/what-is-aeo-vs-seo), which covers where the work overlaps and where it parts ways.",
        "q": "Is this the same as ranking on Google?"
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: AI features and your website",
        "url": "https://developers.google.com/search/docs/appearance/ai-features"
      },
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Google Search Central: How to make your links crawlable",
        "url": "https://developers.google.com/search/docs/crawling-indexing/links-crawlable"
      },
      {
        "label": "OpenAI: Overview of OpenAI crawlers (OAI-SearchBot)",
        "url": "https://platform.openai.com/docs/bots"
      },
      {
        "label": "Ahrefs: Where Does ChatGPT Get Its Information? 4 Sources, Explained",
        "url": "https://ahrefs.com/blog/where-does-chatgpt-get-its-information/"
      },
      {
        "label": "Google Search Central: Spam policies",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      }
    ],
    "relatedService": {
      "href": "/services/aeo",
      "label": "See our AEO service"
    }
  },
  {
    "slug": "what-is-a-toxic-backlink",
    "image": "/blog/toxic-backlink-profile-analysis.webp",
    "imageAlt": "Backlink profile analysis dashboard highlighting suspicious referring domains next to healthy ones",
    "title": "What Is a Toxic Backlink? How to Spot One and When to Worry",
    "seoTitle": "What Is a Toxic Backlink? Signs, Risks and Fixes",
    "metaDescription": "A toxic backlink is a low quality or manipulative link that could harm trust. Learn the real warning signs, what Google ignores, and when disavow is justified.",
    "excerpt": "Most links labelled toxic by tools are harmless noise. This guide explains which backlinks genuinely deserve action and which ones you can safely leave alone.",
    "category": "Link Building",
    "keyword": "what is a toxic backlink",
    "publishDate": "2026-11-16",
    "updatedDate": "2026-12-10",
    "readingMinutes": 7,
    "intro": [
      "A toxic backlink is a link from another website that looks manipulative, spammy or so irrelevant that it could damage trust in your site. The word toxic is not a Google category, though. It is a [label used by SEO tools](https://ahrefs.com/blog/toxic-backlinks/) to flag links they think deserve a closer look.",
      "In client work, I see the same pattern again and again. A site owner runs a report, sees a frightening score, and wants to disavow hundreds of links by Friday. Sometimes action is needed. More often, the links are the normal mess that collects around any website that has been online for a few years: scrapers, weak directories, old blog comments and pages nobody would ever visit. The skill is telling the difference."
    ],
    "keyTakeaways": [
      "Toxic is a tool label, not an official Google penalty category.",
      "Google ignores a large amount of obvious spam without you doing anything.",
      "A link becomes a real concern when it forms part of a deliberate scheme to manipulate rankings.",
      "The disavow tool is a last resort, mainly for manual actions or clear link schemes.",
      "Judge links by pattern, placement, relevance and intent, not by one score."
    ],
    "sections": [
      {
        "heading": "What people actually mean by a toxic backlink",
        "paragraphs": [
          "When a tool calls a backlink toxic, it usually means the linking page has signals the tool does not like. The domain may have little organic traffic, publish on every topic under the sun, link out to hundreds of unrelated sites, or sit in a neighbourhood full of casinos, loans, adult pages and hacked content. None of that proves Google is counting the link against you. It only says the link is unlikely to help.",
          "That distinction matters. A useless link and a dangerous link are not the same thing. A useless link is ignored or simply carries no weight. A dangerous link is one that forms part of a pattern Google could read as an attempt to cheat: paid placements disguised as editorial links, exact match [anchor text](/blog/what-is-anchor-text) repeated at scale, sitewide links from irrelevant sites, or links built through networks that exist only to sell ranking signals."
        ]
      },
      {
        "bullets": [
          "The linking site has no real audience, no clear topic and no visible editorial standard.",
          "Your link uses money keywords as anchor text again and again.",
          "The link is sitewide, in a footer or sidebar, rather than inside relevant content.",
          "The page links out to many unrelated businesses in gambling, finance, health or adult niches.",
          "A burst of similar links appeared at the same time, often after buying a cheap package."
        ],
        "heading": "Signs a backlink deserves a closer look",
        "paragraphs": [
          "Start with the page, not the metric. Would a real reader ever land on it? Does the article read like it was written for a person, or was it assembled around your anchor text? Is your link placed naturally inside useful content, or dropped into a footer, sidebar or author box that appears across the whole site? Those human checks reveal more than a single toxicity score.",
          "Then look for patterns across the whole profile. One odd link is rarely a problem. Fifty odd links with the same commercial anchor text, created in the same month, from sites with no clear audience, tells a different story. Patterns are what turn weak links into a risk."
        ],
        "image": "/blog/toxic-backlink-pattern-check.webp",
        "imageAlt": "Comparison of one odd backlink on its own against fifty links with the same commercial anchor text created in the same month",
        "imageCaption": "Illustration: one odd link is rarely a problem, but fifty links with the same anchor text, created in the same month, is a pattern worth investigating. Rendered from the examples in this guide, not a screenshot."
      },
      {
        "heading": "Why most spam links do not hurt your site",
        "paragraphs": [
          "Google has dealt with web spam for decades, and its systems are built to discount links that look automated or worthless. If every stray spam link could sink a website, competitors could damage each other at will and the whole system would collapse. In practice, the strange links that appear in every backlink report, from scraper sites in countries you have never traded with, are normally ignored before they reach your rankings.",
          "This is why experienced SEOs do not panic at a messy report. We look for evidence of harm or evidence of manipulation: a manual action in Search Console, a sudden ranking drop that matches a link building campaign, or a profile that has clearly been built rather than earned. Without that evidence, deleting or disavowing at random can remove links that were doing no harm and occasionally some that were quietly helping."
        ]
      },
      {
        "heading": "When you genuinely should worry",
        "paragraphs": [
          "Worry when the links are yours, or bought for you, and they were clearly created to manipulate rankings. [Google's spam policies](https://developers.google.com/search/docs/essentials/spam-policies) cover link schemes, paid links that pass ranking credit without proper qualification, large scale guest posting built for links rather than readers, and similar behaviour. If a previous agency bought hundreds of placements and the anchor text reads like a keyword list, that is a real exposure, not background noise.",
          "Also take it seriously if Google sends a [manual action about unnatural links](https://support.google.com/webmasters/answer/2604824). That message changes everything, because a human reviewer has already decided the profile breaks the rules. At that point you need a proper clean up: document the links, try to remove the worst ones at source, and only then consider a disavow file for what cannot be removed."
        ]
      },
      {
        "heading": "What to do, step by step",
        "paragraphs": [
          "Export your links from Search Console and from one backlink tool, then [work through them in groups](/blog/link-audit-seo) rather than one by one. Group by domain, look at the anchor text, the type of page and how the link was likely obtained. Keep links from real sites with real readers, even if a tool scores them poorly. Flag links that are sitewide, paid looking, hacked, or part of an obvious network.",
          "For the worst group, contact site owners and ask for removal where that is realistic. Keep a simple record of what you asked and when. If there is a manual action, or a clear scheme that cannot be undone by outreach, prepare a careful disavow file at domain level for the clear offenders and submit it through [Google's disavow tool](https://support.google.com/webmasters/answer/9044175). Then stop. Endless disavowing becomes its own superstition, and it does not replace building links your competitors would be pleased to have. If you are also working out how many links a page actually needs before you build more, read our guide [How Many Backlinks Do I Need to Rank](/blog/how-many-backlinks-do-i-need-to-rank) first, so the clean up and the new building pull in the same direction. When you are ready to build again, our guide to [how to build backlinks](/blog/how-to-build-backlinks) covers the methods that earn links worth keeping."
        ]
      }
    ],
    "faqs": [
      {
        "a": "No. Toxicity scores are created by third party SEO tools using their own rules. They can be useful for sorting a long list of links, but Google does not see that score and does not rank your site by it. Treat it as a prompt to inspect, never as a verdict.",
        "q": "Does Google use a toxic link score?"
      },
      {
        "a": "No. Disavowing everything a tool dislikes is risky and usually unnecessary. Google already ignores most obvious spam. Reserve disavow for a manual action, or for a clear link scheme you cannot remove, and be precise about which domains you include. If you are unsure, get a professional review before submitting anything: our [SEO service](/services/seo) starts with an honest review of your site and your link profile.",
        "q": "Should I disavow every low quality backlink?"
      },
      {
        "a": "In most cases, no. Because Google expects spam links to appear around normal websites, isolated junk pointing at your site rarely causes damage. The exception is a large, deliberate scheme that looks like your own link building. That is uncommon, and it is judged on pattern rather than on a handful of links.",
        "q": "Can a competitor hurt my site with bad links?"
      },
      {
        "a": "For most small and mid sized sites, a review every few months is enough, plus a check after changing agencies or buying link building. Look for sudden bursts, strange anchor text and links you do not recognise. Steady attention beats occasional panic.",
        "q": "How often should I check my backlink profile?"
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: Spam policies for Google web search",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search: Disavow links to your site",
        "url": "https://support.google.com/webmasters/answer/9044175"
      },
      {
        "label": "Google Search Console Help: Manual actions report",
        "url": "https://support.google.com/webmasters/answer/2604824"
      },
      {
        "label": "Ahrefs: Toxic Backlinks: SEO Woe or a Load of Baloney?",
        "url": "https://ahrefs.com/blog/toxic-backlinks/"
      },
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      }
    ],
    "relatedService": {
      "href": "/link-building",
      "label": "See our link building service"
    }
  },
  {
    "slug": "guest-posts-vs-niche-edits",
    "image": "/blog/guest-post-vs-niche-edit-side-by-side.webp",
    "imageAlt": "Side-by-side comparison of guest posts and niche edits: timeline, control and average placement cost from Ahrefs' paid-link study",
    "title": "Guest Posts vs Niche Edits: Which Link Should You Buy First?",
    "seoTitle": "Guest Posts vs Niche Edits: Which Should You Buy First?",
    "metaDescription": "Guest posts vs niche edits compared by a working link builder: control, speed, cost and risk, plus a simple rule for which one your site should buy first.",
    "excerpt": "Guest posts give you a brand new article and control over the context. Niche edits place your link inside a page that already exists and already ranks. Here is how to choose which to buy first.",
    "category": "Guest Posting",
    "keyword": "guest posts vs niche edits",
    "publishDate": "2026-11-17",
    "updatedDate": "2026-12-05",
    "readingMinutes": 7,
    "intro": [
      "For most websites buying their first links, the [guest post](/blog/what-is-a-guest-post) is the safer first purchase. You get a new article written around your topic, you approve the content and the anchor text before anything goes live, and the link sits inside context you helped shape. A niche edit is the better second tool: it is faster and usually cheaper, and it places your link inside an article that already exists and is already indexed, which makes it ideal for pushing a specific page once you have something worth pushing.",
      "The confusion is understandable, because both end with the same result: a link to your site on someone else's website. The difference is everything that happens before that link appears, and that difference decides the price, the timeline and the risk. After seven years of placing both types for clients, this is the honest comparison I give people before they spend anything."
    ],
    "keyTakeaways": [
      "A guest post is a new article written for another website, with your link placed inside it.",
      "A niche edit inserts your link into an article that is already published and indexed.",
      "Guest posts usually cost more because you are paying for content production as well as the placement.",
      "Niche edits are usually faster, because there is nothing new to write or approve.",
      "Both are paid links, so relevance and editorial quality matter more than the format you choose."
    ],
    "sections": [
      {
        "heading": "What you are actually buying",
        "paragraphs": [
          "A guest post starts with a blank page. A writer produces an original article for the host website, built around a topic that suits their audience and your link. The article goes through the site's normal editorial process, it gets published, and your link appears inside it, pointing at a page you chose, with anchor text you agreed beforehand.",
          "A niche edit, also called a link insertion, skips the writing entirely. The outreach targets articles that are already live: a guide, a roundup or a resource page that is already indexed and, ideally, already ranking. The site owner adjusts a relevant sentence or adds one, and your link joins content that search engines have already crawled and assessed. Our guide to [what niche edits are](/blog/what-are-niche-edits) explains the format on its own, including what makes a good insertion and the risks to watch for."
        ]
      },
      {
        "heading": "How the work differs day to day",
        "paragraphs": [
          "Guest post outreach is a content negotiation. You pitch topics, agree an angle, wait for a draft or write one yourself, then wait again for edits and a publishing slot. Two to four weeks from the first email to a live link is normal, and a good site will push back on anything that reads like an advert.",
          "Niche edit outreach is a relevance negotiation. The real work is finding pages where your link genuinely belongs: a paragraph that discusses your type of product, a list that your resource completes, a claim that your page supports with detail. Because nothing new is created, a placement can go live within days, but you control far less of the text surrounding your link.",
          "That control difference matters more than most buyers expect. With a guest post, you shape the entire context the link sits in. With a niche edit, you inherit a context written for someone else, which is exactly why the page carries value, and exactly why you have to check it carefully before paying."
        ]
      },
      {
        "bullets": [
          "Harder niches, such as finance, legal or health, cost more in both formats.",
          "A site with real readers costs more than a site built only to sell links.",
          "Rush timelines cost more, because you lose the ability to walk away from a bad deal."
        ],
        "heading": "What drives the cost of each",
        "paragraphs": [
          "A guest post bundles several costs into one price: the outreach labour, the writing, the site's placement fee and the hours spent in edits and follow-ups. You are buying a small publishing project, not just a link, and the price reflects that. The gap between the two formats is large: [Ahrefs' study of paid links](https://ahrefs.com/blog/buy-backlinks/) found sites asking $361.44 on average for a link added to an existing page, and $77.80 for a paid guest post before content costs.",
          "A niche edit removes the writing and most of the waiting, so it usually costs less on a comparable site. What you are paying for instead is access to an existing asset: a page with history, rankings and readers that took its owner time to build. In both formats the underlying [price drivers](/blog/how-much-does-link-building-cost) are the same: the authority of the site, whether it has genuine traffic, how commercial your niche is, and how selective the editor is."
        ]
      },
      {
        "heading": "The risks, stated plainly",
        "paragraphs": [
          "Both formats are paid links, and [Google's spam policies](https://developers.google.com/search/docs/essentials/spam-policies) are clear that buying links to manipulate rankings counts as link spam. Anyone who tells you either format is completely safe is selling you something. The practical question is not how to hide what you are doing, but whether the placement would still make editorial sense if rankings did not exist.",
          "For guest posts, the risk concentrates in the site: blogs that publish any topic for anyone, filled with thin articles and no real audience, add little and can form a pattern that is easy to spot. For niche edits, the risk concentrates in the page: insertions into hacked sites, irrelevant articles, or pages already stuffed with unrelated outbound links are the ones that cause trouble. A relevant link on a genuine page, with a natural anchor, is a very different proposition from either of those.",
          "Keep anchor text mostly branded or natural, link to pages that genuinely help the reader of the host article, and build at a pace that matches the growth of your site. That discipline protects you far more than the choice between the two formats."
        ]
      },
      {
        "bullets": [
          "New site or new section with no links yet: guest posts first.",
          "Good page with weak rankings: niche edits first.",
          "Tight budget: fewer, better placements in either format beat volume every time."
        ],
        "heading": "So, which one first?",
        "paragraphs": [
          "If your site is new, or the page you want to rank has thin content and no links yet, start with guest posts. They build topical coverage around your subject, they bring in referring domains that did not exist before, and they give you control at the stage when your link profile is small and easy to shape.",
          "If you already have solid pages sitting just outside the positions you want, niche edits are often the smarter spend. The host page already holds authority, the link goes live quickly, and you can point it precisely at the URL that needs help. At SEODilated, most mature campaigns end up using both: guest posts to widen the base, niche edits to push specific pages that are close."
        ]
      }
    ],
    "faqs": [
      {
        "a": "Neither format is inherently safer. Safety comes from the quality and relevance of the site and the page, not from the mechanism. A niche edit inside a genuine, relevant article is a sound placement. A guest post on a blog that sells links on every topic is not, and the reverse is equally true.",
        "q": "Are niche edits safer than guest posts?"
      },
      {
        "a": "Age is not the issue. An older page that is indexed, relevant and still maintained can be an excellent home for a link, because it has history and often rankings behind it. What matters is whether the page is real, whether it fits your topic, and whether its owner still looks after it.",
        "q": "Do niche edits pass less value because the page is older?"
      },
      {
        "a": "Fewer than most sellers will suggest. Start with a small batch, watch how your pages respond over the following weeks, and scale the placements that worked. A steady pace that matches your traffic and content growth looks natural because it is natural.",
        "q": "How many links should I buy at once?"
      },
      {
        "a": "Yes, and most established sites do exactly that. Use guest posts to build topical coverage and new referring domains, and niche edits to support specific pages. Keep the same quality bar for both formats, and record every placement so you always know what you bought and where it sits.",
        "q": "Can I mix guest posts and niche edits in one campaign?"
      }
    ],
    "sources": [
      {
        "label": "Ahrefs: How Much Do Backlinks Cost?",
        "url": "https://ahrefs.com/blog/buy-backlinks/"
      },
      {
        "label": "Google Search Central: Spam policies for Google web search",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search Central: Qualify your outbound links to Google",
        "url": "https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links"
      },
      {
        "label": "Google Search Central: How to make your links crawlable",
        "url": "https://developers.google.com/search/docs/crawling-indexing/links-crawlable"
      },
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      }
    ],
    "relatedService": {
      "href": "/guest-posts",
      "label": "See our guest post service"
    }
  },
  {
    "slug": "how-many-backlinks-do-i-need-to-rank",
    "image": "/blog/backlinks-ranking-correlation-chart.webp",
    "imageAlt": "Bar chart of Ahrefs correlation study across 1,000,000 SERPs: referring domains 0.255, followed referring domains 0.250, backlinks 0.248, followed backlinks 0.242, Domain Rating 0.131 and internal inlinks 0.117",
    "title": "How Many Backlinks Do You Need to Rank? An Honest Answer",
    "seoTitle": "How Many Backlinks Do I Need to Rank?",
    "metaDescription": "There is no fixed number of backlinks that guarantees a ranking. Learn how to judge the real target from competing pages, link quality and search intent.",
    "excerpt": "The honest answer is that it depends on the search, the competing pages and the quality of the links. Here is how to work out a sensible target for your own page.",
    "category": "Link Building",
    "keyword": "how many backlinks do i need to rank",
    "publishDate": "2026-11-18",
    "updatedDate": "2026-12-11",
    "readingMinutes": 6,
    "intro": [
      "There is no set number of backlinks that makes a page rank. A page needs a link profile that is competitive for the exact search you want to win, and strong enough compared with the pages already ranking there. For an easy local or niche term that may mean a handful of good referring domains. For a national money term it may mean years of consistent work.",
      "That answer frustrates people, and I understand why. A number would be easier to buy, plan and report on. But rankings are relative. Your page is not judged against a universal pass mark. It is judged against ten or so rivals for one query, in one market, at one moment. Once you see it that way, the question becomes answerable: how strong are the pages ahead of you, and what would it take to belong in that company?"
    ],
    "keyTakeaways": [
      "There is no universal backlink target that fits every keyword.",
      "Judge your page against the referring domains of the pages already ranking.",
      "One relevant link from a trusted site can outweigh many weak links.",
      "Referring domains matter more than a raw count of individual links.",
      "Content, intent and on page quality decide whether links can do their job."
    ],
    "sections": [
      {
        "heading": "Why the answer is always it depends",
        "paragraphs": [
          "Two searches can look similar and behave completely differently. A new page targeting a narrow question in a small niche may rank with almost no links because few sites have answered it well. A page targeting a competitive service term in London or New York faces companies with established brands, press coverage and a decade of links. The keyword did not change the rules. The competition did.",
          "Intent matters just as much. Informational pages can sometimes win on clarity and depth because the results are mixed and Google is testing new answers. Commercial pages are usually harder, because every rival has invested in content, links and conversion. Before counting links, ask what kind of page Google wants to show and whether yours deserves to be there on merit as [helpful, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)."
        ]
      },
      {
        "bullets": [
          "Check referring domains to the ranking page, not only to the whole website.",
          "Note which results are small or specialist sites rather than national brands.",
          "Look at relevance: links from your industry count for more than random volume.",
          "Repeat the check for the UK or US version of the result you actually want to win."
        ],
        "heading": "Count your competitors, not the whole internet",
        "paragraphs": [
          "Open the search result you want to enter and list the pages ranking on page one. Ignore the obvious giants for a moment and study the ordinary sites, the ones closest to your size. Check how many referring domains point to each ranking page, not just to the whole domain. Any reputable backlink tool can show this, and the pattern is usually clear within ten minutes.",
          "Look for the weakest page that still holds its position. That page tells you the rough entry level for that result. If several smaller sites rank with modest link profiles, the door is open. If every result belongs to a national brand with deep coverage, more links alone will not save a thin page. You may need a better angle, a narrower keyword, or a longer plan."
        ]
      },
      {
        "heading": "Quality changes the maths completely",
        "paragraphs": [
          "Backlinks are not identical units. A link from a relevant publication that your customers read, placed inside an article that makes sense, carries a different weight from a link on a page built to hold fifty outbound links. This is why one campaign can move a page with a small number of placements while another adds a long list and changes nothing.",
          "Relevance is the part buyers often miss. A local trades firm gains more from links connected to its town, trade and suppliers than from generic sites with impressive scores and no relationship to the subject. A software company needs links that support its expertise. When we plan [link building](/link-building) work at SEODilated, we would rather secure fewer links that a competitor would genuinely envy than chase a round number for a report."
        ]
      },
      {
        "heading": "Referring domains versus total backlinks",
        "paragraphs": [
          "A site can have thousands of backlinks and very little strength if most of them come from a small set of domains. Sitewide links, partner badges and repeated directory entries inflate the total without adding much trust. [Referring domains](/blog/what-is-a-good-domain-rating), meaning the number of separate websites linking to you, gives a cleaner picture of how widely your site is recognised. That matches the data: [Ahrefs' study of 1,000,000 SERPs](https://ahrefs.com/blog/links-matter-less-but-still-matter/) found referring domains had the strongest link correlation with rankings at 0.255, ahead of total backlinks at 0.248 and Domain Rating at 0.131, though Ahrefs notes these are weak correlations and correlation is not causation.",
          "Even that number needs context. Ten referring domains earned through useful content, partnerships and coverage usually beat ten bought in a hurry from unrelated sites. Watch the trend as well. A profile that grows steadily, with varied anchor text and relevant sources, looks natural because it is natural. Sudden spikes followed by silence look like a campaign, because they usually are one."
        ]
      },
      {
        "heading": "A practical way to set your target",
        "paragraphs": [
          "Take the ranking pages for your target search and find the middle of the pack for referring domains to the page. Use that as a planning range, not a promise. If your page sits far below it, links are probably part of the gap. If your page already matches it and still does not rank, look elsewhere first: search intent, content depth, [internal links](/blog/internal-linking-strategy), page experience and whether your site has enough topical coverage around the subject.",
          "Then [build in stages](/blog/how-to-build-backlinks) and measure honestly. Add relevant links over time, improve the page as new questions appear in Search Console, and watch whether impressions and positions respond. Rankings rarely move in a straight line. The aim is not to hit a magic total. The aim is to become one of the strongest, most credible answers for that search, and to keep earning that place."
        ]
      }
    ],
    "faqs": [
      {
        "a": "Yes, especially for low competition searches, strong brands, local results and pages that answer a narrow question better than anything else available. Links become more important as competition rises. Having none is not an automatic barrier, but it does limit how far most commercial pages can go.",
        "q": "Can a page rank with no backlinks at all?"
      },
      {
        "a": "No. More weak or irrelevant links can add cost without adding trust, and [manipulative patterns](https://developers.google.com/search/docs/essentials/spam-policies) can create risk. A smaller number of relevant links from real websites is usually the better investment. A regular [link audit](/blog/link-audit-seo) will show which links are helping your profile and which ones are worth reviewing. Growth should look like recognition, not like a bulk order.",
        "q": "Is more always better with backlinks?"
      },
      {
        "a": "There is no fixed timetable. [Google has to find the link](https://developers.google.com/search/docs/crawling-indexing/links-crawlable), understand the page and re-evaluate the result, and the effect may appear gradually or alongside other changes. Judge a campaign over months, using impressions, positions and traffic together, rather than expecting movement from each individual link.",
        "q": "How long does it take for new backlinks to affect rankings?"
      },
      {
        "a": "Social links can help people discover content and can lead to coverage, but they are not a substitute for editorial links from relevant websites. Treat social as distribution. The links that support rankings most reliably are the ones other sites choose to place in their own content.",
        "q": "Do links from social media count as backlinks?"
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Google Search Central: Spam policies for Google web search",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search Central: How to make your links crawlable",
        "url": "https://developers.google.com/search/docs/crawling-indexing/links-crawlable"
      },
      {
        "label": "Ahrefs: Google Says Links Matter Less, We Looked at 1,000,000 SERPs",
        "url": "https://ahrefs.com/blog/links-matter-less-but-still-matter/"
      }
    ],
    "relatedService": {
      "href": "/link-building",
      "label": "See our link building service"
    }
  },
  {
    "slug": "dofollow-vs-nofollow-links",
    "image": "/blog/dofollow-vs-nofollow-rel-attributes.webp",
    "imageAlt": "HTML page source showing four anchor tags: a plain followed link, and links marked rel nofollow, rel sponsored and rel ugc",
    "title": "Dofollow vs Nofollow Links: What the Difference Actually Means for Your Rankings",
    "seoTitle": "Dofollow vs Nofollow Links: What Actually Matters",
    "metaDescription": "Dofollow vs nofollow links explained in plain English: what each one tells Google, how they affect rankings, and when to use sponsored and ugc tags safely.",
    "excerpt": "A dofollow link is simply a normal link, while a nofollow link carries an instruction that changed meaning in 2019. Here is what that means in practice.",
    "category": "Link Building",
    "keyword": "dofollow vs nofollow links",
    "publishDate": "2026-11-19",
    "updatedDate": "2026-12-14",
    "readingMinutes": 7,
    "intro": [
      "The difference between dofollow and nofollow links is simple: a dofollow link is an ordinary link that can pass ranking signals, while a nofollow link carries a rel attribute telling Google not to treat it as a straightforward vote for the target page. Since September 2019, Google has [treated nofollow as a hint](https://developers.google.com/search/blog/2019/09/evolving-nofollow-new-ways-to-identify) rather than a strict instruction, so the old black and white view no longer holds.",
      "In [link building](/link-building) work, this distinction gets exaggerated. Clients sometimes ask for only dofollow links, as if nofollow links were worthless, or worry that a handful of nofollow links will harm a campaign. Neither view matches how real link profiles look. What matters is where the link sits, whether the page is relevant and trusted, and whether the link exists for readers or only for search engines."
    ],
    "keyTakeaways": [
      "Dofollow is not an attribute. It is the name people give to a normal link without rel=\"nofollow\".",
      "A nofollow link tells Google not to count the link as a simple endorsement, but Google may still use it as a hint.",
      "Relevance, placement and the quality of the linking page usually matter more than the label alone.",
      "Paid or sponsored links should be qualified with rel=\"sponsored\", and user-generated links with rel=\"ugc\".",
      "A natural link profile contains a mixture of followed and nofollow links."
    ],
    "sections": [
      {
        "heading": "What a dofollow link actually is",
        "paragraphs": [
          "There is no dofollow tag in HTML. A so-called dofollow link is just the default: an ordinary link with [no rel attribute](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links) changing how it should be treated. Search engines can follow it, use its anchor text as context, and count it within the systems that assess which pages are authoritative on a topic. When SEOs say a guest post includes a dofollow link, they mean the publisher has not added nofollow or sponsored attributes to it.",
          "Not every followed link carries equal weight. A link inside a relevant article on a trusted site, read by the right audience, is very different from a followed link buried in a footer, a blogroll or a page built to hold hundreds of outbound links. The label is only the starting point. Editors and search engines both judge the setting around the link.",
          "If you are still asking what are dofollow links, the short answer is that they are ordinary links with no rel attribute holding them back. And if you want to know what is dofollow and nofollow in practice, think of it this way: dofollow external links can pass ranking signals from one site to another, while nofollow links ask Google not to treat the link as a straightforward endorsement. That is why [link building](/link-building) campaigns usually aim for relevant dofollow external links inside real articles, rather than chasing the label on its own."
        ]
      },
      {
        "bullets": [
          "rel=\"nofollow\": a general signal that the link should not be treated as an endorsement.",
          "rel=\"sponsored\": for advertising, sponsorships and other paid placements.",
          "rel=\"ugc\": for links inside user-generated content such as comments and forum posts.",
          "Attributes can be combined, for example rel=\"nofollow sponsored\"."
        ],
        "heading": "What nofollow does, and what it does not do",
        "paragraphs": [
          "A nofollow link includes rel=\"nofollow\" in the code. It was created so site owners could link to something without endorsing it for ranking purposes, for example in comments or to an untrusted source. For years it was treated as a firm instruction to ignore the link for rankings. Google changed that approach in 2019 and now [treats nofollow, sponsored and ugc as hints](https://developers.google.com/search/blog/2019/09/evolving-nofollow-new-ways-to-identify), which means Google may choose to use the link as a signal in some cases.",
          "Nofollow does not mean invisible or useless. People can still click the link, visit the site and become customers. Many large platforms apply nofollow to profile and user links, yet those pages can still support discovery, branded searches and referrals. A nofollow link from a respected publication may be commercially valuable even if its direct ranking effect is limited or uncertain."
        ]
      },
      {
        "heading": "Which type helps rankings more?",
        "paragraphs": [
          "For direct ranking influence, a followed editorial link from a relevant, trusted page is normally the stronger asset. That is why [guest posting](/guest-posts) and [digital PR campaigns](/blog/digital-pr-campaigns) aim for links placed inside genuine articles, written for readers, on sites with their own traffic and standards. The link supports the target page because the context suggests a real recommendation, not because one word in the code performs magic.",
          "The mistake is turning that into a rule that every link must be followed. Real businesses collect nofollow links naturally from social profiles, directories, news coverage, forums and platforms that apply the attribute by default. A profile made only of followed links from purchased placements can look less natural than a mixed one. When I review a site, I look at the whole pattern: relevance, [anchors](/blog/what-is-anchor-text), growth over time and whether the referring sites are places a customer would recognise."
        ]
      },
      {
        "heading": "When you should qualify your own outbound links",
        "paragraphs": [
          "If you publish content on your own site, the rules matter in the other direction too. Links that exist because someone paid, sent a product, sponsored a post or otherwise gave something of value should be [qualified with rel=\"sponsored\"](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links). Links in comments, forum posts and other user-generated areas should use rel=\"ugc\", often alongside nofollow. Ordinary editorial links to sources you genuinely recommend do not need an attribute.",
          "This is not just tidiness. [Google's spam policies](https://developers.google.com/search/docs/essentials/spam-policies) cover links created mainly to manipulate rankings, including paid links that pass ranking signals without proper qualification. Clear labelling protects readers, publishers and clients. In outreach work, I would rather place a properly disclosed sponsored link on a strong site than hide a paid placement and pretend it was purely editorial."
        ]
      },
      {
        "bullets": [
          "Check whether the linking page is relevant to your market.",
          "Look at whether the link sits inside useful content or in a footer or list.",
          "Read the anchor text for signs of over-optimisation.",
          "Value traffic, trust and brand visibility as well as ranking signals."
        ],
        "heading": "How to check the links pointing to your site",
        "paragraphs": [
          "Start with the Links report in Google Search Console to see which sites link to you and which pages they point to. For detail on attributes, check a sample of the actual pages and view the link in the page source, or use your SEO tool of choice to export referring domains with their rel values. Look for relevance first, then placement, then the attribute. A relevant nofollow link is rarely a problem to solve.",
          "Be cautious with sudden spikes of exact-match anchor text, large numbers of links from unrelated sites, or placements on pages that link out to anything for a fee. Those patterns point to quality problems that the dofollow label cannot rescue. Equally, do not reject a good PR opportunity only because the publisher applies sponsored or nofollow attributes across the site. Judge the audience, the context and the business value alongside the SEO value."
        ]
      }
    ],
    "faqs": [
      {
        "a": "No. Their direct ranking effect is limited and, since 2019, Google may treat the attribute as a hint rather than an instruction to ignore the link entirely. Nofollow links can also bring [referral traffic, brand visibility and discovery](https://ahrefs.com/blog/nofollow-links/), which are valuable even when they are not the strongest ranking asset.",
        "q": "Are nofollow links completely useless for SEO?"
      },
      {
        "a": "No. A campaign focused only on followed links can produce an unnatural pattern and may push you towards weaker sites that sell placements without standards. Aim for relevant, trusted links in real content. Some will be followed and some will not, and that mixture is normal.",
        "q": "Should I only build dofollow links?"
      },
      {
        "a": "There is no published target ratio to aim for. Ratios vary by industry because different platforms and publishers apply attributes in different ways. Use the ratio as a rough health check if it looks extreme, not as a quota for buying or rejecting individual links.",
        "q": "Is there an ideal dofollow to nofollow ratio?"
      },
      {
        "a": "If money or anything of value changed hands for the placement, the link should be qualified appropriately, usually with rel=\"sponsored\", and the arrangement should be transparent. A genuinely earned editorial link, with no payment or consideration behind it, is a different case.",
        "q": "Do guest post links need to be marked as sponsored?"
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: Qualify your outbound links to Google",
        "url": "https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links"
      },
      {
        "label": "Google Search Central Blog: Evolving nofollow, new ways to identify the nature of links",
        "url": "https://developers.google.com/search/blog/2019/09/evolving-nofollow-new-ways-to-identify"
      },
      {
        "label": "Google Search Central: Spam policies for Google web search",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search Central: How to make your links crawlable",
        "url": "https://developers.google.com/search/docs/crawling-indexing/links-crawlable"
      },
      {
        "label": "Ahrefs: What Is a Nofollow Link? Everything You Need to Know",
        "url": "https://ahrefs.com/blog/nofollow-links/"
      }
    ],
    "relatedService": {
      "href": "/link-building",
      "label": "See our link building service"
    }
  },
  {
    "slug": "link-building-strategies-for-ecommerce",
    "image": "/blog/ecommerce-link-building-strategies.webp",
    "imageAlt": "Online store connected to publisher websites with an upward organic traffic chart",
    "title": "Link Building Strategies for Ecommerce on a Real Budget",
    "seoTitle": "Ecommerce Link Building Strategies on a Budget",
    "metaDescription": "Link building strategies for ecommerce that fit a real budget: supplier links, niche edits, guest posts and product-led content, sequenced in the right order.",
    "excerpt": "Small and mid-sized stores cannot outspend the big retailers on links, and they do not need to. These are the strategies that fit a real budget, sequenced so a limited spend lands where relevance is highest.",
    "category": "Ecommerce SEO",
    "keyword": "link building strategies for ecommerce",
    "publishDate": "2026-11-20",
    "updatedDate": "2026-12-19",
    "readingMinutes": 7,
    "intro": [
      "The link building strategies for ecommerce that genuinely fit a real budget are the unglamorous ones: claim the supplier and partner links you have already earned, buy a small number of [niche edits](/blog/what-are-niche-edits) inside buying guides, place [guest posts on niche blogs](/guest-posts) your customers actually read, and publish product-led content that gives other sites a reason to link to you. None of that requires a big brand or a PR agency. What it does require is the right order, because a small budget spread thinly across everything achieves nothing.",
      "Big retailers win links simply by existing. A household name appears in every roundup by default, while an independent store has to earn each link deliberately. That sounds like a disadvantage, until you realise it forces the one thing that actually works: relevance. A handful of links from sites in your exact niche will do more for a small store than a long list of generic placements. This page is about the strategies themselves and the order to run them in. If you are deciding whether to hire help, read [how to choose link building services for an ecommerce website](/blog/link-building-services-for-ecommerce-website) instead, and if the wider store work needs handling too, our [complete ecommerce management service](/services/complete-ecommerce-management) covers that side."
    ],
    "keyTakeaways": [
      "Start with supplier, brand and partner links: they are relevant, free and often one polite email away.",
      "Niche edits inside existing buying guides put your store where shoppers already compare options.",
      "Guest posts belong on niche blogs in your market, not on general sites that publish every topic.",
      "Product-led content, such as genuinely useful buying guides, gives other sites a reason to link to you.",
      "Sequence matters more than volume: claim the free links first, then spend on the gaps that remain."
    ],
    "sections": [
      {
        "bullets": [
          "Ask every brand you stock for a link from its stockist or where-to-buy page.",
          "Complete the partner, supplier and directory profiles that are missing your website link.",
          "Turn offline relationships, sponsorships and local events into online mentions where it feels natural."
        ],
        "heading": "Start with the links you have already earned",
        "paragraphs": [
          "Before spending anything, list every business relationship your store already has. The brands and manufacturers whose products you stock usually maintain stockist or where-to-buy pages, and many will add your link if you simply ask and make it easy for them. Suppliers, distributors, fulfilment partners, local business groups and even the software your store runs on all belong on the same list. [Ahrefs' ecommerce link building tactics](https://ahrefs.com/blog/ecommerce-link-building/) make the same point about stockist or where-to-buy pages: if you stock third-party products, pitch for inclusion on the brand's list.",
          "These links are rarely glamorous, but they are relevant, they are free, and they come from real businesses with real websites. They also tend to be the links competitors forget to claim. One morning of polite emails here can produce more durable value than a month of cold outreach to strangers."
        ]
      },
      {
        "heading": "Buy niche edits on the guides shoppers already read",
        "paragraphs": [
          "Every niche has buying guides, comparison pages and roundups that already rank for the searches your customers make before they spend money. If your product or store is a genuine fit for one of those pages, a niche edit, where the owner inserts your link into the existing content, is often the most cost-effective paid placement a small store can buy.",
          "The page already exists, it already ranks, and it is already read by people comparing options, which is precisely the audience you want. Keep the bar strict: the guide must be genuine, your product must honestly belong in it, and the link should point to the most useful page on your store, usually the category or product page the guide is actually discussing."
        ]
      },
      {
        "heading": "Place guest posts on niche blogs, not everywhere blogs",
        "paragraphs": [
          "Guest posts still work for ecommerce when the host site is right. A well written article on a respected blog in your niche, read by the people who buy what you sell, is worth more than a pile of posts on general sites that publish any topic for a fee. You are buying relevance and audience, not just a link.",
          "Pitch topics that genuinely help the blog's readers and suit your experience: care guides, buying advice, honest comparisons, common mistakes to avoid. Write the article properly, link naturally to a helpful page on your store rather than forcing a product link into every paragraph, and treat each placement as a small piece of publishing rather than a transaction to rush through. When you are shortlisting hosts, our [publisher marketplace](/websites) lists publisher sites by niche so you can judge relevance before you pitch."
        ]
      },
      {
        "heading": "Publish product-led content worth linking to",
        "paragraphs": [
          "Links become far easier to earn when [your store contains something linkable beyond product pages](/blog/ecommerce-seo-tips). Buying guides built on the questions your customers genuinely ask, sizing and care resources, comparison pages and original observations drawn from your own sales and returns all give bloggers, journalists and guide writers a reason to cite you instead of a bigger competitor. [Ahrefs notes](https://ahrefs.com/blog/ecommerce-link-building/) that curated statistics pages attract links for the same reason: bloggers and journalists search for sources to cite.",
          "This route is slower than buying placements, so it should run alongside them rather than instead of them. The payoff compounds: the same content that earns links also answers pre-purchase questions, which helps conversion when the traffic arrives. Keep those pages clear and well structured, with sensible [structured data](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data), so search engines can understand them and surface them properly. If you want the step by step version for a newer store, my guide to [link building for ecommerce](/blog/link-building-for-ecommerce) sequences the same work from launch."
        ]
      },
      {
        "bullets": [
          "Free and earned links first, because they cost nothing but attention.",
          "Paid placements second, aimed at the category pages that make the money.",
          "PR last and lightest, because it is powerful but never predictable."
        ],
        "heading": "Add light digital PR, and do everything in this order",
        "paragraphs": [
          "Once the basics are running, light digital PR stretches a small budget a long way. Offer yourself as a quotable expert in your niche, respond to journalist requests for comment, share a genuinely interesting finding from your store with local and trade press, and pitch your products for seasonal gift guides well before the season starts. One strong mention in a real publication can outperform a month of small placements.",
          "Sequenced, a realistic order looks like this. In the first month, claim the supplier and partner links and fix your profiles. Next, buy a small batch of niche edits on the strongest buying guides in your niche. From there, run one or two guest posts a month on niche blogs, publish content steadily, and keep the PR efforts ticking over in the background. At SEODilated, that is the sequence we recommend to smaller stores, because it spends a limited budget where relevance is highest, first.",
          "Put simply, ecommerce seo link building is not a separate trick. It is the same discipline as any other [link building](/link-building), applied to a store: ecommerce link building works when the links come from pages your shoppers already trust, and link building for ecommerce fails when it chases volume on unrelated sites. Keep the order above, judge every placement by relevance first, and a small store can compete with far bigger names."
        ]
      }
    ],
    "faqs": [
      {
        "a": "There is no universal number, and anyone who gives you one is guessing. The honest answer is: enough relevant links to compete with the stores ranking around you for your main categories, and no more. Look at who ranks for your key searches, study the quality of their links rather than the raw count, and close the relevance gap first.",
        "q": "How many links does a small ecommerce store actually need?"
      },
      {
        "a": "Mostly category pages and guides. They match how people search, they can carry a broader range of links naturally, and they pass value down to the products beneath them. Individual product pages earn links best through roundups, reviews and buying guides, where the product itself is the subject of the page. That fits [Google's ecommerce site structure guidance](https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure): link menus to category pages, categories to sub-categories, and sub-categories to all product pages, so importance flows down to the products.",
        "q": "Should links point to product pages or category pages?"
      },
      {
        "a": "Paid links sit against [Google's spam policies](https://developers.google.com/search/docs/essentials/spam-policies) when they are bought to manipulate rankings, so the risk is real and should never be waved away. Reduce it the honest way: buy few, buy relevant, insist on real sites with real readers, keep anchor text natural, and never let a store's whole visibility rest on placements that could disappear overnight.",
        "q": "Are paid links risky for an ecommerce site?"
      },
      {
        "a": "Links influence rankings first and sales second, so expect a lag between the two. New placements typically take weeks to show up in rankings, and those rankings then have to meet real search demand. Judge a campaign over a quarter rather than a fortnight, and watch category rankings and organic revenue instead of counting links.",
        "q": "How long before link building affects sales?"
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Google Search Central: Spam policies for Google web search",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search Central: Introduction to structured data",
        "url": "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data"
      },
      {
        "label": "Google Search Central: Qualify your outbound links to Google",
        "url": "https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links"
      },
      {
        "label": "Google Search Central: Help Google understand your ecommerce website structure",
        "url": "https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure"
      },
      {
        "label": "Ahrefs: 5 Simple E-commerce Link Building Tactics",
        "url": "https://ahrefs.com/blog/ecommerce-link-building/"
      }
    ],
    "relatedService": {
      "href": "/services/complete-ecommerce-management",
      "label": "See our ecommerce service"
    }
  },
  {
    "slug": "how-much-does-link-building-cost",
    "image": "/blog/link-building-cost-tiers.webp",
    "imageAlt": "Three ascending tiers with link icons and coin stacks representing link building costs",
    "title": "How Much Does Link Building Cost? What You Actually Pay For",
    "seoTitle": "How Much Does Link Building Cost? Pricing Explained",
    "metaDescription": "Link building cost depends on site quality, niche, content and outreach time. Learn what drives the price, how pricing models work and how to compare quotes.",
    "excerpt": "Link building quotes vary because the work behind them varies. This guide breaks down the real cost drivers and the questions to ask before you compare prices.",
    "category": "Link Building",
    "keyword": "how much does link building cost",
    "publishDate": "2026-11-21",
    "updatedDate": "2026-12-04",
    "readingMinutes": 6,
    "intro": [
      "Link building costs vary because you are not buying a standard product. You are paying for access to real websites, editorial judgement, content, outreach time and the risk that some placements will fail and need replacing. A quote only makes sense when you know which of those things it actually includes. The pricing benchmarks in this guide are as of December 2026.",
      "This is the conversation I have with clients before any numbers are discussed. Two agencies can use the same words, [guest post](/guest-posts) or digital PR, and mean completely different work. One may have a vetted list, a writer who understands the niche and a process for checking traffic and relevance. Another may be reselling the same recycled sites to every buyer. The cheaper quote is not always the bargain it appears to be."
    ],
    "keyTakeaways": [
      "There is no standard market price for a backlink or a guest post.",
      "Site quality, niche difficulty and editorial standards are the biggest cost drivers.",
      "Per placement, retainer and hourly models buy different things, so compare the scope carefully.",
      "Very cheap offers usually save money on vetting, content or outreach effort.",
      "Ask what is checked, written, reported and replaced before you judge any quote."
    ],
    "sections": [
      {
        "heading": "What you are actually paying for",
        "paragraphs": [
          "A proper placement has several costs hidden inside it. Someone has to find [suitable sites](/websites), check that they have real readers, pitch an idea an editor will accept, write or brief the content, manage revisions, and then verify that the link is live and correctly placed. If the placement later disappears, a responsible provider deals with that too. The link itself is only the visible end of the chain.",
          "You are also paying for restraint. Good outreach says no far more often than it says yes: no to sites with fake traffic, no to pages stuffed with unrelated sponsored posts, no to editors who will publish anything for anyone. That filtering takes time, and it is one of the main reasons careful work cannot be priced like bulk work."
        ]
      },
      {
        "bullets": [
          "Site quality: real traffic, topical relevance, editorial standards and a genuine audience.",
          "Niche difficulty: regulated or competitive topics need stronger content and more outreach.",
          "Content depth: research, writing quality, images and matching the publisher's style.",
          "Targeting: country, language, anchor text and page level requirements.",
          "Assurance: live link checks, reporting and replacement if a placement is lost."
        ],
        "heading": "The drivers that move the price",
        "paragraphs": [
          "The largest driver is the quality of the target site. A relevant website with genuine organic traffic, a real audience and an editor who protects their standards is harder to reach and more valuable once you are there. Niche matters too. Finance, law, health and competitive software topics usually need more outreach effort and better content than a broad lifestyle topic, because editors receive more pitches and readers expect more expertise. Published pricing research puts the range at roughly $100 to over $1,500 per link, with competitive niches reaching around $2,000, as [Siege Media's 2026 cost guide](https://www.siegemedia.com/seo/link-building-cost) reports.",
          "Content is the second driver. A short, generic article costs less to produce than a well researched piece written to a publication's style, with proper sources and a reason to exist beyond your link. Then there is control: the more specific your requirements on anchor text, placement, geography and approval, the more work each successful link takes."
        ]
      },
      {
        "heading": "How the main pricing models work",
        "paragraphs": [
          "Per placement pricing means you pay for each agreed link that goes live. It is easy to understand and suits buyers who want specific sites or a defined test. The risk is that it can reward volume over judgement, so the agreement should cover site criteria, content standards and what happens if a link is removed. Published research shows how wide the gap between formats is: [Ahrefs' outreach study](https://ahrefs.com/blog/buy-backlinks/) found sites asking $361.44 on average for a link added to an existing page, and $77.80 for a paid guest post before content costs. The two formats are different kinds of work, as our [guest posts vs niche edits](/blog/guest-posts-vs-niche-edits) guide explains.",
          "A monthly retainer buys an ongoing programme: strategy, outreach, content and reporting over time. It suits competitive markets where steady growth matters more than a one off batch. Hourly or day based pricing is closer to consultancy. You pay for the specialist's time and direction, which can work well if you have writers or outreach staff in house. None of these models is automatically better. The right choice depends on whether you need placements, a programme or expertise."
        ]
      },
      {
        "heading": "Why cheap and expensive work are rarely the same work",
        "paragraphs": [
          "When a quote looks unusually cheap, ask where the saving comes from. It may be efficient systems and long standing publisher relationships, which is fair enough. Or it may be skipped checks, thin content, sites that sell to everyone, or links placed where no reader will ever see them. Those savings show up later as weak results, lost placements or a profile you would not want a competitor to inspect closely, and paid links are exactly what [Google's spam policies](https://developers.google.com/search/docs/essentials/spam-policies) warn against.",
          "Expensive work should also explain itself. A higher price should buy visible things: stricter site selection, better writing, clearer reporting, honest advice about what not to target, and replacements when something goes wrong. If a provider cannot describe those things plainly, a premium price is just a premium price. Price is a clue, never the whole answer."
        ]
      },
      {
        "heading": "How to compare quotes fairly",
        "paragraphs": [
          "Ask every provider the same questions and compare the answers side by side. Which sites will be targeted, and what checks are run before outreach? Who writes the content, and can you approve it? Will you see the live URLs, anchor text and placement context in a report? What happens if a link is removed or a page is taken down? The answers reveal the real scope far better than a headline price.",
          "Start with a scope you can judge. A sensible first engagement tests quality, communication and reporting before a larger commitment. At SEODilated we would rather review a site honestly and recommend a smaller, well targeted piece of work than sell a large package that the market cannot support. Spend should follow evidence: clear targets, clean placements and reporting you can verify yourself."
        ]
      }
    ],
    "faqs": [
      {
        "a": "Because the scope differs. Site quality, niche, content depth, targeting and replacement cover all change the amount of work behind each link. Two quotes may use the same label while buying completely different standards, which is why the details matter more than the headline figure.",
        "q": "Why do link building quotes differ so much?"
      },
      {
        "a": "It can be, if the saving comes from efficiency rather than skipped checks. Ask how sites are vetted and what the content standard is. If the offer depends on volume, secrecy about the sites, or links no reader would naturally see, the long term cost is usually higher than the saving.",
        "q": "Is cheap link building ever worth it?"
      },
      {
        "a": "Per link pricing suits a defined test or specific placements you want to approve. A monthly arrangement suits competitive markets where outreach, content and digital PR need to build over time. Choose based on the job, and make sure either model includes clear reporting and agreed site criteria.",
        "q": "Should I pay per link or monthly?"
      },
      {
        "a": "Look for the site criteria, content process, approval rights, live link reporting, and what happens if a placement is removed. It should also be honest about what cannot be promised. Rankings depend on your site and market as well as the links, so guarantees deserve scepticism.",
        "q": "What should a link building agreement include?"
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: Spam policies for Google web search",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search Central: Qualify your outbound links to Google",
        "url": "https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links"
      },
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Ahrefs: Should You Buy Backlinks in 2024? It Depends",
        "url": "https://ahrefs.com/blog/buy-backlinks/"
      },
      {
        "label": "Siege Media: How Much Does Link Building Cost in 2026?",
        "url": "https://www.siegemedia.com/seo/link-building-cost"
      }
    ],
    "relatedService": {
      "href": "/link-building",
      "label": "See our link building service"
    }
  },
  {
    "slug": "what-is-aeo-vs-seo",
    "image": "/blog/aeo-vs-seo-comparison.webp",
    "imageAlt": "Side by side comparison of traditional search results and an AI generated answer panel",
    "title": "What Is Answer Engine Optimisation (AEO) vs SEO? The Real Difference",
    "seoTitle": "What Is AEO vs SEO? The Real Difference Explained",
    "metaDescription": "AEO and SEO share the same foundations but serve different results. Learn how answer engine optimisation differs from SEO, what overlaps, and where to focus.",
    "excerpt": "AEO optimises for direct answers in AI tools and voice assistants. SEO optimises for search results. Most of the work is the same, so here is where the two actually part ways.",
    "category": "AI Search",
    "keyword": "what is answer engine optimization aeo vs seo",
    "publishDate": "2026-11-22",
    "updatedDate": "2026-12-18",
    "readingMinutes": 7,
    "intro": [
      "[Answer engine optimisation, or AEO](/aeo), is the work of making your content easy for AI systems and voice assistants to quote as a direct answer. SEO is the wider work of making your pages visible and credible in search results. The two overlap heavily: crawlable pages, clear facts and trusted mentions help both. The real difference is the result you are optimising for, a cited answer versus a ranked listing, and that difference changes how you structure a page.",
      "I have spent seven years doing SEO for clients, and AEO is best understood as a layer on top of that work rather than a replacement for it. A page that ranks well but states nothing plainly is rarely quoted. A page that states everything plainly but is never crawled is never seen at all. This guide explains where AEO and SEO agree, where they part, and what to do first if you only have time for one of them. That split is also how we run the work: our [AEO service](/services/aeo) structures your own content so answer engines can quote it, and our [GEO service](/services/geo) builds the wider web's picture of your brand so generative systems recognise and cite you."
    ],
    "keyTakeaways": [
      "AEO optimises content so AI systems can quote it as a direct answer; SEO optimises pages to rank in search results.",
      "Both depend on crawlable pages, clear facts and trusted mentions, so most AEO work is good SEO work.",
      "AEO rewards short, direct answers near the top of the page, structured clearly under question headings.",
      "SEO also covers technical health, site structure, internal links and the wider link profile.",
      "Start with SEO foundations, then shape your best pages into answer-ready content."
    ],
    "sections": [
      {
        "heading": "What AEO actually means",
        "paragraphs": [
          "AEO means shaping content so that an AI system can lift a short, accurate statement from it and present it as the answer to a question. The systems that do this include chatbots such as [ChatGPT](/blog/how-to-appear-in-chatgpt-answers), Google AI Overviews, and voice assistants that read out a single answer rather than a list of links. None of them offers a submission form or a paid switch. Google says its generative AI features are [rooted in its core Search ranking systems](https://developers.google.com/search/docs/appearance/ai-features) and retrieve pages from the Search index, which is why AEO starts with the same foundations as SEO. OpenAI runs its own crawler for the same job: sites that opt out of [OAI-SearchBot](https://platform.openai.com/docs/bots) will not be shown in ChatGPT search answers.",
          "The practical test is simple. Ask a question your customers actually ask, in the words they would use. If an AI system answers it and names your business, your content is doing the job. If it answers with a competitor, read the source it cites. Usually the competitor has a clearer page, a better structured answer, or a stronger mention on a third party site. That gap is the work."
        ]
      },
      {
        "heading": "What SEO covers that AEO does not",
        "paragraphs": [
          "SEO covers the whole job of making a website visible in search: technical health, crawlability, site structure, [internal links](/blog/internal-linking-strategy), page speed, mobile experience, local profiles and the link profile that supports authority. AEO does not fix any of that. A page that search engines cannot crawl will not be quoted by an AI system either, because the system cannot read what it cannot reach.",
          "SEO also covers intent beyond direct questions. A service page must convince a visitor to enquire, a category page must help a shopper compare options, and a local page must show where a business operates. Those pages need depth, proof and calls to action that a short quoted answer never shows. AEO is a slice of the work, not the whole job."
        ]
      },
      {
        "bullets": [
          "Crawlable, indexed pages with the main facts in readable text.",
          "Clear headings that match the questions people actually ask.",
          "Accurate, consistent business details across your site and profiles.",
          "Mentions and links on relevant third party sites that build trust.",
          "Content written for readers first, with direct answers near the top."
        ],
        "heading": "Where the two overlap",
        "paragraphs": [
          "Most of what helps AEO is ordinary good SEO. A page that is easy to crawl, states its facts plainly, uses headings that match real questions, and is supported by mentions on trusted sites will perform better in both places. [Google's own guidance on helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) applies to both: write for people, answer the question properly, and show genuine experience where it matters.",
          "[Structured data](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data) sits in this shared ground too. Organisation or LocalBusiness schema, and FAQ schema where the questions are genuine, help systems interpret the facts on a page. Schema does not force a citation or a ranking, but it removes ambiguity about names, services and contact details, which helps any system that tries to summarise your business."
        ]
      },
      {
        "heading": "Where they part ways in practice",
        "paragraphs": [
          "The split shows up in how a page is written. For AEO, the direct answer belongs near the top, in a short paragraph or a short list, under a heading that mirrors the question. A definition should come first, then the detail. For SEO, depth and coverage matter more: the page must also serve the visitor who wants to compare, check prices, read reviews and decide, which means longer content, supporting sections and internal links.",
          "They also split in measurement. SEO is measured in rankings, impressions, clicks and conversions. AEO is measured by asking real questions in AI tools and recording whether your business is named and which sources are cited. A page can rank first and still never be quoted if the answer is buried under marketing language. Equally, a page can be quoted for one question and never rank for it. Treat them as two scoreboards for the same website."
        ]
      },
      {
        "heading": "What to do first",
        "paragraphs": [
          "Start with the SEO foundations, because AEO cannot rescue a site that search engines struggle to read. Check that your key pages are crawlable and indexed, fix broken pages and duplicate versions, and make sure the main facts appear in plain text rather than inside images or scripts. Then pick the pages that already rank or nearly rank, and shape them into answer-ready pages: a direct answer near the top, question headings, short paragraphs, and the detail that supports the answer.",
          "After that, build the wider trust signals. Correct inconsistent listings, earn mentions on relevant sites, and keep the facts on your pages current. Then test monthly. Ask a fixed list of buyer questions in ChatGPT and in Google's AI results, note who is named and which sources are cited, and improve one gap at a time. Anyone promising a guaranteed place in AI answers is selling certainty the systems themselves do not offer."
        ]
      }
    ],
    "faqs": [
      {
        "a": "No. Search results still drive most traffic, and AI answers draw on the same indexed web that search engines use. AEO is a layer on top of SEO, not a replacement for it. A site with weak SEO foundations will struggle at AEO too, because the systems cannot cite pages they cannot find or understand.",
        "q": "Is AEO replacing SEO?"
      },
      {
        "a": "Usually not. Shape the strong pages you already have into answer-ready pages, with a direct answer near the top and question headings. Separate thin pages written only to chase AI citations rarely help, and they split your authority across more URLs than you need.",
        "q": "Do I need separate pages for AEO?"
      },
      {
        "a": "No. Structured data can make your business details easier to interpret, especially names, contact information and official profiles, but it does not force a citation. It works best as support for accurate visible content, not as a substitute for it. Google states plainly that [structured data is not required for generative AI search](https://developers.google.com/search/docs/appearance/ai-features), so treat it as housekeeping, not a shortcut.",
        "q": "Does structured data guarantee a citation?"
      },
      {
        "a": "Ask the same list of real buyer questions in ChatGPT and in Google's AI results on a regular schedule, and record whether your business is named and which sources are cited. Look for more frequent and more accurate mentions over weeks, not for a single appearance. Answers vary by wording, location and timing, so judge progress over several checks.",
        "q": "How do I know if AEO is working?"
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: AI features and your website",
        "url": "https://developers.google.com/search/docs/appearance/ai-features"
      },
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Google Search Central: Introduction to structured data",
        "url": "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data"
      },
      {
        "label": "OpenAI: Overview of OpenAI crawlers",
        "url": "https://platform.openai.com/docs/bots"
      },
      {
        "label": "Google Search Central: SEO Starter Guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      }
    ],
    "relatedService": {
      "href": "/services/aeo",
      "label": "See our AEO service"
    }
  },
  {
    "slug": "link-building-services-for-ecommerce-website",
    "image": "/blog/choosing-ecommerce-link-building-service.webp",
    "imageAlt": "Agency dashboard with service options being selected for an ecommerce store",
    "title": "Link Building Services for an Ecommerce Website: How to Choose the Right One",
    "seoTitle": "Choosing a Link Building Service for Ecommerce",
    "metaDescription": "Choosing a link building service for an ecommerce website? Learn the checks that matter: site quality, content standards, reporting and replacement cover.",
    "excerpt": "Choosing a link building service for a store is mostly about process, not price. Here is the checklist I would use before signing anything.",
    "category": "Ecommerce SEO",
    "keyword": "link building services for ecommerce website",
    "publishDate": "2026-11-23",
    "updatedDate": "2026-12-20",
    "readingMinutes": 7,
    "intro": [
      "The right link building service for an ecommerce website is one that understands your products, your margins and which pages make the money, then buys few, relevant links to the category pages that matter, and reports every placement with a live URL you can check yourself. Price alone tells you almost nothing. The questions you ask before signing tell you far more.",
      "I have placed links for stores for seven years, and the pattern is consistent. Stores that choose on price alone end up with links their customers would never see, on sites their market would never read. Stores that choose on process, site criteria, content quality and honest reporting get links that still work a year later. This guide is the checklist I would use if I were hiring for my own store. It is only about choosing the service: the tactics themselves are covered in our [link building strategies for ecommerce](/blog/link-building-strategies-for-ecommerce) guide, and the step by step process in [link building for ecommerce](/blog/link-building-for-ecommerce)."
    ],
    "keyTakeaways": [
      "Choose a service by its process and site criteria, not by its price per link.",
      "Category pages usually deserve links first, because they match how shoppers search.",
      "Ask to see example sites, content samples and a real report before you sign anything.",
      "Relevance and a real audience matter more than a single authority score.",
      "A small, well targeted first order tests a provider better than a large blind commitment."
    ],
    "sections": [
      {
        "heading": "Start with what your store actually needs",
        "paragraphs": [
          "Before talking to any provider, work out which pages deserve links. For most stores that means category pages first, because shoppers search for product types rather than single products. Check which categories sit just off page one, which have useful content but few links, and which carry the best margins. A provider that never asks about your products, your competitors or your margins is selling a standard package, not a service for your store.",
          "Timing matters too. A store heading into its peak season needs links live before the season, not during it, because placements take weeks to be found and assessed. Be honest about budget as well. A good provider will tell you when a small budget is better spent on fewer, better placements than on a long list of weak ones."
        ]
      },
      {
        "bullets": [
          "Real organic traffic from your market, not traffic bought or borrowed.",
          "Topical relevance: a site your customers would recognise and trust.",
          "Editorial standards: an editor who says no to weak pitches.",
          "A real audience: comments, shares, or a visible community around the content."
        ],
        "heading": "Judge the sites, not the sales pitch",
        "paragraphs": [
          "The sites matter more than anything else in the quote. Ask how sites are chosen and what checks are run before outreach. A serious provider can describe the criteria plainly: genuine traffic, topical relevance, editorial standards, and a real audience. If the answer is a secret list, a single authority score, or a promise of a set number of links for a set price with no mention of quality, walk away.",
          "Authority scores from SEO tools are a starting point, not a verdict. A site can carry a strong score and still publish thin articles on every topic for anyone who pays. A smaller, genuinely relevant site in your niche, read by the people who buy what you sell, is often the better placement. Ask to see example placements, and read the pages yourself before you judge."
        ]
      },
      {
        "heading": "How the content should work",
        "paragraphs": [
          "[Guest posts for a store](/guest-posts) should read like articles for the host site's readers, not adverts for your products. The best topics come from your own customers: care guides, buying advice, honest comparisons, and the mistakes people make before they buy. A writer who understands the niche can produce that. A writer handed a keyword and a link target cannot, and the result reads like filler around a sales link.",
          "[Anchor text](/blog/what-is-anchor-text) deserves the same care. Branded and natural anchors, pointing at the most useful page for the reader, look like a genuine recommendation. Exact match commercial anchors repeated across many placements look like a campaign, because they are one, and patterns built to manipulate rankings fall under [Google's spam policies](https://developers.google.com/search/docs/essentials/spam-policies). Agree the anchor approach before work starts, and insist on approving content before it goes live. Paid placements should also be disclosed honestly, which is what [Google's guidance on qualifying outbound links](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links) covers for the host site."
        ]
      },
      {
        "heading": "Pricing models and what they hide",
        "paragraphs": [
          "Per placement pricing is easy to understand: you pay for each agreed link that goes live. It suits a defined test, but it can reward volume over judgement, so the agreement should cover site criteria, content standards and what happens if a link is removed. A [monthly retainer buys a programme](/managed-link-building): strategy, outreach, content and reporting over time. It suits competitive markets where steady growth matters more than a one off batch.",
          "Very cheap per link pricing usually saves money in one of three places: site vetting, content quality, or outreach effort. Those savings show up later as weak results, lost placements, or a profile you would not want inspected closely. Expensive work should also explain itself. A higher price should buy visible things: stricter site selection, better writing, clearer reporting and replacements when something goes wrong. For a sense of scale, [Ahrefs' outreach study](https://ahrefs.com/blog/buy-backlinks/) found paid guest posts averaged $77.80 across 180 sites and paid niche edits $361.44 across 450 sites in nine competitive niches, so a quote far below that range should prompt hard questions about site quality."
        ]
      },
      {
        "bullets": [
          "Will you see every live URL, anchor text and placement context in a report?",
          "Can you approve content and anchor text before anything goes live?",
          "What happens if a link is removed or a page is taken down?",
          "Does the provider promise rankings? A guarantee is a warning sign.",
          "Can you start with a small test order before a larger commitment?"
        ],
        "heading": "The checks before you sign",
        "paragraphs": [
          "Ask every provider the same questions and compare the answers side by side. Which sites will be targeted, and what checks are run before outreach? Who writes the content, and can you approve it? Will you see the live URLs in a report? What happens if a placement is lost? The answers reveal the real scope far better than a headline price.",
          "Start small, whatever the sales pitch says. A sensible first order tests quality, communication and reporting before a larger commitment. If the first placements are relevant, well written and properly reported, scale up. If they are not, you have learned that cheaply, and your store has not been tied to a long contract built on weak links. And if the store needs wider handling beyond links, our [complete ecommerce management service](/services/complete-ecommerce-management) covers that side, so link building sits inside one plan rather than beside it."
        ]
      }
    ],
    "faqs": [
      {
        "a": "Mostly category pages. They match how people search, they can carry a broader range of links naturally, and they pass value down to the products beneath them. Individual product pages earn links best through roundups, reviews and buying guides, where the product itself is the subject of the page.",
        "q": "Should links point to product pages or category pages?"
      },
      {
        "a": "There is no fixed number. Start with a small test batch on the categories that matter most, watch how your pages respond over the following weeks, and scale the placements that worked. A steady pace that matches your traffic and content growth looks natural because it is natural.",
        "q": "How many links does a new store need to start?"
      },
      {
        "a": "Placements usually take weeks to appear in rankings, because Google has to find the link, understand the page and re-evaluate the result. The effect on sales takes longer still. Judge a campaign over a quarter rather than a fortnight, and watch category rankings and organic revenue instead of counting links.",
        "q": "What is a realistic timeline for results?"
      },
      {
        "a": "No, and a guarantee should make you cautious. Rankings depend on your site, your content, your competitors and the search itself, not only on links. An honest provider promises a clear process, agreed site criteria and verifiable reporting, not a position.",
        "q": "Can a service guarantee first page rankings?"
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: Spam policies for Google web search",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search Central: Qualify your outbound links to Google",
        "url": "https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links"
      },
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Google Search Central: Introduction to structured data",
        "url": "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data"
      },
      {
        "label": "Ahrefs: Should You Buy Backlinks? It Depends (outreach cost study)",
        "url": "https://ahrefs.com/blog/buy-backlinks/"
      }
    ],
    "relatedService": {
      "href": "/services/complete-ecommerce-management",
      "label": "See our ecommerce service"
    }
  },
  {
    "slug": "what-are-niche-edits",
    "image": "/blog/niche-edit-before-after-insertion.webp",
    "imageAlt": "Before and after mock-up of a published article showing a niche edit link inserted into an existing paragraph",
    "title": "What Are Niche Edits? How Link Insertions Work in Practice",
    "seoTitle": "What Are Niche Edits? Link Insertions Explained",
    "metaDescription": "A niche edit places your link inside an article already published and ranking. Learn how link insertions work, what makes a good one, and the risks to avoid.",
    "excerpt": "A niche edit inserts your link into an article that already exists and already ranks. Here is how it works, when it beats a guest post, and what to check first.",
    "category": "Link Building",
    "keyword": "what are niche edits",
    "publishDate": "2026-11-24",
    "updatedDate": "2026-12-13",
    "readingMinutes": 7,
    "intro": [
      "A niche edit, also called a link insertion, is a link placed inside an article that is already published, already indexed and often already ranking. Instead of commissioning a new article, the site owner edits an existing page, usually by adjusting a sentence or adding one, so your link joins content that search engines have already assessed.",
      "After seven years placing both guest posts and niche edits, I use niche edits when a client has a strong page sitting just short of the positions it wants. They are faster than guest posts and [often cheaper](/blog/how-much-does-link-building-cost), because there is nothing new to write. The trade off is control: you inherit someone else's context, so checking the page matters more than checking the price."
    ],
    "keyTakeaways": [
      "A niche edit inserts your link into an existing article rather than creating a new one.",
      "They work best for pushing a specific page that is already close to ranking.",
      "The value comes from the page itself: its relevance, history and real readers.",
      "You control less of the surrounding text, so inspect the page before paying.",
      "Both niche edits and guest posts are paid links, so relevance and quality decide the risk."
    ],
    "sections": [
      {
        "heading": "How a niche edit is arranged",
        "paragraphs": [
          "The process starts with finding pages, not sites. The outreach targets articles that already cover your topic: a guide, a comparison, a roundup or a resource page that is already indexed and, ideally, already ranking for searches your customers make. The pitch is simple: your page adds something genuinely useful to their article, and a link would help their readers. You can browse [publisher sites that accept placements](/websites) to see the kind of hosts involved, with 15,000+ vetted sites listed.",
          "If the owner agrees, they adjust a relevant sentence or add one, and your link goes live inside the existing content. You then check the live page yourself: the link works, the anchor text is natural, and the sentence reads properly in context. Record the URL, the anchor text and the date, because every placement you buy should be traceable later."
        ]
      },
      {
        "heading": "Why existing pages carry value",
        "paragraphs": [
          "A new guest post starts from nothing. It must be written, published, crawled and assessed before it can support your page, and that takes time. An existing article already has history behind it. It has been crawled, it may already rank, and it may already receive readers who trust the site. Your link joins that existing value instead of waiting for a new page to earn it.",
          "That is also why the page itself matters so much. A niche edit on a genuine, well maintained guide is a strong placement. The same link on a forgotten page that nobody reads, or a page stuffed with unrelated outbound links, carries little value and adds risk. The format is not the asset. The page is."
        ]
      },
      {
        "bullets": [
          "The page is genuinely relevant to your product or service.",
          "The article is real, well written and still maintained by its owner.",
          "Your link fits a sentence a reader would find useful, not a forced insertion.",
          "The anchor text is branded or natural, not a commercial keyword repeated everywhere.",
          "The page links out sparingly, to sources a reader would expect."
        ],
        "heading": "What makes a good niche edit",
        "paragraphs": [
          "Judge the page the way a reader would. Would someone landing on it find it useful? Does the article read like it was written for a person, or assembled around outbound links? Is your link placed where a reader would naturally want more detail, or dropped into a paragraph that has nothing to do with your page? Those checks reveal more than any single metric.",
          "Also check that the page is still alive. A guide last updated years ago, on a site that no longer publishes, is a weaker home than a page its owner still looks after. Freshness is not the deciding factor, but a maintained page is more likely to keep its rankings, its readers and your link."
        ]
      },
      {
        "heading": "The risks, stated plainly",
        "paragraphs": [
          "Niche edits are paid links, and [Google's spam policies](https://developers.google.com/search/docs/essentials/spam-policies) are clear that buying links to manipulate rankings counts as link spam. Anyone who tells you the format is completely safe is selling you something. The practical question is whether the placement would still make editorial sense if rankings did not exist: a relevant link, on a genuine page, that helps the reader.",
          "The worst placements share the same signs. Insertions into hacked sites, irrelevant articles, or pages already stuffed with unrelated outbound links are the ones that cause trouble. So are sudden bursts of identical anchor text across many pages. Keep [anchor text](/blog/what-is-anchor-text) mostly branded or natural, link to pages that genuinely help the reader of the host article, and build at a pace that matches the growth of your site."
        ]
      },
      {
        "heading": "Niche edits vs guest posts",
        "paragraphs": [
          "Neither format wins outright. A guest post gives you a new article, control over the context, and a fresh referring domain, but it costs more and takes weeks. A niche edit is faster and usually cheaper, and it places your link inside a page with history, but you control far less of the text around it. The choice depends on what your site needs next.",
          "If your site is new, or the page you want to rank has thin content and no links yet, [guest posts build the base](/blog/guest-posts-vs-niche-edits). If you already have solid pages sitting just outside the positions you want, niche edits are often the smarter spend. Most mature campaigns end up using both: guest posts to widen the base, niche edits to push the specific pages that are close. That mix is how our [link building service](/link-building) plans placements, and insertions on their own are covered by our [niche edits service](/niche-edits)."
        ]
      }
    ],
    "faqs": [
      {
        "a": "No. An older page that is indexed, relevant and still maintained can be an excellent home for a link, because it has history and often rankings behind it. What matters is whether the page is real, whether it fits your topic, and whether its owner still looks after it.",
        "q": "Do niche edits pass less value because the page is older?"
      },
      {
        "a": "There is no standard price. It depends on the authority of the site, whether it has genuine traffic, how commercial your niche is, and how selective the editor is. Judge each placement on the page itself, and be cautious of bulk offers that promise many insertions for very little money. For a benchmark, [Ahrefs’ outreach study](https://ahrefs.com/blog/buy-backlinks/) found paid niche edits averaged $361.44 across 450 sites in nine competitive niches.",
        "q": "How much should a niche edit cost?"
      },
      {
        "a": "Yes. The site owner controls the page, so they can edit or remove the link at any time. That is why you should check the placement is live after payment, keep a record of it, and agree in advance what happens if it disappears. A provider that replaces lost placements is worth more than one that does not.",
        "q": "Can a niche edit link be removed later?"
      },
      {
        "a": "[Google's spam policies](https://developers.google.com/search/docs/essentials/spam-policies) cover paid links bought to manipulate rankings, whatever the format. A relevant link on a genuine page, placed where it helps the reader, is a very different proposition from a bulk insertion into unrelated pages. Relevance, editorial quality and [honest disclosure](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links) are what separate the two.",
        "q": "Are niche edits allowed by Google?"
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: Spam policies for Google web search",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search Central: Qualify your outbound links to Google",
        "url": "https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links"
      },
      {
        "label": "Google Search Central: How to make your links crawlable",
        "url": "https://developers.google.com/search/docs/crawling-indexing/links-crawlable"
      },
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Ahrefs: Should you buy backlinks? Niche edit and guest post cost study",
        "url": "https://ahrefs.com/blog/buy-backlinks/"
      }
    ],
    "relatedService": {
      "href": "/link-building",
      "label": "See our link building service"
    }
  },
  {
    "slug": "link-building-for-ecommerce",
    "image": "/blog/ecommerce-link-building-steps.webp",
    "imageAlt": "Step by step path from an online shop to traffic growth, connected by backlinks",
    "title": "Link Building for Ecommerce: A Step-by-Step Plan for a New Store",
    "seoTitle": "Link Building for Ecommerce: Step-by-Step Plan",
    "metaDescription": "Link building for ecommerce works best as a sequence: free supplier links first, then niche edits, guest posts and content worth citing. Here is the plan.",
    "excerpt": "A new store should build links in a set order: free supplier links, niche edits, guest posts, then content that earns links. Here is the plan, step by step.",
    "category": "Ecommerce SEO",
    "keyword": "link building for ecommerce",
    "publishDate": "2026-11-25",
    "updatedDate": "2026-12-21",
    "readingMinutes": 7,
    "intro": [
      "Link building for ecommerce works best as a sequence: first claim the free links from suppliers, brands and partners, then place [niche edits](/blog/what-are-niche-edits) inside the buying guides your customers already read, then add [guest posts on niche blogs](/blog/link-building-strategies-for-ecommerce), and finally publish content on your own store that earns links by itself. Done in that order, a modest budget reaches the pages that make the money. Done out of order, the same budget disappears.",
      "I have run this sequence for stores of every size over seven years, and the order matters more than the spend. A new store that buys guest posts before claiming its supplier links is paying for links it could have had for the price of a polite email. A store that skips content and buys only placements has nothing for other sites to cite. This is the plan I would follow for a new store, step by step. This page covers only that process, in order: the wider tactics menu sits in the strategies guide linked above, and choosing a provider is covered in our guide to [link building services for an ecommerce website](/blog/link-building-services-for-ecommerce-website)."
    ],
    "keyTakeaways": [
      "Claim free supplier, brand and partner links before spending anything.",
      "Point most links at category pages, because they match how shoppers search.",
      "Niche edits in buying guides give the fastest return for a specific page.",
      "Guest posts belong on niche blogs your customers read, not on general sites.",
      "Publish useful content on your own store so links can be earned, not only bought."
    ],
    "sections": [
      {
        "bullets": [
          "Ask every brand you stock for a link from its stockist or where-to-buy page.",
          "Complete the partner, supplier and directory profiles that are missing your website link.",
          "Turn offline relationships, sponsorships and local events into online mentions where it feels natural."
        ],
        "heading": "Step 1: claim the links you have already earned",
        "paragraphs": [
          "Before spending anything, list every business relationship your store already has. The brands and manufacturers whose products you stock usually maintain stockist or where-to-buy pages, and many will add your link if you simply ask and make it easy for them. Suppliers, distributors, fulfilment partners, local business groups and even the software your store runs on all belong on the same list.",
          "These links are rarely glamorous, but they are relevant, they are free, and they come from real businesses with real websites. They also tend to be the links competitors forget to claim. One morning of polite emails here can produce more durable value than a month of cold outreach to strangers. [Ahrefs' ecommerce link building tactics guide](https://ahrefs.com/blog/ecommerce-link-building/) makes the same point about stockist and where-to-buy pages: if you stock third-party products, check whether those brands list stockists and pitch for inclusion."
        ]
      },
      {
        "heading": "Step 2: fix the pages your links will point to",
        "paragraphs": [
          "A link is only as useful as the page it lands on. Before buying placements, make sure your category pages deserve them: clear titles, useful introductory content, filters that work, genuine reviews, and [internal links](/blog/internal-linking-strategy) that connect categories to the products beneath them. A thin category page with no content gives Google little reason to rank it, however many links point at it.",
          "Check the basics as well. Every category page should load quickly, work properly on a phone, and answer the questions shoppers ask before they buy. If a page would not convince a visitor, it will not convince a search engine either. Fixing the page first means every link you build afterwards lands on something worth ranking. [Google's ecommerce site structure guidance](https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure) recommends linking from menus to category pages, from categories to sub-categories, and from there to all product pages, so Google can follow the structure."
        ]
      },
      {
        "heading": "Step 3: buy niche edits in the guides shoppers read",
        "paragraphs": [
          "Every niche has buying guides, comparison pages and roundups that already rank for the searches your customers make before they spend money. If your product or store is a genuine fit for one of those pages, a niche edit, where the owner inserts your link into the existing content, is often the most cost-effective paid placement a small store can buy.",
          "The page already exists, it already ranks, and it is already read by people comparing options, which is precisely the audience you want. Keep the bar strict: the guide must be genuine, your product must honestly belong in it, and the link should point to the most useful page on your store, usually the category or product page the guide is actually discussing."
        ]
      },
      {
        "heading": "Step 4: add guest posts on niche blogs",
        "paragraphs": [
          "Guest posts still work for ecommerce when the host site is right. A well written article on a respected blog in your niche, read by the people who buy what you sell, is worth more than a pile of posts on general sites that publish any topic for a fee. You are buying relevance and audience, not just a link.",
          "Pitch topics that genuinely help the blog's readers and suit your experience: care guides, buying advice, honest comparisons, common mistakes to avoid. Write the article properly, link naturally to a helpful page on your store rather than forcing a product link into every paragraph, and treat each placement as a small piece of publishing rather than a transaction to rush through. One or two a month, done well, beats a burst of weak posts."
        ]
      },
      {
        "heading": "Step 5: publish content worth citing",
        "paragraphs": [
          "Links become far easier to earn when your store contains something linkable beyond product pages. Buying guides built on the questions your customers genuinely ask, sizing and care resources, comparison pages and original observations drawn from your own sales and returns all give bloggers, journalists and guide writers a reason to cite you instead of a bigger competitor.",
          "This route is slower than buying placements, so it should run alongside them rather than instead of them. The payoff compounds: the same content that earns links also answers pre-purchase questions, which helps conversion when the traffic arrives. Keep those pages clear and well structured, with sensible [structured data](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data), so search engines can understand them and surface them properly. Then measure quarterly, and let the results decide where the next links go.",
          "Put together, this is what good [ecommerce link building](/link-building) actually looks like in practice: free supplier links first, then carefully chosen niche edits and guest posts on sites your customers read, supported by content on your own store that other sites want to cite. Each step feeds the next, so the authority you build lands on the category and product pages that drive sales. If you would rather hand the whole store to one team, our [complete ecommerce management service](/services/complete-ecommerce-management) covers SEO, content, links and day to day management together."
        ]
      }
    ],
    "faqs": [
      {
        "a": "Links influence rankings first and sales second, so expect a lag between the two. New placements typically take weeks to show up in rankings, and those rankings then have to meet real search demand. Judge a campaign over a quarter rather than a fortnight, and watch category rankings and organic revenue instead of counting links.",
        "q": "How long before link building affects sales?"
      },
      {
        "a": "There is no fixed number, and anyone who gives you one is guessing. A steady, small number of relevant placements each month, matched to your content and traffic growth, looks natural because it is natural. Relevance and consistency matter far more than hitting a monthly quota. That pace also keeps you clear of [Google's spam policies](https://developers.google.com/search/docs/essentials/spam-policies), which treat links built mainly to manipulate rankings as spam.",
        "q": "How many links should a new store build each month?"
      },
      {
        "a": "Mostly, no. Category pages and guides match how shoppers search, and they pass value down to the products beneath them. The homepage earns brand links naturally through directories, partnerships and press. Point deliberate link building at the pages that need to rank.",
        "q": "Should I build links to the homepage?"
      },
      {
        "a": "Look wider. Supplier and manufacturer links, trade press, local press, product roundups, resource pages and comparison sites all work. A store in a quiet niche can also earn links by publishing the guide its market is missing, then letting other sites find it. Fewer options means stricter quality, not a reason to buy weak placements.",
        "q": "What if my niche has very few blogs?"
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Google Search Central: Spam policies for Google web search",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search Central: Introduction to structured data",
        "url": "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data"
      },
      {
        "label": "Google Search Central: How to make your links crawlable",
        "url": "https://developers.google.com/search/docs/crawling-indexing/links-crawlable"
      },
      {
        "label": "Google Search Central: Help Google understand your ecommerce website structure",
        "url": "https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure"
      },
      {
        "label": "Ahrefs: 5 Simple E-commerce Link Building Tactics",
        "url": "https://ahrefs.com/blog/ecommerce-link-building/"
      }
    ],
    "relatedService": {
      "href": "/services/complete-ecommerce-management",
      "label": "See our ecommerce service"
    }
  },
  {
    "slug": "guest-post-outreach-email-template",
    "image": "/blog/guest-post-outreach-email-workflow.webp",
    "imageAlt": "Guest post outreach email workflow showing a pitch sent to a publisher and an approved reply",
    "title": "Guest Post Outreach Email Template: One That Gets Replies",
    "seoTitle": "Guest Post Outreach Email Template That Gets Replies",
    "metaDescription": "A guest post outreach email that gets replies is short, specific and written for one editor. Copy the template and learn the mistakes that kill replies.",
    "excerpt": "Most outreach fails because it is generic. This template is short, specific and written for one editor, with the mistakes that send pitches to the bin.",
    "category": "Guest Posting",
    "keyword": "guest post outreach email template",
    "publishDate": "2026-11-26",
    "updatedDate": "2026-12-12",
    "readingMinutes": 7,
    "intro": [
      "A guest post outreach email that gets replies is short, specific and written for one editor. It names the site, names a topic their readers would actually want, shows you have read the site, and asks for one clear next step. Most outreach fails because it does the opposite: a generic subject line, a template body, and a pitch that could have been sent to a thousand sites. That pattern matches [Backlinko and Pitchbox's analysis of 12 million outreach emails](https://backlinko.com/email-outreach-study), where only 8.5% received a response and personalised message bodies got 32.7% more replies than non-personalised ones.",
      "I have sent and received outreach for seven years, and the emails I answer share the same shape. They respect the editor's time, they prove the sender knows the site, and they make the next step easy. This guide gives you that shape as a template you can copy, plus the mistakes that send most pitches straight to the bin."
    ],
    "keyTakeaways": [
      "Personalise the first two lines: the site, a recent article, and why your topic fits their readers.",
      "Pitch a topic, not a link: editors accept ideas, not requests for placement.",
      "Keep it under 150 words and ask for one clear next step.",
      "Follow up once, a week later, with something new to add.",
      "Track every reply so you never pitch the same editor twice with the same idea."
    ],
    "sections": [
      {
        "bullets": [
          "Subject: Guest post idea for [Site Name]: [Your Topic]",
          "Hi [Name], I enjoyed your recent article on [Article Topic], especially [One Specific Point].",
          "I write about [Your Niche] and I would like to contribute a piece on [Your Topic], covering [Two or Three Points] for your readers.",
          "I have written for [One Relevant Site, if true] and I can send a draft by [Date].",
          "Would you like me to send a short outline first? Thanks, [Your Name]"
        ],
        "heading": "The template",
        "paragraphs": [
          "Copy this shape and fill in the brackets for each site. Do not send it unchanged to a list. The personalisation is the point, and an editor can tell within two lines whether you have read their site or only their contact page.",
          "That is the whole email. It names the site, proves you read it, pitches one clear topic, shows a little credibility without boasting, and asks for one small next step. An editor can answer it in a minute, which is exactly why it gets answered. If you would rather not run outreach yourself, our [guest post service](/guest-posts) pitches editors for you, and you can browse 15,000+ [publisher sites that accept guest posts](/websites) before you choose where to pitch."
        ],
        "image": "/blog/guest-post-outreach-email-example.webp",
        "imageAlt": "Mock-up of a short guest post outreach email naming the site, a recent article, one topic and a request to send an outline",
        "imageCaption": "Illustration: the template from this guide as a filled-in email. Rendered mock-up, not a screenshot of a real email, so no editor or publisher is shown."
      },
      {
        "heading": "Why each part works",
        "paragraphs": [
          "The subject line does two jobs: it says [guest post](/blog/what-is-a-guest-post), so the editor knows what the email is, and it names a topic, so they can judge it without opening anything else. The opening line proves you have read the site, which separates you from the bulk pitches that open with praise for a site the sender has never visited. One specific detail from a real article is worth more than a paragraph of flattery.",
          "The pitch itself is a topic, not a link. Editors accept ideas for their readers, not requests for placement on their site. The credibility line is short and honest: [one relevant publication](/blog/how-to-write-a-guest-post) if you have one, and nothing invented if you do not. The close asks for an outline, not a yes to the whole article, because a small step is easier to agree to than a large one."
        ]
      },
      {
        "bullets": [
          "Guest post idea for [Site Name]: [Your Topic]",
          "A [Topic] guide your readers asked about?",
          "Contribution idea: [Specific Angle] for [Site Name]",
          "Quick question about a guest post on [Topic]"
        ],
        "heading": "Subject lines that get opened",
        "paragraphs": [
          "Good subject lines are specific, honest and short. They name the site or the topic, and they say what the email is. Avoid anything that hides the purpose, such as a vague question or a subject line that pretends to be a reply to an earlier thread. Editors deal with enough misleading email already, and a trick subject line is a fast way to lose trust before the email is even read.",
          "Test subject lines in small batches and keep a note of what earns replies. A change of a few words can make a real difference, but the subject line cannot rescue a generic body. The two work together: the subject earns the open, and the first two lines earn the reply. In the same [Backlinko and Pitchbox study](https://backlinko.com/email-outreach-study), personalised subject lines boosted response rates by 30.5%."
        ]
      },
      {
        "bullets": [
          "A generic greeting with no mention of the site or its content.",
          "Pitching a link instead of a topic, in the first email.",
          "An email so long the editor has to scroll to find the point.",
          "Several asks at once: a link, a rate, a deadline and a call.",
          "Following up the next day, or following up four times."
        ],
        "heading": "The mistakes that kill replies",
        "paragraphs": [
          "Most outreach fails for simple reasons. The sender never names the site, so the editor assumes the email went to hundreds of people. The pitch is a link request dressed as a topic. The email is long enough to need scrolling. Or the sender follows up too soon, too often, or with nothing new to say. Each of those is easy to fix, and each fix raises the reply rate more than any clever trick.",
          "The other common mistake is pitching the wrong site entirely. A topic that fits your business does not always fit their readers. Read the site's recent articles, check who they write for, and only pitch where your topic genuinely belongs. A polite no from the right site is better than a placement on a site nobody in your market reads."
        ]
      },
      {
        "heading": "Follow up once, and track everything",
        "paragraphs": [
          "If there is no reply after a week, send one short follow up. Add something new: a different angle, a recent article of theirs you liked, or a note that the outline is ready. Keep it to three or four lines and make it easy to answer. Then stop. Repeated follow ups do not wear an editor down. They teach the editor to ignore you. One follow up is still worth sending: the [Backlinko and Pitchbox data](https://backlinko.com/email-outreach-study) found a single additional follow up boosted replies by 65.8%.",
          "Track every email in a simple sheet: the site, the editor, the topic pitched, the date sent, the reply, and the outcome. That record stops you pitching the same editor twice with the same idea, which is one of the fastest ways to burn a relationship. It also shows you, over time, which topics and subject lines actually earn replies, so each batch gets a little better than the last."
        ]
      }
    ],
    "faqs": [
      {
        "a": "Under 150 words is a good target. An editor should be able to read it in under a minute and answer it in the same time. If your pitch needs more space, the topic is probably too broad, or you are explaining too much before the editor has shown interest.",
        "q": "How long should an outreach email be?"
      },
      {
        "a": "No. Pitch the topic first and discuss the link once the idea is accepted. Editors accept ideas for their readers, not requests for placement. Raising the link too early changes the conversation from publishing to selling, and most editors will end it there.",
        "q": "Should I mention the link in the first email?"
      },
      {
        "a": "Small batches, properly personalised, beat large blasts. Twenty thoughtful emails will usually earn more replies than two hundred generic ones, and they will not damage your reputation with editors you may want to work with again. Personalisation takes time, so treat outreach as a weekly habit, not a one day campaign.",
        "q": "How many sites should I email at once?"
      },
      {
        "a": "Check the pitch before blaming the inbox. Read the sites again: does your topic genuinely fit their readers? Is the subject line specific? Does the first line prove you read the site? A low reply rate usually means the pitch, the targeting or both. Fix those first, then test a new subject line on the next batch. Also check deliverability: [Google's email sender guidelines](https://support.google.com/mail/answer/81126) say senders to Gmail should set up SPF or DKIM authentication and keep spam rates reported in Postmaster Tools below 0.3%.",
        "q": "What if nobody replies?"
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Google Search Central: Spam policies for Google web search",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search Central: Qualify your outbound links to Google",
        "url": "https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links"
      },
      {
        "label": "Google Search Central: How to make your links crawlable",
        "url": "https://developers.google.com/search/docs/crawling-indexing/links-crawlable"
      },
      {
        "label": "Backlinko and Pitchbox: We Analyzed 12 Million Outreach Emails",
        "url": "https://backlinko.com/email-outreach-study"
      },
      {
        "label": "Google: Email sender guidelines (Gmail Help)",
        "url": "https://support.google.com/mail/answer/81126"
      }
    ],
    "relatedService": {
      "href": "/guest-posts",
      "label": "See our guest post service"
    }
  },
  {
    "slug": "what-is-a-good-domain-rating",
    "image": "/blog/domain-rating-bands-logarithmic-scale.webp",
    "imageAlt": "Domain Rating bands from below 20 to above 60 on a logarithmic 0 to 100 scale, showing each step up gets harder",
    "title": "What Is a Good Domain Rating? How to Read DR Honestly",
    "seoTitle": "What Is a Good Domain Rating? How to Read DR",
    "metaDescription": "Domain Rating measures a site's backlink strength on a 0 to 100 scale. Learn what counts as a good score, what DR cannot tell you, and how to read it.",
    "excerpt": "A good Domain Rating is one that is strong compared with the sites you actually compete against. This guide explains how to read DR honestly, without chasing a magic number.",
    "category": "SEO",
    "keyword": "what is a good domain rating",
    "publishDate": "2026-11-27",
    "updatedDate": "2026-12-14",
    "readingMinutes": 6,
    "intro": [
      "A good Domain Rating is one that is strong compared with the sites you actually compete against, not a magic number on its own. Domain Rating, usually shortened to DR, is [Ahrefs' score from 0 to 100](https://ahrefs.com/blog/domain-rating/) for the strength of a website's backlink profile. A site in the 50s or above has generally built a solid base of links. Most small sites sit far lower, and that is perfectly normal.",
      "I have worked in SEO for seven years, and the honest answer I give clients is that DR is a useful shorthand, not a verdict. Google does not use Domain Rating as a ranking factor, and a high score never buys a place at the top. What matters is the quality and relevance of the links behind the number, and whether your pages deserve to rank for the searches you care about. This guide explains how to read DR sensibly and how to improve it without cutting corners."
    ],
    "keyTakeaways": [
      "Domain Rating is Ahrefs' 0 to 100 score for backlink strength. It is not a Google ranking factor.",
      "A good DR is relative. Compare your site with the pages ranking for your target searches.",
      "Higher DR usually comes from links on strong, relevant sites, not from many weak or irrelevant links.",
      "DR says nothing about content quality, topical relevance, or whether a page matches what the searcher wants.",
      "Treat a sudden DR jump as a warning sign. Check the new links before celebrating."
    ],
    "sections": [
      {
        "heading": "What Domain Rating actually measures",
        "paragraphs": [
          "Domain Rating looks at the links pointing to a website and scores the overall strength of that profile from 0 to 100. Ahrefs bases it on how many unique websites link to you, and on the strength of their own profiles. A link from a strong site counts for more than one from a site with almost no links of its own. [The scale is logarithmic](https://ahrefs.com/blog/domain-rating/), which means each step upward gets harder as the score rises. Moving from 10 to 20 is far easier than moving from 70 to 80.",
          "It helps to remember what DR leaves out. It does not measure content quality, page relevance, or how well your site performs technically. Two sites can share the same DR yet behave very differently in search, because the score describes only one part of the picture. I use it to compare the link strength of competing sites, then I look at the actual pages and links before drawing a conclusion. Moz's Domain Authority is a different score again: [Moz's Domain Authority guide](https://moz.com/learn/seo/domain-authority) describes DA as its own 1 to 100 prediction of how likely a site is to rank, so a DA and a DR with the same number are not interchangeable."
        ]
      },
      {
        "heading": "What counts as a good Domain Rating",
        "paragraphs": [
          "The honest answer is that it depends on your niche and your competition. A small local business may do well with a modest score, because the sites it competes with are also small. A national publisher in a competitive market needs a much stronger profile to keep up. Before judging your own number, list the sites on page one for your five most important searches and compare their DR with yours. That gap, not a fixed target, is what matters. Our guide to [how many backlinks you need to rank](/blog/how-many-backlinks-do-i-need-to-rank) explains why referring domains matter more than a raw link count.",
          "As a rough guide, these are the bands I see most often in client work. They describe typical sites, not targets to hit, and a lower score never means your site cannot rank."
        ],
        "bullets": [
          "Below 20: new sites and small businesses just starting to earn links.",
          "20 to 40: growing sites earning a steady flow of relevant links.",
          "40 to 60: established sites that can compete in moderately competitive searches.",
          "Above 60: strong, well known sites linked by a wide range of respected sources."
        ]
      },
      {
        "heading": "Why a high DR does not buy rankings",
        "paragraphs": [
          "Google ranks pages, not whole websites, and weighs far more than link strength. A page with a high DR behind it can still lose to a lower DR rival whose page answers the search better, loads faster, or matches the intent behind the query more closely. I see this often in [client audits](/blog/seo-audit-checklist): a strong domain with thin service pages loses to a smaller site with a genuinely helpful guide.",
          "DR also says nothing about whether links are relevant. A link from a respected site in your industry supports your authority. A link from an unrelated site carries less weight, even if it lifts your DR. That is why chasing the number leads people astray. The goal is links that make sense for your business, from sites your customers would recognise, not the highest score you can buy or trade for."
        ]
      },
      {
        "heading": "How to improve your Domain Rating honestly",
        "paragraphs": [
          "DR rises when other websites link to you, so the work is about earning those links. Start by publishing content with a clear purpose: a useful guide, a comparison, a free tool, or original research from your own experience. Then tell the right people it exists. Outreach to sites that have linked to similar content before works far better than sending one email to thousands of strangers.",
          "[Guest posting](/blog/what-is-a-guest-post) on relevant sites, [digital PR](/blog/digital-pr-campaigns) around genuine news or data, and offering your page as a [replacement for broken links](/blog/broken-link-building) elsewhere are all legitimate routes. Each one takes time, and results build gradually rather than overnight. Avoid any service that promises a fast DR increase, because that usually means links bought in bulk from sites built only to sell them. That honest, link-by-link approach is how our [SEO service](/services/seo) works."
        ],
        "bullets": [
          "Publish one genuinely useful resource other sites would want to reference.",
          "Pitch guest posts to relevant sites your customers read, not to any site that accepts them.",
          "Build relationships with journalists and bloggers in your niche before you need a link.",
          "Check new links regularly. Disavow only when there is a clear manual action or link scheme."
        ]
      },
      {
        "heading": "Common mistakes when reading DR",
        "paragraphs": [
          "The most common mistake is comparing your DR with sites in a different world. A local plumber does not need the DR of a national newspaper, and a new blog does not need the DR of a ten year old authority. The comparison only helps when the sites serve the same audience and chase the same searches. The second mistake is treating DR as a target instead of a byproduct. When the score becomes the goal, people buy links and trade placements that add nothing for their customers.",
          "The third mistake is panicking over small changes. DR moves as Ahrefs updates its data and as linking sites gain or lose links. A drop of a few points is usually noise, not a penalty. Check the underlying links before reacting. If the links you lost were weak or irrelevant, the change means little. If you lost a strong, relevant link, earn a replacement instead of chasing the number back with quick purchases."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Is Domain Rating a Google ranking factor?",
        "a": "No. Domain Rating is a metric created by Ahrefs, and Google has no equivalent score that it uses in ranking. Google weighs the quality and relevance of links to a page, alongside content, intent and technical factors. DR can help you compare sites quickly, but Google does not measure or reward it directly."
      },
      {
        "q": "What is a good DR for a new website?",
        "a": "For a new website, any steady upward movement is a good sign, since a new site starts at zero. What matters more is where your links come from. A handful of links from relevant, respected sites in your niche beats dozens from unrelated directories and low quality blogs."
      },
      {
        "q": "Can I raise my Domain Rating quickly?",
        "a": "Not honestly. DR grows as you earn links from strong websites, which takes time. Services that promise a fast rise usually buy links in bulk from networks built to sell them, which risks a manual action under [Google's spam policies](https://developers.google.com/search/docs/essentials/spam-policies) and rarely helps rankings. Steady, relevant link building is slower, but it lasts."
      },
      {
        "q": "Should I check DR before accepting a guest post?",
        "a": "It is one useful check, but do not let it decide for you. Look at its real traffic, whether it publishes content your audience would read, and whether its posts link out to sensible sources. A modest DR site with a real audience is often a better placement than a high DR site that publishes anything for a fee."
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: Spam policies",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search Central: Link spam",
        "url": "https://support.google.com/webmasters/answer/9044175"
      },
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Google Search Central: How to make your links crawlable",
        "url": "https://developers.google.com/search/docs/crawling-indexing/links-crawlable"
      },
      {
        "label": "Ahrefs: Domain Rating: What It Is and What It Is Good For",
        "url": "https://ahrefs.com/blog/domain-rating/"
      },
      {
        "label": "Moz: Domain Authority",
        "url": "https://moz.com/learn/seo/domain-authority"
      }
    ],
    "relatedService": {
      "href": "/services/seo",
      "label": "See our SEO service"
    }
  },
  {
    "slug": "how-to-build-backlinks",
    "image": "/blog/how-to-build-backlinks-steps.webp",
    "imageAlt": "Chain link blocks being stacked into rising steps, representing how to build backlinks",
    "title": "How to Build Backlinks in 2026: A Practical Guide for Small Sites",
    "seoTitle": "How to Build Backlinks in 2026: Practical Guide",
    "metaDescription": "Learn how to build backlinks for a small site in 2026: create pages worth linking to, earn guest posts and press mentions, and track what actually works.",
    "excerpt": "To build backlinks in 2026, publish pages worth linking to, then earn links through outreach, guest posting and digital PR. This guide covers the practical steps in order.",
    "category": "Link Building",
    "keyword": "how to build backlinks",
    "publishDate": "2026-11-28",
    "updatedDate": "2026-12-21",
    "readingMinutes": 7,
    "intro": [
      "To build backlinks in 2026, publish pages that are genuinely worth linking to, then earn links through outreach, guest posting and digital PR. That is the whole method in one sentence. The links that move a small site forward come from real websites that referenced your content because it helped their readers, not from directories, link farms or paid placements dressed up as editorial.",
      "I have built links for seven years, and the approach that works has barely changed, even as search results have added AI answers. Small sites win by being specific, useful and persistent. This guide covers the steps in order: the pages to build first, how to find the right opportunities, the outreach that gets replies, and the checks that show whether the work is paying off."
    ],
    "keyTakeaways": [
      "Build link worthy pages first. Outreach only works when there is something worth linking to.",
      "Target websites that serve your audience and have linked to similar content before.",
      "Personal outreach beats bulk email. Short, specific and honest messages get the replies.",
      "Guest posting and digital PR work when the content is genuinely useful, not when it is written only for the link.",
      "Track referring domains and rankings over months. Link building is slow, steady work."
    ],
    "sections": [
      {
        "heading": "Build pages worth linking to first",
        "paragraphs": [
          "Before sending a single outreach email, ask whether the page you want links to deserves one. The pages that attract links naturally are [useful resources](https://ahrefs.com/blog/link-building/): a detailed guide, a comparison, a free template, a checklist, or a study based on your own data. A thin service page rarely earns links, because there is nothing in it for the linking site or its readers. Spend your first effort on one or two strong resources rather than ten average pages.",
          "Make the page [easy to link to](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) as well. Give it a clear title, a direct answer near the top, and headings a writer can quote. Add a simple chart or example where it helps, and keep the page updated so it stays worth referencing. I often find one strong resource earns more links over a year than a dozen rushed posts, because writers return to the page they trust."
        ]
      },
      {
        "heading": "Find link opportunities that fit your niche",
        "paragraphs": [
          "Once you have a page worth linking to, look for websites that already link to similar content. Search for your topic and note which sites appear in the results and reference lists of the best articles. Those sites have shown they link out, and they care about the subject. You can also look at where your competitors get their links, then ask which of those sites would find your resource useful too.",
          "Keep the list small and relevant. Twenty well matched prospects are worth more than two hundred random ones. For each site, note who writes about your topic, a recent article they published, and the page where your resource would fit. That detail is what turns a cold email into a useful suggestion. If you would rather skip the outreach, you can browse [14,000+ publisher sites](/websites) by niche, DR and price and order a placement directly."
        ],
        "bullets": [
          "Search your topic and list the sites that link out to guides like yours.",
          "Check competitor backlinks and shortlist the relevant sites, not the whole list.",
          "Look for resource pages, roundups and guides that already link to several sources.",
          "Skip sites that exist only to sell links or publish on every topic under the sun."
        ]
      },
      {
        "heading": "Write outreach that gets replies",
        "paragraphs": [
          "Good outreach is short, specific and honest. Introduce yourself in one line, say exactly which page of theirs you read, and explain in one sentence why your resource helps their readers. Then ask plainly whether they would consider linking to it. Most outreach I receive fails at the first step, because it is clearly a template sent to a thousand people and says nothing about my site.",
          "Follow up once, a week or so later, with a brief reminder. After that, move on. Chasing the same person repeatedly burns the relationship and wastes time you could spend finding a better match. Keep a simple record of who you contacted and what they said, so you never email the same person twice about the same page. Over time you will learn which angles get replies in your niche, and your hit rate will improve."
        ]
      },
      {
        "heading": "Use guest posting and digital PR carefully",
        "paragraphs": [
          "Guest posting still works when the article is genuinely useful to the host site's readers. Choose sites your customers already read, pitch a topic that fits their audience, and write the best version of that article you can. The link should sit naturally inside content that earns its place. And not every link counts the same. Learn the difference between [dofollow and nofollow links](/blog/dofollow-vs-nofollow-links) before you judge a placement. A guest post written only to place a link, on a site that accepts anything, helps nobody and can look like a link scheme to Google. Before paying for any placement, run the checks in our guide to [spotting a PBN before you buy a link](/blog/how-to-spot-a-pbn), because a network site can look convincing at first glance.",
          "Digital PR follows the same rule. A survey, a small study, or a genuinely interesting opinion can earn coverage and links from journalists and bloggers, but only when the story is real. Do not invent data or exaggerate a finding to make it newsworthy. One honest piece of research picked up by three publications beats a dozen press releases nobody reads."
        ],
        "bullets": [
          "Pitch guest posts only to sites your customers read and trust.",
          "Write the article for the host site's readers, not for the link alone.",
          "Base digital PR on real data or a real opinion you can stand behind.",
          "Avoid any service that sells guest posts in bulk on unrelated sites."
        ]
      },
      {
        "heading": "Track results and keep building",
        "paragraphs": [
          "[Link building](/link-building) rewards patience, so track the right numbers. Watch your referring domains, the pages that gain links, and your rankings for the searches that matter to your business. Do not judge a campaign after two weeks. Links take time to be discovered and counted, and rankings move slowly as your profile grows. I review progress monthly and compare it with the previous quarter, not last week.",
          "When a tactic works, repeat it. When an angle gets no replies after a fair test, change the angle before blaming the whole approach. Keep your best resource pages updated, because a link to an outdated page is a wasted opportunity. Small sites do not need hundreds of links to compete. They need a steady flow of relevant ones, earned month after month, from websites that matter in their niche."
        ]
      }
    ],
    "faqs": [
      {
        "q": "How long does it take to build backlinks?",
        "a": "Expect months, not days. A new resource usually needs a few weeks to be discovered and linked to, and rankings respond gradually as your profile grows. In client work I judge a link building campaign over a full quarter, looking at referring domains gained and movement for target searches, rather than expecting instant results."
      },
      {
        "q": "How many backlinks does a small site need?",
        "a": "There is no fixed number. It depends on your niche and on who already ranks for your target searches. Compare your referring domains with the sites on page one, then aim to close the gap steadily with relevant links. A small site can compete with a modest number of good links when its content matches search intent better than the competition."
      },
      {
        "q": "Should I buy backlinks to get results faster?",
        "a": "No. Buying links to manipulate rankings breaches [Google's spam policies](https://developers.google.com/search/docs/essentials/spam-policies) and can lead to a manual action that is painful to recover from. Paid placements that pass PageRank are link schemes, even when the seller calls them sponsored posts or editorial. Earn links through useful content and honest outreach instead. It is slower, but the results last."
      },
      {
        "q": "What is the difference between building backlinks and getting backlinks?",
        "a": "The two phrases describe the same goal from different angles. Getting backlinks is the outcome: other sites linking to your pages. Building backlinks is the deliberate work that leads there, which means publishing link worthy content, doing outreach, guest posting and digital PR. You cannot control who links to you, but you can control what you publish and the effort you put into outreach."
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: Spam policies",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search Central: Link spam",
        "url": "https://support.google.com/webmasters/answer/9044175"
      },
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Google Search Central: SEO starter guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      },
      {
        "label": "Ahrefs: Link Building Guide",
        "url": "https://ahrefs.com/blog/link-building/"
      },
      {
        "label": "Google Search Central: How to make your links crawlable",
        "url": "https://developers.google.com/search/docs/crawling-indexing/links-crawlable"
      }
    ],
    "relatedService": {
      "href": "/link-building",
      "label": "See our link building service"
    }
  },
  {
    "slug": "seo-audit-checklist",
    "image": "/blog/seo-audit-checklist-review.webp",
    "imageAlt": "Checklist clipboard with a magnifying glass reviewing a website during an SEO audit",
    "title": "SEO Audit Checklist: The 2026 Technical Audit, Step by Step",
    "seoTitle": "SEO Audit Checklist: 2026 Technical Audit Guide",
    "metaDescription": "A 2026 SEO audit checklist: crawl, indexation, speed, content and links. Learn how to perform an SEO audit step by step and fix what matters first today.",
    "excerpt": "A step-by-step SEO audit checklist covering crawlability, indexation, speed, content and links, so you can find what is holding your site back and fix it in the right order.",
    "category": "SEO",
    "keyword": "seo audit checklist",
    "publishDate": "2026-11-29",
    "updatedDate": "2026-12-08",
    "readingMinutes": 7,
    "intro": [
      "An SEO audit checklist is a structured pass through your website that finds the issues holding back your search visibility, then ranks them so you fix the important ones first. In short, learning how to perform an SEO audit means checking crawlability, indexation, technical foundations, content quality and links, in that order, and writing down what you find before you change anything.",
      "I have run this process for clients across many industries over the past seven years, and the pattern rarely changes: most sites lose traffic to a handful of basic problems, not one exotic bug. A slow template, pages Google cannot reach, thin content or a broken [internal link structure](/blog/internal-linking-strategy) will cost you more than any single missing keyword. This checklist walks through the audit I run myself, step by step, so you can do the same on your own site. It is also the starting point for our [SEO service](/services/seo): every engagement begins with an honest review of the site before any plan is agreed."
    ],
    "keyTakeaways": [
      "Start with crawlability and indexation, because pages Google cannot reach cannot rank.",
      "Fix technical foundations next: speed, mobile usability, security and clean site structure.",
      "Audit content page by page, keeping only pages that serve a clear search intent.",
      "Check your links, both internal and external, for broken, wasted or low-quality connections.",
      "End with a prioritised fix list, ordered by likely impact, not by how easy each fix looks."
    ],
    "sections": [
      {
        "heading": "Set up before you touch anything",
        "paragraphs": [
          "A good audit starts with access and a baseline, not with fixes. Make sure you can open Google Search Console and your analytics, and run a crawl with a tool such as Screaming Frog or Sitebulb so you have a full list of URLs. Note your current traffic, your top landing pages and your main keywords, because you need that baseline to judge whether a later change helped or hurt.",
          "Keep a simple spreadsheet for findings, with one row per issue, the affected URLs, the likely cause and the fix. This sounds slow, but it stops the classic audit mistake: changing ten things at once and never knowing which one moved the needle. A checklist is only useful if the findings are written down somewhere you can act on. If you would rather start from a ready-made sheet, our [SEO audit template](/blog/seo-audit-template) turns these same checks into a reusable worksheet, with a simple pass, fix or investigate score for each one. This guide walks through every check in detail; the template is the blank sheet for recording your results."
        ]
      },
      {
        "heading": "Check crawlability and indexation first",
        "paragraphs": [
          "Search engines can only rank pages they can [crawl and index](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), so this is where every SEO technical audit checklist should begin. Open your robots.txt file and confirm you are not blocking important sections by accident, then check your XML sitemap to see that it lists live, indexable pages and nothing else. In Search Console, compare the number of indexed pages against the number you expect, and look at the pages reported as crawled but not indexed.",
          "Common culprits here are staging URLs left live, parameter pages multiplying into thousands of near duplicates, and important pages buried so deep in the site structure that crawlers rarely reach them. Fix blocking rules first, clean the sitemap, then use internal links to bring orphaned or deep pages closer to the homepage. Re-check indexation a few days after each fix rather than assuming it worked."
        ],
        "bullets": [
          "Compare indexed pages in Search Console with your real page count.",
          "Check robots.txt for accidental blocks on key sections.",
          "Remove dead, duplicate or staging URLs from your XML sitemap.",
          "Find orphaned pages with no internal links and link them in."
        ]
      },
      {
        "heading": "Audit speed, mobile and site structure",
        "paragraphs": [
          "Once pages can be crawled, check whether they load well for real visitors. Test your main templates on both mobile and desktop, looking at load time and layout shifts as well as the [Core Web Vitals report in Search Console](https://developers.google.com/search/docs/appearance/core-web-vitals). Compress oversized images, remove unused scripts, and check that your hosting responds quickly, because [a slow site frustrates visitors](/services/performance-optimization) long before it affects rankings.",
          "Then check the structure. Every page should sit within a few clicks of the homepage, URLs should be short and readable, and your HTTPS setup should be consistent, with no mixed content warnings. Confirm your canonical tags point to the right version of each page, and that your navigation and breadcrumbs reflect the way customers actually browse your services."
        ],
        "bullets": [
          "Test Core Web Vitals on your most visited templates.",
          "Compress images and remove scripts the page does not need.",
          "Check every page is reachable within a few clicks of the homepage.",
          "Confirm HTTPS, canonical tags and redirects are consistent."
        ]
      },
      {
        "heading": "Review content and on-page basics",
        "paragraphs": [
          "Now look at the pages themselves. Each important page should target one clear topic, answer the search intent behind it, and say something a visitor cannot get from ten other sites. Read the titles and meta descriptions across your top pages and check they describe the page honestly. Thin pages, pages targeting the same keyword as each other, and pages copied from elsewhere all weaken the site, so decide for each one whether to improve it, merge it or remove it.",
          "Check the basics on every key page: one clear H1, headings that follow a sensible order, images with descriptive alt text, and internal links to related pages where they genuinely help the reader. Also confirm your [structured data is valid](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) where you use it, because errors there can waste the effort you put into the visible content. Content work is the slowest part of an audit, but it is usually where the largest gains sit."
        ]
      },
      {
        "heading": "Assess links, then build your fix list",
        "paragraphs": [
          "Finally, look at links. Inside the site, check for broken internal links, pages that receive almost no internal links despite being important, and links pointing to redirected or removed pages. Externally, [review who links to you](/blog/link-audit-seo), flagging anything that looks bought, irrelevant or spammy, and note which of your best pages have the fewest links, because those are often your easiest wins.",
          "With the findings in hand, build your fix list and order it by impact: crawl blocks and indexation problems first, then speed and structure, then content, then links. Assign each fix an owner and a date, and re-crawl the site after each round of changes so you can confirm the issue is genuinely gone. An audit that ends in a tidy document nobody acts on is wasted effort, so the fix list is the real deliverable."
        ]
      }
    ],
    "faqs": [
      {
        "q": "How long does a full SEO audit take?",
        "a": "For a small business site of a few dozen pages, a thorough audit usually takes a few working days, including the fix list. Larger sites with thousands of pages can take a couple of weeks, because the crawl, content review and link analysis all grow with the site. The time is worth spending: rushing an audit means guessing, and guessing means fixing the wrong things first."
      },
      {
        "q": "How often should I run an SEO audit?",
        "a": "A full audit once or twice a year works for most sites, with a shorter check after any redesign, migration or sharp traffic change. Between audits, watch Search Console weekly for new crawl errors, indexation drops or manual actions, so small problems are caught before they become large ones."
      },
      {
        "q": "Can I do an SEO audit myself, or do I need an agency?",
        "a": "You can run a useful audit yourself if you are comfortable with Search Console and a crawling tool, and this checklist covers the main steps. An agency adds value when the site is large, the problems are tangled, or you need someone to prioritise fixes and carry them out, but the audit itself is a learnable process, not a mystery. If that sounds like your site, [get in touch](/contact) and we can talk through running the audit for you."
      },
      {
        "q": "What is the most common issue found in an SEO audit?",
        "a": "In my experience, the most common issues are pages Google has not indexed, slow templates, and thin or duplicated content. None of these is dramatic on its own, which is why they survive for years, but together they quietly cap how well a site can perform. That is why the checklist starts with crawlability and works through the basics before touching anything advanced."
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: Spam policies for Google web search",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search Central: SEO starter guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      },
      {
        "label": "Google Search Central: Core Web Vitals",
        "url": "https://developers.google.com/search/docs/appearance/core-web-vitals"
      },
      {
        "label": "Google Search: Search Console help",
        "url": "https://support.google.com/webmasters/answer/9044175"
      }
    ],
    "relatedService": {
      "href": "/services/seo",
      "label": "See our SEO service"
    }
  },
  {
    "slug": "digital-pr-vs-link-building",
    "image": "/blog/digital-pr-vs-link-building.webp",
    "imageAlt": "Comparison of digital PR media coverage and direct link building between websites",
    "title": "Digital PR vs Link Building: Which Earns Better Links?",
    "seoTitle": "Digital PR vs Link Building: Which Earns Better Links?",
    "metaDescription": "Digital PR vs link building: which earns better links? Compare costs, timelines, control and results, then choose the best approach that fits your goals.",
    "excerpt": "Digital PR earns links through newsworthy stories, link building through outreach and placements. Compare costs, control, timelines and results to see which fits your business.",
    "category": "Link Building",
    "keyword": "digital pr vs link building",
    "publishDate": "2026-11-30",
    "updatedDate": "2026-12-16",
    "readingMinutes": 7,
    "intro": [
      "Digital PR earns links by creating stories journalists want to cover, while link building earns links by placing content on relevant websites, usually through outreach or guest posts. Neither is better in every situation: [digital PR](/blog/digital-pr-campaigns) tends to win on authority and brand exposure, link building tends to win on control, relevance and [predictable cost](/blog/how-much-does-link-building-cost), so the right choice depends on your budget, timeline and goals.",
      "Over seven years in SEO I have used both approaches for clients, and most businesses benefit from a mix. A UK business launching a new product might get more from one strong data story in national press than from a dozen guest posts, while a niche ecommerce store often needs steady, relevant links that digital PR alone cannot supply. This guide is the decision page, not a how-to: it compares both approaches on the points that actually decide results, while our [digital PR campaigns guide](/blog/digital-pr-campaigns) covers how to build and pitch a campaign once you have chosen that route."
    ],
    "keyTakeaways": [
      "Digital PR earns links through newsworthy stories and journalist coverage.",
      "Link building earns links through outreach, guest posts and relevant placements.",
      "Digital PR usually brings stronger authority and brand exposure, but costs more and is less predictable.",
      "Link building gives more control over anchor text, placement and timing.",
      "Most businesses get the best return from a mix, weighted to their budget and goals."
    ],
    "sections": [
      {
        "heading": "What digital PR actually is",
        "paragraphs": [
          "Digital PR is the practice of earning coverage in online publications by giving journalists something worth writing about. That usually means original research, a survey, a data analysis, a strong opinion or a timely hook tied to the news. A PR specialist pitches the story to journalists and editors, and when it lands, the coverage often includes a link back to your site, alongside brand mentions and referral traffic. That data-first pattern is the norm: [BuzzStream's digital PR statistics](https://www.buzzstream.com/blog/digital-pr-statistics/) put pitching data-led content as the most common tactic, used by 95.9% of digital PRs surveyed.",
          "The work sits closer to journalism than to SEO. You need a story with a clear angle, data you can stand behind, and a pitch that respects the journalist's deadline and audience. In the UK, that often means targeting national newspapers, trade press and regional outlets, and understanding what each one considers newsworthy. A story that works for a business magazine may be ignored by a consumer tabloid, so targeting matters as much as the idea itself."
        ]
      },
      {
        "heading": "What link building actually is",
        "paragraphs": [
          "Link building covers the deliberate work of earning links from relevant websites, most often through outreach and guest posting. You identify sites your audience already reads, [propose a useful article or resource](/blog/what-is-a-guest-post), and place it with a link back to a page on your site. Done well, it builds a steady stream of relevant links to the pages that need them most: service pages, product pages and key guides.",
          "The strength of link building is its precision. You choose the site, agree the topic, control the anchor text within sensible limits, and decide when the link goes live. That control is also its weakness: placements on sites nobody reads add little, and paying for links on low-quality sites can do real damage. The work only pays off when the sites are genuinely relevant and the content is genuinely useful, which is the same test in [Google's helpful content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content): write for people first, not to manipulate rankings."
        ],
        "bullets": [
          "Guest posts on relevant blogs and industry publications.",
          "Resource pages and link roundups that fit your content.",
          "Broken link replacement on pages that already rank.",
          "Expert commentary and quotes for journalists and bloggers."
        ]
      },
      {
        "heading": "Where digital PR wins",
        "paragraphs": [
          "Digital PR wins when authority and exposure matter more than volume. A single link from a major UK national newspaper or a respected trade publication can carry more weight than many smaller links, and often brings brand searches, social shares and referral traffic too. For businesses launching something new, entering a competitive market or trying to build a reputation quickly, that kind of coverage is hard to buy any other way.",
          "It also creates assets that keep working. A good survey or dataset can be pitched again with a fresh angle, quoted in later articles, and used on your own site as a resource other people link to. The downside is unpredictability: even a strong story can be ignored if the news cycle is crowded, and you cannot control the anchor text or guarantee the link appears at all. Budgets need room for campaigns that underperform. Practitioners feel that risk directly: in the same [BuzzStream research](https://www.buzzstream.com/blog/digital-pr-statistics/), getting media coverage was the biggest challenge, named by 26.4% of respondents."
        ]
      },
      {
        "heading": "Where link building wins",
        "paragraphs": [
          "Link building wins on control and consistency. You know roughly how many links you will earn, which pages they will point to, and when they will go live, which makes planning and measurement easier. For a business that needs links to specific commercial pages, such as a service page that ranks on page two, that precision is hard to replace.",
          "It also scales down well. A small business with a modest monthly budget can still earn a handful of relevant links each month, while digital PR usually needs a larger minimum spend to produce anything worth pitching. The risk is quality drift: chasing volume tempts people toward easy placements on weak sites, so a strict relevance and quality bar is the only thing that keeps link building effective over time."
        ],
        "bullets": [
          "Links point to the exact pages that need authority.",
          "Anchor text and placement are agreed in advance.",
          "Results arrive on a predictable schedule you can report on.",
          "Smaller budgets can still buy steady, relevant progress."
        ]
      },
      {
        "heading": "Which should you choose, and can you combine them?",
        "paragraphs": [
          "Choose digital PR when you have a genuine story, a budget that can absorb an occasional miss, and a goal that includes brand awareness as well as links. Choose [link building](/link-building) when you need predictable links to specific pages, your budget is modest, or your market is so niche that journalists rarely cover it. A UK solicitor, specialist manufacturer or local ecommerce store will often get more from link building, while a consumer brand with survey data will often get more from digital PR.",
          "In practice, combining the two works best for most businesses. Use digital PR a few times a year for the big authority wins and the brand exposure, and use link building month to month for steady, relevant links to the pages that convert. That way you never wait on a journalist's inbox for your only links, and never settle for small placements when a bigger story could lift the whole site."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Is digital PR more expensive than link building?",
        "a": "Usually, yes, because a digital PR campaign needs research, data work, creative assets and pitching time before a single link appears, and some campaigns earn little. Link building costs are easier to predict, since you pay per placement or per month of outreach. Compare cost per quality link over a year, not one campaign against one guest post."
      },
      {
        "q": "Can digital PR guarantee links?",
        "a": "No. Journalists choose what to cover, and even a strong story can be ignored, which is why no honest agency guarantees a set number of links from a PR campaign. What you can guarantee is quality research, a relevant pitch list and real follow-up effort. If someone promises a fixed number of national press links, treat that promise with suspicion."
      },
      {
        "q": "Which approach is safer for SEO?",
        "a": "Both are safe when done honestly and risky when done badly. Digital PR is safer in one sense, because links come from editorial decisions rather than payment, but link building is equally safe when placements are relevant, content is useful and links are earned rather than bought. The danger in both cases is the same: low-quality, irrelevant or paid links at scale, which is exactly what [Google's spam policies](https://developers.google.com/search/docs/essentials/spam-policies) treat as link spam when the links are meant to manipulate rankings."
      },
      {
        "q": "How long does each approach take to show results?",
        "a": "Link building usually shows results sooner, because placements go live on an agreed schedule and you can track them from day one. Digital PR takes longer to set up, a story can take weeks from idea to publication, but a strong piece of coverage can move rankings and brand searches noticeably once it lands. Judge either approach over three to six months, not three weeks."
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: Spam policies for Google web search",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Google Search Central: Links that Google can crawl",
        "url": "https://developers.google.com/search/docs/crawling-indexing/links-crawlable"
      },
      {
        "label": "Google Search Central: SEO starter guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      },
      {
        "label": "BuzzStream: Digital PR statistics and trends",
        "url": "https://www.buzzstream.com/blog/digital-pr-statistics/"
      }
    ],
    "relatedService": {
      "href": "/link-building",
      "label": "See our link building service"
    }
  },
  {
    "slug": "ecommerce-seo-tips",
    "image": "/blog/ecommerce-product-page-seo-fixes.webp",
    "imageAlt": "Product page with optimisation fixes marked on its image, title and rating areas",
    "title": "Ecommerce SEO Tips: 10 Fixes That Help Product Pages Rank",
    "seoTitle": "Ecommerce SEO Tips: 10 Fixes for Product Pages",
    "metaDescription": "Ten practical ecommerce SEO fixes for product pages, from titles and crawlable links to internal links and reviews, from seven years of hands-on client work.",
    "excerpt": "Product pages rank when they are clear, crawlable and genuinely useful to the buyer. These ten fixes cover the work I check first on any store.",
    "category": "Ecommerce SEO",
    "keyword": "ecommerce seo tips",
    "publishDate": "2026-12-01",
    "updatedDate": "2026-12-22",
    "readingMinutes": 7,
    "intro": [
      "Product pages rank when they are clear, crawlable and genuinely useful to the buyer. The ten fixes in this guide cover the work I check first on any store: product titles that name the item plainly, unique descriptions written for real customers, crawlable links from category pages, [internal links](/blog/internal-linking-strategy) that point to the products that matter, images that load fast with honest alt text, and review and stock information that stays accurate. None of these is a trick, and none works alone, but together they give Google a store it can understand and trust.",
      "Over seven years of SEO work I have seen the same pattern again and again. A store owner spends on ads and new design while the product pages underneath carry thin copy, broken links and duplicate titles. The fixes below cost little and most can be done by the store team in a few weeks. Start with the pages that already earn sales or sit close to page one, then work through the rest in order of revenue. If you would rather hand the whole store to one team, our [complete ecommerce management service](/services/complete-ecommerce-management) covers SEO, content, links and day to day management together."
    ],
    "keyTakeaways": [
      "Product pages rank when titles, descriptions and links are written for real buyers, not copied from a supplier feed.",
      "Every product worth selling needs a crawlable path from the homepage through category pages.",
      "Internal links should point at the products and categories that earn revenue, not spread evenly everywhere.",
      "Faceted navigation and duplicate URLs quietly waste crawl budget and split ranking signals.",
      "Fast images, honest reviews and accurate stock details support both rankings and sales."
    ],
    "sections": [
      {
        "heading": "Write product titles and descriptions for buyers first",
        "paragraphs": [
          "A product title should name the item the way a customer would search for it, with the brand, model and one defining feature, and nothing more. Titles stuffed with extra keywords read badly and rarely help, because Google already understands the page from the title, headings and surrounding text. Keep the format consistent across the store so buyers can scan a category page quickly and compare products without guessing what each one is. Our [keyword research checklist](/blog/keyword-research-checklist) helps you choose the terms buyers actually use before you rewrite any titles.",
          "Descriptions need the same honesty. Write a short paragraph that explains what the product does, who it suits and what is included in the box, then add the specifications buyers actually check, such as size, material, compatibility and warranty. Copying the supplier description word for word leaves your page identical to dozens of other stores, which gives Google no reason to prefer yours. [Unique copy](/services/content-writing) takes time, so start with best sellers and work down the list. [Ahrefs' ecommerce SEO guide](https://ahrefs.com/blog/ecommerce-seo/) makes the same point: unique product and category descriptions help both visitors and search engines understand the page."
        ],
        "bullets": [
          "Name the brand, model and key feature in every title.",
          "Write one unique paragraph per product, starting with best sellers.",
          "List the specifications buyers check before they buy.",
          "Remove supplier copy that appears unchanged on other stores."
        ]
      },
      {
        "heading": "Make every product page crawlable and reachable",
        "paragraphs": [
          "A product page can only rank if Google can find it, crawl it and index it. That sounds obvious, yet I regularly find stores where new products are linked only from a search results page or a JavaScript widget, which means crawlers may never reach them. Every product should sit no more than three clicks from the homepage, reached through [normal category links](https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure) that appear in the page HTML. Google's ecommerce structure guidance is explicit here: link from menus to category pages, from category pages to sub-category pages, and from there to all product pages. Check the path yourself by clicking from the homepage, not by trusting the sitemap alone.",
          "Search Console shows which product URLs are indexed and which are excluded, and that report is the first place I look on a new store. Common causes of missing pages include accidental noindex tags left from staging, products hidden behind login walls, and URLs that change every time a filter is applied. Fix the cause rather than resubmitting the same URL. Once the path is clean, most products appear in the index within days, though ranking takes longer."
        ]
      },
      {
        "heading": "Use internal links to spread authority to product pages",
        "paragraphs": [
          "Category pages and popular blog posts usually hold the most authority on a store, so the links from those pages decide which products Google treats as important. Link from a category page to the products that convert best, using anchor text that names the product rather than a generic phrase like click here. The same applies to [buying guides and comparison posts](/blog/link-building-for-ecommerce), which should link to the products they discuss instead of only linking back to the homepage.",
          "Keep the linking natural and limited. A category page with fifty identical links helps nobody, and a blog post that links every product name looks like a sales page rather than a guide. I aim for a small number of relevant links per page, placed where a reader would genuinely want them, and I revisit the links whenever a product is discontinued so the store never sends shoppers or crawlers to a dead page."
        ],
        "bullets": [
          "Link best sellers from their category pages with descriptive anchor text.",
          "Add product links to buying guides and comparison posts.",
          "Remove links to discontinued products promptly.",
          "Avoid generic anchor text such as click here."
        ]
      },
      {
        "heading": "Fix faceted navigation and duplicate pages",
        "paragraphs": [
          "Filters for size, colour, price and brand are useful for shoppers, but each combination can create a new URL that Google may crawl and index. A store with a few hundred products can end up with thousands of near identical pages, which dilutes ranking signals and wastes crawl budget on pages nobody searches for. Decide which filtered views deserve to exist, such as a popular brand or colour, and [prevent the rest from being crawled or indexed](https://developers.google.com/crawling/docs/faceted-navigation). Google's faceted navigation guidance recommends preventing crawling of filtered URLs you do not need in search, while keeping individual product pages and the unfiltered listing crawlable.",
          "Canonical tags help, but they are a hint rather than a command, so they work best alongside clean internal linking that points at the main version of each page. Keep one URL per product, avoid session parameters in links, and check that the same product does not appear under two different category paths with different URLs. When duplicates already exist, choose the strongest version, redirect the rest and update every internal link."
        ]
      },
      {
        "heading": "Speed, images and reviews that support the sale",
        "paragraphs": [
          "Product images sell the item, but large uncompressed files slow the page and frustrate shoppers on mobile connections. Compress images before upload, serve them at the size the page actually displays, and use a modern format where your platform supports it. Add honest alt text, which helps accessibility and gives search engines a clearer picture of the page. A page that loads quickly keeps shoppers on it, and that behaviour supports rankings over time.",
          "Reviews and stock information deserve the same care. Display genuine customer reviews near the product, answer the common questions buyers ask, and keep stock status accurate so nobody reaches checkout only to find the item unavailable. [Structured data for products](https://developers.google.com/search/docs/appearance/structured-data/product) can help search engines understand price, availability and review details, and Google notes it can surface those details in richer search results, but it only works when the visible page shows the same facts. Add it once the page content is right, not as a substitute for it."
        ],
        "image": "/blog/ecommerce-product-page-example-mock.webp",
        "imageAlt": "Rendered product page example showing a crawlable category breadcrumb, clear product title, unique description, accurate price and stock status, genuine reviews and a fast compressed product image",
        "imageCaption": "Illustration: a rendered product-page mock-up showing the fixes in this guide, not a screenshot of a real store."
      }
    ],
    "faqs": [
      {
        "q": "How long does ecommerce SEO take to show results?",
        "a": "It depends on the store, but most product pages need several weeks after a fix before movement is visible, and competitive terms can take months. I track progress by watching indexed pages, impressions and clicks in Search Console rather than checking a single keyword every day."
      },
      {
        "q": "Do I need a unique description for every product?",
        "a": "Ideally yes, but few stores can rewrite thousands of pages at once. Start with the products that earn the most revenue and the pages closest to ranking, then work through the rest in batches. A short unique paragraph beats a copied supplier description on every page."
      },
      {
        "q": "Should I add structured data to product pages?",
        "a": "Yes, once the page content is accurate. Product structured data can help search engines understand price, availability and reviews, but it must match what shoppers actually see. Never add review or stock information that the page does not show."
      },
      {
        "q": "What should I do with out of stock products?",
        "a": "Keep the page live if the product will return, and say so clearly with an option to be notified. If it is gone for good, redirect the page to the closest replacement and update internal links. Deleting the page without a redirect loses the links and rankings it earned."
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: Spam policies for Google web search",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Google Search Central: SEO starter guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      },
      {
        "label": "Google Search Central: Core Web Vitals",
        "url": "https://developers.google.com/search/docs/appearance/core-web-vitals"
      },
      {
        "label": "Google Search Central: Help Google understand your ecommerce website structure",
        "url": "https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure"
      },
      {
        "label": "Google Search Central: Managing crawling of faceted navigation URLs",
        "url": "https://developers.google.com/crawling/docs/faceted-navigation"
      },
      {
        "label": "Google Search Central: Introduction to Product structured data",
        "url": "https://developers.google.com/search/docs/appearance/structured-data/product"
      },
      {
        "label": "Ahrefs: Ecommerce SEO, a beginner's guide",
        "url": "https://ahrefs.com/blog/ecommerce-seo/"
      }
    ],
    "relatedService": {
      "href": "/services/complete-ecommerce-management",
      "label": "See our ecommerce service"
    }
  },
  {
    "slug": "keyword-research-checklist",
    "image": "/blog/keyword-research-checklist.webp",
    "imageAlt": "Magnifying glass over keyword rows with search volume bars and the best keywords checked",
    "title": "Keyword Research Checklist: Find Terms Worth Targeting",
    "seoTitle": "Keyword Research Checklist: Find Terms to Target",
    "metaDescription": "A keyword research checklist that helps you find terms worth targeting, check search intent, judge difficulty honestly and build a list before you write.",
    "excerpt": "Good keyword research answers one question: which search terms are worth your time. This checklist takes you from seed terms to a shortlist mapped to pages.",
    "category": "SEO",
    "keyword": "keyword research checklist",
    "publishDate": "2026-12-02",
    "updatedDate": "2026-12-23",
    "readingMinutes": 7,
    "intro": [
      "Good keyword research answers one question: which search terms are worth your time. The checklist in this guide starts with seed terms taken from real customers, expands them with related searches and questions, checks the intent behind each term, and ends with a shortlist mapped to specific pages. Terms that match your service, match what the searcher wants and sit within reach of your site are the ones to target. Everything else goes on a list for later, or gets dropped.",
      "I have run this process for clients across many niches over seven years, and the mistakes are always the same. People chase the biggest volume term in their niche, ignore what the searcher actually wants, and build a page that never stands a chance. The checklist below prevents that. It is deliberately slow at the start, because an hour spent choosing the right terms saves weeks of [writing pages](/services/content-writing) that target the wrong ones."
    ],
    "keyTakeaways": [
      "Start with seed terms from real customer language, not from a tool alone.",
      "Expand carefully and group related terms by topic before judging any of them.",
      "Check search intent by reading the pages that already rank for each term.",
      "Judge difficulty by the strength of the ranking pages, not by a single tool score.",
      "Map every chosen term to one specific page and keep the rest for later."
    ],
    "sections": [
      {
        "heading": "Start with seed terms from real customers",
        "paragraphs": [
          "Seed terms are the starting words and phrases your customers actually use, and the best source is your own business. Read enquiry emails, support tickets and sales call notes, and write down the exact words customers use to describe their problem. A plumber hears blocked drain at midnight, while a tool might suggest drainage solutions, and the customer wording is usually closer to what people type into Google. [Ahrefs' keyword research guide](https://ahrefs.com/blog/how-to-choose-keywords-for-seo/) starts the same way, with seed keywords taken from what customers would type to find what you offer.",
          "Add the terms from your [service pages](/services/seo) and your own knowledge of the niche, then keep the list short, around twenty to thirty seeds for a small site. A long seed list creates noise, while a short list keeps the research focused on terms connected to work you actually do. Every seed should relate to a service you offer or a problem you solve, because a term with no matching page is a term you cannot target properly."
        ],
        "bullets": [
          "Collect exact phrases from enquiries, calls and support tickets.",
          "Add the services and problems your business actually covers.",
          "Keep the seed list to around twenty to thirty terms.",
          "Drop any seed with no matching page or service."
        ]
      },
      {
        "heading": "Expand the list without drowning in volume",
        "paragraphs": [
          "Once you have seeds, expand them using autocomplete suggestions, related searches at the bottom of results pages, and the questions people ask in forums and comment sections. A keyword tool helps here, but treat it as a way to find ideas rather than a source of truth. Tools estimate volume from sampled data, so their numbers are approximate, and a term they label low volume can still bring valuable enquiries if it matches a buying intent.",
          "Group the expanded terms by topic as you go, so terms about pricing sit together, terms about how to choose sit together, and terms about a specific service sit together. This grouping matters because it shows you which topics deserve a page and which terms are simply variations of the same question. Aim for a working list of a few hundred terms at most for a small site, then cut anything that does not connect to your services."
        ]
      },
      {
        "heading": "Check search intent before you commit",
        "paragraphs": [
          "Search intent is what the searcher wants to achieve, and it decides whether your page can rank at all. Search the term and read the top results: if they are guides, the searcher wants to learn; if they are product or service pages, the searcher wants to buy or hire. A service page will struggle against a results page full of guides, and a guide will struggle against a results page full of shops, so match your page type to the intent you see. That fits [Google's guidance on helpful, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), which asks whether the page genuinely helps the person searching rather than existing only to attract search traffic.",
          "Look closely at the format too. Short answers, lists, comparisons and local results each signal a different expectation, and your page should meet the one in front of you. If the intent is unclear or mixed, note the term and move on rather than forcing a page into the wrong shape. I would rather drop a term than publish a page that fights the results page it needs to join."
        ],
        "bullets": [
          "Search each term and read the top five results.",
          "Note whether results are guides, shops or service pages.",
          "Match your page type to the intent you see.",
          "Drop terms where the intent is unclear or mismatched."
        ]
      },
      {
        "heading": "Judge difficulty honestly",
        "paragraphs": [
          "Difficulty is not a number in a tool, it is a judgement about the pages you must beat. Open the top results and ask whether they are strong: established sites with deep content, many quality links and clear expertise. A new or small site can outrank weak pages, thin directory listings and outdated posts, but it will rarely outrank a detailed guide from a trusted brand on the first attempt. Be honest about where your site stands today.",
          "Use the [tool difficulty score](https://ahrefs.com/blog/how-to-choose-keywords-for-seo/) only as a rough filter, since Ahrefs itself treats difficulty as one check alongside intent and business potential, then confirm it by reading the results yourself. I sort terms into three groups: terms I can target now, terms to target after [building more content and links](/blog/how-to-build-backlinks), and terms to leave alone for now. This keeps the plan realistic and stops the team writing pages that never had a chance. Review the groups every few months, because a term that was too hard can become reachable as your site grows."
        ]
      },
      {
        "heading": "Build a shortlist and map terms to pages",
        "paragraphs": [
          "A shortlist is a small set of terms you will actually target, usually one primary term per page plus a handful of close variations that the same page can cover. Choose terms that combine a clear service match, the right intent and a difficulty your site can handle, and write the mapping down in a simple sheet: term, page, intent, and the reason you chose it. This document becomes the plan for writing, and it stops two pages competing for the same term. Once the mapping is set, our [internal linking strategy guide](/blog/internal-linking-strategy) shows how to link those pages together so the structure supports each target term.",
          "Keep the rest of the research rather than deleting it. Terms that are too hard today may fit in six months, and terms with the wrong intent may fit a different page type later. Revisit the list each quarter, check whether the results pages have changed, and promote terms when your site is stronger. Research is not a one off task, it is a record that grows with the business."
        ]
      }
    ],
    "faqs": [
      {
        "q": "How many keywords should one page target?",
        "a": "One primary term, supported by a handful of close variations that the same page answers naturally. Trying to target ten unrelated terms on one page weakens the focus and confuses both readers and search engines. If two terms need different answers, they need different pages."
      },
      {
        "q": "Can I do keyword research without paid tools?",
        "a": "Yes. Autocomplete, related searches, the questions in forums and your own enquiry emails provide plenty of starting material. Paid tools speed up volume estimates and competitor checks, but they are not required, and their numbers are estimates either way."
      },
      {
        "q": "How often should I redo keyword research?",
        "a": "Review your list each quarter and redo the full process when you add a service, enter a new market or notice traffic falling. Search results change as competitors publish and Google updates [how Search works](https://developers.google.com/search/docs/fundamentals/how-search-works), so a term that fitted last year may need a different page today."
      },
      {
        "q": "Should I target low volume keywords?",
        "a": "Often yes. A term with modest volume but clear buying intent can bring better enquiries than a broad term with vague intent. Judge a term by the quality of the traffic it is likely to bring, not by the volume number alone."
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Google Search Central: How Google Search works",
        "url": "https://developers.google.com/search/docs/fundamentals/how-search-works"
      },
      {
        "label": "Google Search Central: SEO starter guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      },
      {
        "label": "Google Search Central: How to make your links crawlable",
        "url": "https://developers.google.com/search/docs/crawling-indexing/links-crawlable"
      },
      {
        "label": "Ahrefs: How to Find and Choose the Right Keywords for SEO",
        "url": "https://ahrefs.com/blog/how-to-choose-keywords-for-seo/"
      }
    ],
    "relatedService": {
      "href": "/services/seo",
      "label": "See our SEO service"
    }
  },
  {
    "slug": "what-is-a-guest-post",
    "image": "/blog/what-is-a-guest-post-published-example.webp",
    "imageAlt": "Mock-up of a published guest post article page showing the headline, author byline for Khuwalid Khalid and a highlighted in-article link",
    "title": "What Is a Guest Post? A Beginner's Guide to Guest Posting",
    "seoTitle": "What Is a Guest Post? Beginner's Guide to Guest Posting",
    "metaDescription": "Learn what a guest post is, how guest posting works, and how to do it safely. A beginner's guide from an SEO specialist with 7 years of hands-on experience.",
    "excerpt": "A guest post is an article you write for another website in your niche. This beginner's guide explains how guest posting works, what editors look for, and how to do it safely.",
    "category": "Guest Posting",
    "keyword": "what is a guest post",
    "publishDate": "2026-12-03",
    "updatedDate": "2026-12-09",
    "readingMinutes": 7,
    "intro": [
      "A guest post is an article you write and publish on someone else's website, usually in your niche, with your name on it as the author. The host site gets fresh, useful content for its readers, and you get [exposure to a new audience](https://ahrefs.com/blog/guest-blogging/), a chance to show your expertise, and often a link back to your own website. That simple exchange is the whole idea, and it has been part of SEO and content marketing for years.",
      "I have spent seven years working in SEO, and guest posting is one of the first tactics most beginners ask me about. It still works when it is done honestly, on real sites, with content that genuinely helps the reader. It stops working, and can cause real harm, when it becomes a shortcut for buying links at scale. This guide explains what a guest post is, how the process works, and how to approach it in a way that respects both the host site and Google's rules."
    ],
    "keyTakeaways": [
      "A guest post is an article you write for another website in your niche, published under your name.",
      "Good guest posts help the host site's readers first, and any link back is a secondary benefit.",
      "Pitch a specific idea that fits the site, then write original content that matches its style and standards.",
      "Links from guest posts should follow Google's spam policies, and links meant to pass ranking credit should be qualified.",
      "Large scale guest posting built mainly to gain links is against Google's policies, so keep your focus on real value."
    ],
    "sections": [
      {
        "heading": "What a guest post actually is",
        "paragraphs": [
          "At its simplest, a guest post is content written by someone who does not normally write for that website. You are the guest. The site owner, or editor, agrees to publish your article because it is useful to their audience and fits the topics they already cover. Your name appears as the author, often with a short bio and sometimes a link to your website or your social profiles.",
          "For the host site, it is a way to publish fresh expert content without writing everything in house. For you, it is a way to reach new readers, show that you know your subject, and build relationships with editors in your niche. The link, when one is included, is only part of the value."
        ]
      },
      {
        "heading": "How guest posting works in practice",
        "paragraphs": [
          "The process usually starts with finding a site that accepts guest contributions and covers topics close to your own work. Read several of its recent articles first, so you understand its tone, its audience and what it has already covered. Then [send a short pitch, normally by email](/blog/guest-post-outreach-email-template), suggesting one or two specific article ideas and explaining briefly why each one would interest their readers. If you would rather start from a vetted list than a cold search, our [publisher marketplace](/websites) lists 15,000+ sites that accept guest posts.",
          "If the editor likes your idea, they will confirm the topic, the expected length and any guidelines on links and formatting. You then write the article, send it back for review, and revise it if asked. That is normal. Once it is published, share it, reply to comments and thank the editor. A good first experience often leads to a second invitation."
        ]
      },
      {
        "heading": "What makes a guest post worth publishing",
        "paragraphs": [
          "Editors accept guest posts that make their site better, not posts that read like adverts. The strongest articles answer a real question their readers ask, or share practical experience that is hard to find elsewhere. Before you write, ask what the reader will be able to do differently after reading it. If you cannot answer that, the idea needs more work.",
          "Original detail is what separates a useful guest post from filler. Draw on your own work: a problem you solved, a process you use, a mistake you learned from, or a comparison you have actually tested. Be specific where you can, use examples, and keep the language simple. Readers trust writers who sound like they have done the work, not writers who repeat general advice they found somewhere else."
        ],
        "bullets": [
          "Answer one clear question the site's readers are already asking.",
          "Use real examples from your own work, not generic advice.",
          "Match the site's tone, structure and formatting guidelines.",
          "Keep self-promotion light: the value should speak for itself."
        ]
      },
      {
        "heading": "Guest posting and links: what Google expects",
        "paragraphs": [
          "Links are often the reason people start guest posting, so this part deserves honesty. [Google's spam policies](https://developers.google.com/search/docs/essentials/spam-policies) treat links intended to manipulate rankings as spam, including large scale article campaigns built mainly to pass ranking credit. A guest post written purely to place a keyword rich link, published across many sites with little regard for quality, falls squarely into that category.",
          "The safe approach is to treat the link as secondary and to qualify links where appropriate. If a link exists mainly to pass ranking credit, it should carry a [rel attribute such as sponsored or nofollow](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links), following Google's guidance. Focus instead on earning links naturally by writing content that editors and readers genuinely value. Over time, that approach builds the kind of profile that holds up, while link schemes built at scale tend to unravel."
        ]
      },
      {
        "heading": "How to start guest posting as a beginner",
        "paragraphs": [
          "Start small, with sites that are realistic for a first pitch. A smaller niche blog with an engaged audience is often a better first step than a large publication with a long queue. Read its guidelines page if it has one, and follow it exactly. Editors notice when a writer has actually read the guidelines, and they notice just as quickly when one has not.",
          "[Write your best work](/blog/how-to-write-a-guest-post) for the first few posts, even if the site is small. Those published articles become your portfolio, and your next pitch is much stronger when you can point to real examples. Keep a simple record of where you pitched, what you proposed and what happened, so you can follow up politely and learn which ideas editors respond to. Guest posting is a slow skill, and it improves with every honest attempt. If you would rather have the outreach handled for you, our [guest posting service](/guest-posts) covers pitching and placement."
        ],
        "bullets": [
          "Pitch one specific idea, not a vague offer to write anything.",
          "Read the site's guidelines before you send anything.",
          "Follow up once, politely, then move on if there is no reply.",
          "Keep a record of every pitch and published post."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Is guest posting still worth doing in 2026?",
        "a": "Yes, when it is done for the right reasons. A guest post on a real site in your niche can put your work in front of new readers, build your reputation and open doors to further opportunities. What no longer works is treating guest posting as a shortcut for links at scale, because Google's spam policies are clear on that point."
      },
      {
        "q": "Do guest posts help with SEO?",
        "a": "They can help, but indirectly and over time. A well written post on a respected site can bring referral traffic, build your name in your niche and sometimes earn natural links from readers who found your work useful. A link placed only to pass ranking credit, on the other hand, should be qualified, and it will not carry the same weight."
      },
      {
        "q": "How do I find websites that accept guest posts?",
        "a": "Start with sites you already read in your niche, and check whether they publish guest authors or have a write for us page. Search for your topic plus phrases like write for us or guest post guidelines, then check each site carefully before pitching. Look for real recent articles and genuine readers. A site that publishes anything, for anyone, is usually not worth your time."
      },
      {
        "q": "What should I avoid when guest posting?",
        "a": "Avoid sites that exist mainly to sell links, accept almost any article, or publish low quality content across unrelated topics. Avoid reusing the same article on many sites, stuffing keywords into anchor text, and hiding paid links. If an offer sounds too easy, with guaranteed placement on dozens of sites for a flat fee, treat it with caution and check it against [Google's spam policies](https://developers.google.com/search/docs/essentials/spam-policies) first."
      }
    ],
    "sources": [
      {
        "label": "Google Search Essentials: spam policies",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search Central: creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Google Search Central: links that Google can crawl",
        "url": "https://developers.google.com/search/docs/crawling-indexing/links-crawlable"
      },
      {
        "label": "Google Search Central: SEO starter guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      },
      {
        "label": "Ahrefs: Guest Blogging for SEO",
        "url": "https://ahrefs.com/blog/guest-blogging/"
      },
      {
        "label": "Google Search Central: qualify your outbound links",
        "url": "https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links"
      }
    ],
    "relatedService": {
      "href": "/guest-posts",
      "label": "See our guest post service"
    }
  },
  {
    "slug": "seo-audit-template",
    "image": "/blog/seo-audit-template-worksheet.webp",
    "imageAlt": "SEO audit template worksheet with a checklist clipboard and a magnifying glass reviewing a website page",
    "title": "SEO Audit Template: A Practical Checklist for Any Website",
    "seoTitle": "SEO Audit Template: A Practical Website Checklist",
    "metaDescription": "Use this SEO audit template to check any website in a structured way: crawling, indexing, content, links and measurement, with a scoring sheet you can reuse.",
    "excerpt": "An SEO audit template turns a vague worry about rankings into a structured check. This one covers crawling, indexing, content, links and measurement, and it works on any site.",
    "category": "SEO",
    "keyword": "seo audit template",
    "publishDate": "2026-12-04",
    "updatedDate": "2026-12-15",
    "readingMinutes": 7,
    "intro": [
      "An SEO audit template is a reusable worksheet you copy for each audit: one row per check, with columns for the result, the affected page and the action to take. You work through it section by section, so nothing important is missed and the result is a clear list of fixes, not just a list of checks. Without one, audits drift. You look at a few pages, check a few scores, and finish with a vague feeling that something needs work. With one, you finish with a page by page record of what is fine, what is broken, and what to fix first.",
      "I have audited sites for seven years, from small local businesses to ecommerce stores with thousands of pages, and the template below is the shape I return to every time. It is deliberately simple: five sections, each with a short list of checks, and a simple way to score what you find. You do not need expensive tools to start. Google Search Console and a careful read of your own pages will carry you through most of it, which matches how [Ahrefs' SEO audit guide](https://ahrefs.com/blog/seo-audit/) frames the basics: free tools first, starting with Search Console. If you would rather have the audit done for you, that is part of our [SEO service](/services/seo)."
    ],
    "keyTakeaways": [
      "A template keeps an audit structured, so checks are recorded instead of guessed at.",
      "Crawling and indexing come first: pages Google cannot reach cannot rank.",
      "Content checks should judge whether each page answers a real question well.",
      "Link checks should look at patterns across the whole profile, not single scores.",
      "Score every check simply, then fix the highest value problems first."
    ],
    "sections": [
      {
        "heading": "What an SEO audit template should cover",
        "paragraphs": [
          "A useful template covers five areas: crawling and indexing, content, on page basics, links, and measurement. Each area gets its own section, and each check inside it gets a simple result: pass, fix, or investigate. That three way result matters, because it stops you spending an afternoon on a minor issue while a page that brings in enquiries sits unindexed.",
          "Keep the template in a spreadsheet or a document you can reuse. One row per check, one column for the result, one column for the page or URL it applies to, and one column for the action. At the end you have a fix list that anyone on the team can work from, and next time you audit the site you can compare results instead of starting from scratch. If you want the fuller check by check version of this process, our [SEO audit checklist](/blog/seo-audit-checklist) walks through the same ground in more detail."
        ]
      },
      {
        "heading": "Start with crawling and indexing",
        "paragraphs": [
          "Open Google Search Console and look at which of your pages are indexed and which are not. Pages that should rank but are not indexed are the first problem to fix, and the cause is usually ordinary: a noindex tag left behind after development, a page blocked in robots.txt, a [broken internal link](/blog/internal-linking-strategy), or a page that exists in your sitemap but returns an error. Work through the excluded pages report and sort the reasons before touching anything else.",
          "Then check the sitemap itself. [Google's sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) is clear on this: include the URLs you want to see in Google's search results, and only those pages. Old test pages, tag archives and retired products do not belong there. Also confirm that your important pages are reachable within a few clicks from the homepage, because a page buried deep in the site is crawled less often and passes less value to the pages around it."
        ],
        "bullets": [
          "Indexed pages should match the pages you actually want to rank.",
          "Check the excluded pages report and record the reason for each group.",
          "Confirm the sitemap lists live pages only, with no errors or redirects.",
          "Make sure key pages are a few clicks from the homepage, not buried."
        ]
      },
      {
        "heading": "Check the content page by page",
        "paragraphs": [
          "Read your most important pages as a customer would. Does each page answer one clear question or serve one clear purpose, the people-first test in [Google's helpful content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)? Does the title and the first paragraph say what the page is about in plain language? Thin pages that repeat the same short paragraph under a different heading are a common find, and they are worth more attention than any score a tool gives you. While you read, note any missing or duplicated page titles too, and check that images carry descriptive alt text where they matter.",
          "Look for duplication and overlap too. Two pages targeting the same question will compete with each other, and neither will rank as well as one strong page would. Where you find overlap, merge the weaker page into the stronger one and redirect it. Also check for pages with no clear purpose at all, such as old blog posts that never earned a visit. Updating, merging or removing them is part of the audit, not an afterthought."
        ]
      },
      {
        "heading": "Review links and authority honestly",
        "paragraphs": [
          "Export your backlinks from Search Console and look at the pattern, not the total. Which sites link to you, are they relevant to your subject, and do the links sit inside real content? A small set of relevant links from genuine sites is worth more than a long list of directory entries and footer links. Record the strongest links, because they show which pages already have support worth protecting.",
          "Then look at your internal links. Important pages should receive links from related pages on your own site, with anchor text that describes what the reader will find. Orphan pages, pages with no internal links pointing at them, are easy to miss and easy to fix, and reconnecting them helps Google find pages it may have missed, a point [Ahrefs' audit guide](https://ahrefs.com/blog/seo-audit/) makes in its internal links step. If you also want a deeper method for judging the links pointing at your site, our guide to [link audit SEO](/blog/link-audit-seo) explains how to group and judge them properly."
        ]
      },
      {
        "heading": "Turn the findings into a fix list",
        "paragraphs": [
          "Score each check as pass, fix, or investigate, then sort the fixes by impact. Indexing problems on money pages come first, because nothing else matters until those pages can be found. After that, fix the content overlaps and the thin pages, then the on page basics, then the link gaps. Give each fix an owner and a date, even if the owner is you and the date is next week.",
          "Finish by writing down what good looks like, so the next audit has something to compare against. Note the number of indexed pages, the top pages by clicks, and the pages that bring in enquiries or sales. When you run the template again in a few months, you will see whether the fixes moved those numbers. That comparison is the real value of the template: it turns an audit from a one off report into a record of progress."
        ],
        "bullets": [
          "Fix indexing problems on money pages before anything else.",
          "Then fix content overlaps, thin pages and on page basics.",
          "Give every fix an owner and a date, even if both are you.",
          "Record the baseline numbers so the next audit shows real progress."
        ]
      }
    ],
    "faqs": [
      {
        "q": "How long does an SEO audit take?",
        "a": "A small site of a few dozen pages can be audited properly in a day. A larger site with hundreds or thousands of pages takes longer, because you should sample pages by type rather than reading every one. The template keeps the time honest: you work through the checks in order and stop when the list is complete."
      },
      {
        "q": "Do I need paid tools to use this template?",
        "a": "No. Google Search Console covers indexing, performance and Core Web Vitals, and a careful read of your own pages covers the content checks. Paid tools help with backlink data and crawling large sites, but they are not required to run a useful audit on a small or medium site."
      },
      {
        "q": "How often should I audit my site?",
        "a": "A full audit every six months is enough for most sites, with a shorter check after any redesign, migration or content change. If rankings drop suddenly or pages disappear from search, run the crawling and indexing section straight away rather than waiting for the next scheduled audit."
      },
      {
        "q": "What is the difference between an audit template and an audit checklist?",
        "a": "They overlap. Think of the template as the document you record results in, with rows for checks and columns for findings and actions, and the checklist as the list of checks themselves. Our [SEO audit checklist](/blog/seo-audit-checklist) covers the same checks in a step by step format."
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: SEO starter guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      },
      {
        "label": "Ahrefs: How to do an SEO audit in 13 easy steps",
        "url": "https://ahrefs.com/blog/seo-audit/"
      },
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Google Search Central: Build and submit a sitemap",
        "url": "https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap"
      }
    ],
    "relatedService": {
      "href": "/services/seo",
      "label": "See our SEO service"
    }
  },
  {
    "slug": "link-audit-seo",
    "image": "/blog/link-audit-backlink-review.webp",
    "imageAlt": "Backlink audit review sorting healthy green links from faded broken links above a dashboard panel",
    "title": "Link Audit SEO: How to Review Your Backlink Profile Properly",
    "seoTitle": "Link Audit SEO: Review Your Backlink Profile",
    "metaDescription": "A link audit shows which backlinks help your site and which ones are noise. Learn how to export, group and judge your links, and when to leave them alone.",
    "excerpt": "A link audit is a structured review of every site linking to yours. It shows which links help, which are harmless noise, and which few genuinely deserve action.",
    "category": "Link Building",
    "keyword": "link audit seo",
    "publishDate": "2026-12-05",
    "updatedDate": "2026-12-24",
    "readingMinutes": 7,
    "intro": [
      "A link audit is a structured review of the websites linking to yours, done so you can see which links help your rankings, which are harmless noise, and which few genuinely deserve action. Most site owners never do one until something goes wrong: a ranking drop, a [manual action](https://support.google.com/webmasters/answer/2604824), or a frightening score from a backlink tool. By then they are working under pressure, which is the worst time to judge hundreds of links.",
      "I run link audits for clients as routine maintenance inside our [SEO service](/services/seo), and the process below is the one I use. It takes an export, some grouping, and honest judgement page by page. The goal is not a perfect profile. No real website has one. The goal is to know what you have, to remove or disavow only what truly needs it, and to stop worrying about the rest."
    ],
    "keyTakeaways": [
      "A link audit reviews your whole backlink profile in groups, not link by link.",
      "Export from Search Console and one backlink tool, then group by domain.",
      "Judge links by relevance, placement and pattern, not by a single tool score.",
      "Most low quality links are harmless noise that Google already ignores.",
      "Disavow is a last resort, mainly for manual actions or clear link schemes."
    ],
    "sections": [
      {
        "heading": "What a link audit actually is",
        "paragraphs": [
          "A link audit answers three questions: who links to you, what kind of pages those links sit on, and whether the pattern looks natural or manufactured. It is not a hunt for a magic number. A site with fifty good referring domains and a clean pattern can outrank a site with five hundred messy ones, because relevance and trust matter more than volume.",
          "The audit also gives you a baseline. Once you know which pages attract links and which domains link to you most, you can protect the good links when you redesign or move pages, and you can see whether new link building is adding anything useful. Without that baseline, every report looks like a new problem."
        ]
      },
      {
        "heading": "Export and group your links",
        "paragraphs": [
          "Start by exporting your links from Google Search Console, which shows the links Google has actually seen, and from one backlink tool, which usually finds more. Put them together and group by linking domain, not by individual link. A site with one domain linking to you from fifty pages is one relationship, and it should be judged once, not fifty times.",
          "Then group the domains by type: real sites in your niche, directories, forums, social profiles, scraper sites, and anything you do not recognise. This grouping turns a list of thousands of links into a few dozen groups you can work through in an afternoon. Record the biggest groups first, because a pattern that affects a hundred links matters more than a single odd one."
        ],
        "bullets": [
          "Export from Search Console and one backlink tool, then combine the lists.",
          "Group by linking domain, so one site counts once however many links it has.",
          "Sort domains into types: niche sites, directories, forums, scrapers, unknown.",
          "Work through the biggest groups first, where patterns matter most."
        ]
      },
      {
        "heading": "Judge links by pattern, not by score",
        "paragraphs": [
          "Open a sample of pages from each group and read them like a visitor. Would a real person ever land on that page? Does the article read as if it was written for a reader, or was it assembled around a link? Is your link inside useful content, or in a footer, sidebar or author box that repeats across the whole site? Those answers tell you more than any toxicity score.",
          "Then check the [anchor text](/blog/what-is-anchor-text) across the whole profile. A natural profile has a mix: brand names, plain URLs, generic phrases like click here, and only some keyword rich anchors. A profile where the same commercial phrase repeats dozens of times is a pattern worth investigating, because it suggests the links were built rather than earned. Our guide to [toxic backlinks](/blog/what-is-a-toxic-backlink) explains the warning signs in more detail, and it is worth reading alongside this audit."
        ]
      },
      {
        "heading": "What to do with the links you flag",
        "paragraphs": [
          "Most flagged links need no action at all. Scraper sites, weak directories and old blog comments are the normal mess that collects around any website, and [Google is built to ignore them](https://ahrefs.com/blog/toxic-backlinks/). Deleting or disavowing at random can remove links that were doing no harm, and it burns time you could spend building links that actually help.",
          "For the small group that genuinely worries you, try removal first. Contact the site owner and ask for the link to be removed, and keep a note of what you asked and when. That record matters if you ever need to show Google you tried. Only consider a [disavow file](https://support.google.com/webmasters/answer/9044175) when there is a manual action, or a clear scheme of links you bought or built that cannot be removed, the pattern [Google's spam policies](https://developers.google.com/search/docs/essentials/spam-policies) treat as link spam. Keep the file narrow and precise, listing domains rather than single URLs where the whole domain is the problem."
        ]
      },
      {
        "heading": "When to leave links alone",
        "paragraphs": [
          "Leave a link alone when it comes from a real site, even a small one, and sits inside relevant content. Leave it alone when a tool scores it badly but you can see no pattern of manipulation behind it. And leave it alone when the only evidence against it is a score: tools apply their own rules, and Google does not use those scores to rank your site.",
          "Repeat the audit every few months, and always after changing agencies or buying link building. Compare the new export with the last one and look for sudden bursts, strange anchor text and domains you do not recognise. A profile that grows steadily, with varied anchors and relevant sources, is exactly what a healthy site looks like, and a regular audit is how you prove it to yourself."
        ],
        "bullets": [
          "Real sites with relevant content are worth keeping, whatever a tool says.",
          "A bad score alone, with no pattern behind it, is not a reason to act.",
          "Audit every few months and after any change of agency or link campaign.",
          "Compare exports over time and watch for bursts and unfamiliar domains."
        ]
      }
    ],
    "faqs": [
      {
        "q": "How often should I audit my backlinks?",
        "a": "Every few months is enough for most sites, plus a check after changing agencies, buying link building, or receiving a manual action. A sudden ranking drop that matches a link campaign is also a good reason to run one straight away."
      },
      {
        "q": "How many bad links does it take to hurt a site?",
        "a": "There is no fixed number, because Google judges patterns rather than counting individual links. A handful of junk links pointing at a normal site is rarely a problem. A large, deliberate scheme with repeated commercial anchor text is a different matter, and that is what an audit is designed to find."
      },
      {
        "q": "Should I disavow links a tool marks as toxic?",
        "a": "No, not on the strength of a score alone. Toxicity scores are created by third party tools using their own rules, and Google does not use them. Reserve disavow for a manual action or a clear link scheme you cannot remove, and be precise about which domains you include."
      },
      {
        "q": "What is the difference between a link audit and checking toxic backlinks?",
        "a": "A link audit is the full review of your whole profile: who links to you, what the pattern looks like, and what to do about it. Checking toxic backlinks is one step inside that review, focused on the links a tool has flagged. Our guide to toxic backlinks covers that step in detail if you want to understand the warning signs first."
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: Spam policies for Google web search",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search: Disavow links to your site",
        "url": "https://support.google.com/webmasters/answer/9044175"
      },
      {
        "label": "Google Search Central: How to make your links crawlable",
        "url": "https://developers.google.com/search/docs/crawling-indexing/links-crawlable"
      },
      {
        "label": "Google Search Central: Qualify your outbound links to Google",
        "url": "https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links"
      },
      {
        "label": "Google Search: Manual Actions report",
        "url": "https://support.google.com/webmasters/answer/2604824"
      },
      {
        "label": "Ahrefs: Toxic backlinks",
        "url": "https://ahrefs.com/blog/toxic-backlinks/"
      }
    ],
    "relatedService": {
      "href": "/link-building",
      "label": "See our link building service"
    }
  },
  {
    "slug": "digital-pr-campaigns",
    "image": "/blog/digital-pr-campaign-coverage.webp",
    "imageAlt": "Digital PR campaign with a megaphone broadcasting to press article cards linked back to a brand",
    "title": "Digital PR Campaigns: How to Earn Press Coverage and Links",
    "seoTitle": "Digital PR Campaigns: Earn Press Coverage and Links",
    "metaDescription": "Digital PR campaigns earn links by giving journalists something worth covering. Learn how to find an angle, build the asset and pitch it without spam.",
    "excerpt": "A digital PR campaign earns links by giving journalists something worth covering: data, a story, or a genuinely useful resource. Here is how to run one properly.",
    "category": "Link Building",
    "keyword": "digital pr campaigns",
    "publishDate": "2026-12-06",
    "updatedDate": "2026-12-17",
    "readingMinutes": 7,
    "intro": [
      "A digital PR campaign is a planned effort to earn press coverage and links by giving journalists something worth writing about. That something is usually new data, a clear story, or a resource that helps their readers. The coverage brings links, brand mentions and referral traffic, and because a journalist chose to publish it, those links carry a weight that bought placements rarely match.",
      "I have watched plenty of campaigns fail for the same reason: they started with the link and worked backwards. A survey with leading questions, a ranking nobody asked for, or a press release dressed up as news will not earn coverage from a good journalist. This guide explains how to build a campaign around something genuinely newsworthy, and how to [pitch it without becoming spam](/blog/guest-post-outreach-email-template)."
    ],
    "keyTakeaways": [
      "Digital PR earns links by giving journalists something worth covering.",
      "The angle comes first: new data, a clear story, or a useful resource.",
      "One strong asset beats five thin ones, so build it properly.",
      "Pitch real journalists with a short, relevant email, not a blast list.",
      "Measure coverage, links and referral traffic, then learn from the result."
    ],
    "sections": [
      {
        "heading": "What digital PR actually is",
        "paragraphs": [
          "Digital PR sits between traditional public relations and link building. Traditional PR chases brand mentions in print and broadcast. Link building chases links from websites. Digital PR does both at once: it earns coverage on news sites and blogs, and that coverage usually includes a link back to your site, because the journalist needs somewhere to send readers for the full story or the data.",
          "The key difference from ordinary [link building](/link-building) is who decides. In a guest post or a niche edit, you agree the placement with a site owner. In digital PR, a journalist decides your story is worth publishing. That independence is exactly why the links are valuable, and why the work is harder. You cannot buy the decision, so the story has to earn it."
        ]
      },
      {
        "heading": "Finding an angle worth covering",
        "paragraphs": [
          "A good angle is new, specific, or surprising in a way that matters to a real audience. New data is the most reliable source, and the industry agrees: [BuzzStream's digital PR statistics](https://www.buzzstream.com/blog/digital-pr-statistics/) put pitching data-led content as the most common tactic, used by 95.9% of digital PRs surveyed. Typical sources include a survey of your customers, an analysis of your own sales or search data, or public data you have organised into a clear finding. A local angle works well too, because regional journalists need stories about their own area and national outlets need examples that make a trend concrete.",
          "Test the angle before you build anything. Would a journalist in your niche run this story, and would their readers care? If the answer depends on the reader already caring about your brand, it is not an angle, it is an advert. The strongest campaigns I have seen start from a question the audience already asks, then answer it with evidence nobody else has published."
        ]
      },
      {
        "heading": "Building the asset properly",
        "paragraphs": [
          "Once the angle is set, build one strong asset around it. That might be a short report with clear charts, an interactive page that lets readers explore the data, or a well written guide that answers the question better than anything else available. The asset lives on your site, because that is where the links should point, and it should be complete enough that a journalist can write their story from it without chasing you for basics.",
          "Keep the asset honest, in line with [Google's helpful content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content). Show your method, say how many people you surveyed or where the data came from, and do not hide the limits of what you found. Journalists check sources, and a campaign that falls apart under one question does more damage than no campaign at all. If you want the wider comparison first, our guide to [digital PR versus link building](/blog/digital-pr-vs-link-building) explains where the two approaches overlap and where they part ways."
        ],
        "bullets": [
          "Build one strong asset, not five thin ones.",
          "Host it on your site so coverage links back to you.",
          "Show your method and your data source, and state the limits honestly.",
          "Make sure a journalist can write the story from the asset alone."
        ]
      },
      {
        "heading": "Pitching journalists without becoming spam",
        "paragraphs": [
          "Find the journalists who actually cover your topic, read their recent work, and pitch them individually. Relevance is not optional: [BuzzStream's roundup of journalist research](https://www.buzzstream.com/blog/digital-pr-statistics/) reports that 88% of journalists immediately disregard pitches that do not match their coverage area. The email should be short: one line that says what is new, one line that says why their readers would care, and a link to the asset. No attachments, no long press release pasted into the body, and no follow up that just repeats the first email.",
          "Timing matters more than volume. A story tied to a season, an event, or a news cycle has a window, and pitching after that window closes wastes the work. Send the pitch, wait a few days, send one polite follow up with something new added, such as a fresh quote or a local angle, and then move on. [Cision research compiled by BuzzStream](https://www.buzzstream.com/blog/digital-pr-statistics/) found 64% of journalists believe you should only follow up once. A list of five hundred journalists who never asked to hear from you is not outreach, it is spam, and it will earn your domain a reputation you do not want."
        ]
      },
      {
        "heading": "Measuring what actually worked",
        "paragraphs": [
          "Count three things: coverage, links, and referral traffic. That matches how practitioners judge campaigns: [BuzzStream's digital PR statistics](https://www.buzzstream.com/blog/digital-pr-statistics/) rank number of quality links as the top success metric at 85.1%, ahead of total mentions at 72.3%. Coverage is every article that mentioned the campaign, whether it linked or not, because mentions build the brand even without a link. Links are the placements that point back to your site, and you should check that they work and that they point at the right page. Referral traffic shows whether readers actually clicked through, which is the honest test of whether the story interested anyone.",
          "Then write down what you learned before the next campaign. Which angle got replies, which journalists responded, and which asset format was easiest to cover? Digital PR improves with each run, because you build a list of journalists who trust your data and a sense of which stories land. The campaigns that look effortless from the outside are usually the fifth or sixth attempt, not the first."
        ],
        "image": "/blog/digital-pr-coverage-example-mock.webp",
        "imageAlt": "Mock-up of earned press coverage: a regional news article about survey findings linking back to the full data published by SEODilated, beside coverage, link and referral traffic measures",
        "imageCaption": "Illustration: a rendered mock-up of earned press coverage with a link back to the asset, not a screenshot."
      }
    ],
    "faqs": [
      {
        "q": "How much does a digital PR campaign cost?",
        "a": "It varies widely, because the cost is the time spent on research, data, design and pitching. A small campaign built around your own data can be run in house for little more than staff time. Larger campaigns with original surveys and interactive assets cost more, because each part needs real work. There is no standard price, and anyone quoting one without asking about the angle is guessing."
      },
      {
        "q": "How long does a digital PR campaign take?",
        "a": "A simple data campaign can go from idea to pitch in a few weeks. Larger campaigns with surveys or original research take longer, because collecting and checking data cannot be rushed. Coverage itself usually lands within days of the pitch if the story is timely, and it can keep trickling in for weeks after."
      },
      {
        "q": "Do digital PR links help SEO?",
        "a": "Yes, when they come from real publications and relevant coverage. A link from a news site that chose to cover your story is a strong, natural signal, and it often brings referral traffic too. Links from low quality sites that republish press releases add far less, which is why the quality of the coverage matters more than the count."
      },
      {
        "q": "Is digital PR better than link building?",
        "a": "It is different, not simply better. Digital PR earns links through newsworthy stories, while link building earns them through outreach to relevant sites. Most mature campaigns use both: digital PR for high authority coverage and brand mentions, link building for steady, targeted placements. Our [comparison of digital PR versus link building](/blog/digital-pr-vs-link-building) explains the trade offs in detail."
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Google Search Central: Spam policies for Google web search",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search Central: How to make your links crawlable",
        "url": "https://developers.google.com/search/docs/crawling-indexing/links-crawlable"
      },
      {
        "label": "BuzzStream: Digital PR statistics and trends",
        "url": "https://www.buzzstream.com/blog/digital-pr-statistics/"
      }
    ],
    "relatedService": {
      "href": "/link-building",
      "label": "See our link building service"
    }
  },
  {
    "slug": "what-is-anchor-text",
    "image": "/blog/anchor-text-link-example.webp",
    "imageAlt": "Highlighted anchor text inside an article with a link icon and an arrow to another relevant page",
    "title": "What Is Anchor Text? A Plain Guide with Real Examples",
    "seoTitle": "What Is Anchor Text? A Plain Guide with Examples",
    "metaDescription": "Anchor text is the clickable words in a link. Learn the main types, how Google reads them, and how to write natural anchors that help readers and rankings.",
    "excerpt": "Anchor text is the clickable words in a link. It tells readers where the link goes and helps Google understand the linked page, so getting it right matters.",
    "category": "Link Building",
    "keyword": "what is anchor text",
    "publishDate": "2026-12-07",
    "updatedDate": "2026-12-25",
    "readingMinutes": 6,
    "intro": [
      "Anchor text is the clickable words in a hyperlink: the blue underlined phrase you click to move from one page to another. It matters for two reasons. First, it tells the reader what they will find if they click, so it is a small promise about the page on the other side. Second, it gives search engines a clue about what the linked page is about, because the words people use to link to a page often describe it accurately.",
      "Most people use anchor text every day without thinking about it, and most of the time that is fine. It only becomes a problem when it is manipulated at scale, usually by repeating the same commercial phrase across dozens of links. This guide explains the main types of anchor text, how Google reads them, and how to write anchors that help readers first and rankings second."
    ],
    "keyTakeaways": [
      "Anchor text is the clickable words in a link, and it describes the destination.",
      "The main types are branded, generic, exact match, partial match and naked URLs.",
      "A natural profile mixes all types instead of repeating one phrase.",
      "Repeating the same commercial anchor across many links looks manipulated.",
      "Good anchors help readers first and describe the linked page honestly."
    ],
    "sections": [
      {
        "heading": "What anchor text is, in plain terms",
        "paragraphs": [
          "When you write a sentence and link part of it to another page, the linked words are the anchor text. In a sentence like read our [guide to link audits](/blog/link-audit-seo), the words guide to link audits are the anchor if they carry the link. The rest of the sentence is context. A reader who clicks should land on a page that matches what the anchor promised, and a search engine reading the page uses those words as one signal among many about the destination.",
          "Anchor text exists on your own site and on other sites. [Internal anchors](/blog/internal-linking-strategy) connect your pages to each other. External anchors are the words other sites use when they link to you. You control the first group completely. You influence the second group only through the content you publish and the relationships you build, which is why earning natural anchors matters more than engineering them."
        ]
      },
      {
        "heading": "The main types of anchor text",
        "paragraphs": [
          "Branded anchors use a business or site name, such as SEODilated. Generic anchors use phrases like click here, read more, or this guide. Naked URLs use the raw address itself, such as www.example.com. Exact match anchors repeat the keyword the linked page targets, and partial match anchors include the keyword inside a longer phrase, such as a practical guide to link audits. [Ahrefs' anchor text glossary](https://ahrefs.com/seo/glossary/anchor-text) classifies the same core types: exact match, partial match, branded, generic and naked URL.",
          "None of these types is good or bad on its own. A natural link profile contains all of them, because real people link in different ways. The problem starts when one type dominates, especially exact match. If fifty sites all link to your page with the same commercial phrase, that pattern suggests [the links were arranged, not earned](/blog/what-is-a-toxic-backlink), and [Google's spam policies](https://developers.google.com/search/docs/essentials/spam-policies) treat that kind of manipulation seriously."
        ],
        "bullets": [
          "Branded: the business or site name.",
          "Generic: click here, read more, this guide.",
          "Naked URL: the raw web address as the link.",
          "Exact match: the keyword the page targets, repeated word for word.",
          "Partial match: the keyword inside a longer, natural phrase."
        ]
      },
      {
        "heading": "How Google reads anchor text",
        "paragraphs": [
          "Google uses anchor text as one signal about the linked page, alongside the content of the page itself, the links pointing at it, and many other factors. A relevant anchor helps Google understand what a page covers, especially when the linking page is itself relevant to the topic. But anchor text is a supporting signal, not a ranking switch, and it cannot rescue a page whose content does not deserve to rank. [Google's link best practices](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) ask for anchor text that is descriptive, reasonably concise and relevant to both the page it sits on and the page it links to. Anchor text is also separate from link attributes, which our [dofollow vs nofollow guide](/blog/dofollow-vs-nofollow-links) explains.",
          "That is why over optimising anchors backfires. Years ago, repeating a keyword in every anchor was a common tactic, and it worked until Google learned to recognise the pattern. Today, a profile full of identical commercial anchors is a red flag, while a varied profile built from real mentions looks like what it is: a site people link to because it is useful."
        ]
      },
      {
        "heading": "Writing natural anchors on your own site",
        "paragraphs": [
          "On your own site, write anchors that describe the destination in a few honest words. Link the phrase that a reader would naturally expect to click, and make sure the linked page delivers on it. If you link the words pricing guide, the page should be a pricing guide, not a sales page with a passing mention of prices. That honesty is what keeps readers clicking your links instead of learning to ignore them.",
          "Vary the wording where the same destination is linked more than once. You do not need a different phrase every time, but linking the same page with the same keyword phrase from every page on your site looks mechanical. Use the natural wording of each sentence instead, and link only where the reader would genuinely benefit from following the link. A page with twenty internal links, most of them forced, is harder to use than a page with five well chosen ones."
        ]
      },
      {
        "heading": "Common anchor text mistakes to avoid",
        "paragraphs": [
          "The most common mistake is repeating the same money keyword across every link you build or buy. It is easy to do, because it feels logical: if the page targets a phrase, surely every link should use it. In practice, that is the fastest way to make a link profile look manufactured, and it is one of the first things an auditor checks. Our link audit guide shows how to spot this pattern in your own profile. It is also why our [link building service](/link-building) does not repeat one commercial anchor across placements.",
          "Other mistakes are smaller but still worth fixing. Click here on its own tells the reader nothing, so pair it with a description or replace it. Google names click here and read more as too generic in its [link best practices](https://developers.google.com/search/docs/crawling-indexing/links-crawlable). Long anchors that swallow a whole sentence are hard to read and harder to trust. And anchors that promise one thing and deliver another, such as linking free guide to a signup form, break trust with the reader. Write anchors the way you would want them written if you were the reader, and the rankings will take care of themselves more often than not.",
          "Dutch readers often ask wat is een anchor tekst, and the answer is the same in any language: the clickable words that describe where a link leads. That is why anchor review belongs in every seo audit checklist, and why it also matters for aeo services, because AI answer systems read link context when they decide which pages to cite. Clear, honest anchors help readers, search engines and AI systems understand your pages in the same way."
        ],
        "bullets": [
          "Do not repeat the same commercial phrase across many links.",
          "Avoid bare click here anchors with no description of the destination.",
          "Keep anchors short: a few words, not a whole sentence.",
          "Never promise one thing in the anchor and deliver another on the page."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Does anchor text affect rankings?",
        "a": "Yes, it is one signal among many. Relevant anchor text helps Google understand what the linked page covers, especially when the linking page is relevant too. But it cannot rescue a weak page, and over optimised anchors can hurt, because a profile full of identical commercial phrases looks manipulated."
      },
      {
        "q": "What is the best type of anchor text?",
        "a": "There is no single best type. A natural profile mixes branded, generic, partial match and naked URL anchors, because real people link in different ways. The best anchor for any single link is the phrase that honestly describes the destination and fits the sentence it sits in."
      },
      {
        "q": "How many exact match anchors are too many?",
        "a": "There is no fixed number, because Google judges the pattern across the whole profile. A few exact match anchors from relevant sites are normal. Dozens of identical commercial anchors, especially from links you arranged, form a pattern that looks manufactured. Keep exact match anchors a small share of the whole, and let most links use natural wording."
      },
      {
        "q": "Should I change the anchor text of links I already have?",
        "a": "Usually no. Changing anchors on links you control, such as internal links, is fine and often worth doing. But asking other sites to change their anchors looks odd, rarely works, and draws attention to links that were probably fine as they were. Fix the pattern going forward instead of rewriting history."
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: Qualify your outbound links to Google",
        "url": "https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links"
      },
      {
        "label": "Google Search Central: How to make your links crawlable",
        "url": "https://developers.google.com/search/docs/crawling-indexing/links-crawlable"
      },
      {
        "label": "Google Search Central: Spam policies for Google web search",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search Central: SEO starter guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      },
      {
        "label": "Ahrefs: What is anchor text?",
        "url": "https://ahrefs.com/seo/glossary/anchor-text"
      }
    ],
    "relatedService": {
      "href": "/link-building",
      "label": "See our link building service"
    }
  },
  {
    "slug": "broken-link-building",
    "image": "/blog/broken-link-building-fix.webp",
    "imageAlt": "Broken chain link on a web page being repaired and replaced with a working link to a helpful resource",
    "title": "Broken Link Building: Find Dead Links and Replace Them",
    "seoTitle": "Broken Link Building: Find Dead Links, Earn Links",
    "metaDescription": "Broken link building means finding dead links on other sites and offering your page as a replacement. Learn the full process, from finding targets to pitching.",
    "excerpt": "Broken link building means finding dead links on other sites and offering your page as a replacement. It works because you help the site owner fix a real problem.",
    "category": "Link Building",
    "keyword": "broken link building",
    "publishDate": "2026-12-08",
    "updatedDate": "2026-12-26",
    "readingMinutes": 7,
    "intro": [
      "[Broken link building](/link-building) is a simple idea: find a link on someone else's website that no longer works, then offer your page as a replacement. The site owner gets a dead link fixed, their readers stop hitting an error page, and you earn a link from a relevant page. Everyone gains something, which is why this tactic has lasted while so many link building tricks have not.",
      "It works best when you already have a genuinely useful page to offer, the kind of [helpful, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) Google asks sites to publish. If your page is a thin rewrite of the dead one, the site owner has no reason to accept, and you will burn a contact for nothing. This guide walks through the full process: finding broken links worth replacing, checking the fit, and [writing a pitch that gets a yes](/blog/guest-post-outreach-email-template)."
    ],
    "keyTakeaways": [
      "Broken link building replaces a dead link with your working page.",
      "It works because you fix a real problem for the site owner.",
      "Target resource pages and guides in your niche, not random sites.",
      "Your replacement page must be at least as good as the dead one.",
      "A short, specific pitch beats a long template every time."
    ],
    "sections": [
      {
        "heading": "What broken link building is",
        "paragraphs": [
          "Every website accumulates dead links over time. Pages move, sites close, and resources disappear, but the links pointing at them stay behind. A visitor who clicks one lands on an error page, and the site owner usually has no idea it is there. Broken link building is the practice of finding those dead links, then contacting the owner with a working replacement.",
          "The replacement should be your page, but only when it genuinely fits. If the dead link pointed at a guide to winter pruning, your replacement should be a guide to winter pruning, not a product page that mentions pruning once. The fit is the whole tactic. A site owner who receives a relevant replacement is being helped. One who receives an irrelevant pitch is being spammed, and links created mainly to manipulate rankings fall foul of [Google's spam policies](https://developers.google.com/search/docs/essentials/spam-policies)."
        ]
      },
      {
        "heading": "Finding broken links worth replacing",
        "paragraphs": [
          "Start with resource pages, guides and roundups in your niche, because those pages link out the most and are the most likely to contain dead links. [Ahrefs' broken link building guide](https://ahrefs.com/blog/broken-link-building/) makes the same point: resource pages are rarely updated, so they often link to dead resources. A backlink tool can show you which links on a page return errors, and a browser extension that highlights broken links will do the same job while you browse. Work through a short list of the best pages in your niche rather than scanning the whole internet.",
          "Judge each dead link before you pitch it. Check what the dead page used to be, using an archived copy if you need to, and ask whether your page covers the same ground properly. A dead link on a page with real traffic and a clear topic is worth more than ten on abandoned blogs. Record the page, the dead URL, and what it used to contain, so your pitch can be specific."
        ],
        "bullets": [
          "Target resource pages, guides and roundups in your niche first.",
          "Use a backlink tool or a broken link checker to find dead links.",
          "Check what the dead page used to contain before you pitch.",
          "Prioritise dead links on pages with real traffic and a clear topic."
        ]
      },
      {
        "heading": "Checking the page is a good fit",
        "paragraphs": [
          "Before you write anything, read the page that holds the dead link. Does your page belong there? Would a reader of that page genuinely benefit from clicking through to yours? If the answer is not a clear yes, move on. Pitching a weak fit wastes your time and the site owner's, and a few irrelevant pitches will teach editors to ignore your emails entirely.",
          "Also check the site itself. Is it still maintained, with recent articles and a real audience? Does it link out to other resources, or is your dead link the only outbound link on the page? A maintained site that links generously is a good target. A site that has not been updated in years, or that exists mainly to sell links, is not worth the effort, whatever its scores say."
        ]
      },
      {
        "heading": "Writing the pitch",
        "paragraphs": [
          "Keep the pitch short and specific. Say which page you were reading, which link is broken, and what it used to point to. Then offer your page as a replacement, with one line explaining why it fits. That is the whole email. Site owners receive plenty of vague outreach, and a message that names the exact broken link proves you actually looked at their site.",
          "Do not dress the pitch up as a favour you are doing out of kindness, and do not pretend you stumbled on the link by accident when you clearly searched for it. Honesty reads better than flattery. One polite follow up after a week is reasonable. After that, move on. A no, or no reply, is part of the process, and a second follow up rarely changes it."
        ]
      },
      {
        "heading": "What to do when it works, and when it does not",
        "paragraphs": [
          "When a site owner accepts, check the live link once it is placed. Confirm it points at the right page, uses [sensible, descriptive anchor text](https://developers.google.com/search/docs/crawling-indexing/links-crawlable), and works. Then record it alongside your other placements, whether earned this way or placed on [publisher sites that accept guest posts](/websites), and send a short thank you. That small courtesy is how a one off replacement becomes a relationship, and the next time you publish a useful resource, that editor is far more likely to link to it without being asked.",
          "When it does not work, learn from the pattern rather than the single rejection. If nobody replies, your targets may be wrong or your pitch may be too long. If owners reply but decline, your replacement page may not be good enough yet, and improving it is a better use of time than sending more emails. Broken link building rewards patience and good content, not volume, and the results compound as your resource pages improve. Treat it as one route inside a wider [how to build backlinks](/blog/how-to-build-backlinks) approach, not a tactic to run on its own."
        ],
        "bullets": [
          "Check every accepted link once it is live, then record it.",
          "Send a short thank you: it builds the relationship for next time.",
          "If replies are rare, review your targets and shorten your pitch.",
          "If owners decline, improve the replacement page before pitching more."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Is broken link building still effective?",
        "a": "Yes, because it is based on helping rather than tricking. Websites always accumulate dead links, and owners are usually glad to have them pointed out with a working replacement ready. It works best in niches with plenty of resource pages, and it works poorly when the replacement content is thin or irrelevant."
      },
      {
        "q": "Do I need paid tools for broken link building?",
        "a": "Paid tools make it faster, because they can scan pages for dead links in bulk. But you can start with free options: browser extensions that highlight broken links, and a manual check of resource pages in your niche. The expensive part is not finding the links, it is having a replacement page worth linking to."
      },
      {
        "q": "How many broken link pitches should I send?",
        "a": "Fewer than most guides suggest. Ten careful pitches to well chosen pages will beat a hundred generic ones, because each pitch is specific and each replacement is a genuine fit. Start small, watch the reply rate, and scale only the approach that is actually getting links placed."
      },
      {
        "q": "What if my page is not as good as the dead one?",
        "a": "Then improve it before you pitch, or pick a different dead link. Site owners compare your page with what the dead link used to offer, and a weaker replacement will be declined. A page that is genuinely better than the original, or at least as good, is the reason this tactic works at all."
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: How to make your links crawlable",
        "url": "https://developers.google.com/search/docs/crawling-indexing/links-crawlable"
      },
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Google Search Central: Spam policies for Google web search",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Ahrefs: Broken Link Building: The Complete Guide",
        "url": "https://ahrefs.com/blog/broken-link-building/"
      }
    ],
    "relatedService": {
      "href": "/link-building",
      "label": "See our link building service"
    }
  },
  {
    "slug": "how-to-write-a-guest-post",
    "image": "/blog/how-to-write-a-guest-post.webp",
    "imageAlt": "Writer drafting a guest post on a laptop and sending the finished article to a publisher website",
    "title": "How to Write a Guest Post Editors Actually Want to Publish",
    "seoTitle": "How to Write a Guest Post Editors Want to Publish",
    "metaDescription": "Writing a guest post that gets published starts before you type a word. Learn how to pick the angle, match the site, and write an article editors accept.",
    "excerpt": "A guest post gets published when it helps the host site's readers. Pick the right angle, match the site's standards, and write something only you could have written.",
    "category": "Guest Posting",
    "keyword": "how to write a guest post",
    "publishDate": "2026-12-09",
    "updatedDate": "2026-12-27",
    "readingMinutes": 7,
    "intro": [
      "Writing a guest post that gets published starts before you type a word. It starts with choosing a site whose readers you can genuinely help, and an angle that fits what that site already publishes. Editors reject most guest posts for the same two reasons: the topic does not fit their readers, or the article says nothing they have not already published. Both problems are decided before the writing begins.",
      "I have written and placed guest posts for seven years, and the process below is the one I teach new writers on our team. It covers picking the angle, studying the site, structuring the article, and handling edits and follow ups. If you are new to the whole idea, our beginner's guide to [what a guest post is](/blog/what-is-a-guest-post) explains the basics first."
    ],
    "keyTakeaways": [
      "Pick a site and an angle that fits its readers before you start writing.",
      "Study the site's recent articles, tone and guidelines first.",
      "One clear question, answered well, beats a broad topic every time.",
      "Use your own experience: specific detail is what editors accept.",
      "Treat edits as normal, and follow up once, politely, if you hear nothing."
    ],
    "sections": [
      {
        "heading": "Start with the reader, not your link",
        "paragraphs": [
          "Every guest post has two audiences: the editor who decides whether to publish it, and the readers who decide whether to finish it. Both ask the same question, which is what will the reader be able to do differently after reading this? If you cannot answer that in one sentence, the angle needs more work. A post about a problem you actually solved, a process you use every week, or a mistake that cost you time will always beat a general overview of a topic.",
          "Be honest about your motive too. Most people write guest posts partly for the link, and editors know that. The deal works when the article is useful enough that the link is a fair exchange. If the article only exists to carry a link, it also runs against [Google's spam policies](https://developers.google.com/search/docs/essentials/spam-policies) on links created mainly to manipulate rankings, and the editor will see it, and so will the readers. Write the article you would want to read if you found it on that site."
        ]
      },
      {
        "heading": "Study the site before you pitch",
        "paragraphs": [
          "Read at least five recent articles on the target site before you propose anything. Note the length, the structure, the tone, and the kind of examples they use. Check what they have already covered on your topic, so you do not pitch a duplicate, and read their guidelines page if they have one. For example, [Search Engine Journal's editorial guidelines](https://www.searchenginejournal.com/writers-guidelines-for-search-engine-journal/) require posts to be 100% original and pitch free, with a 1,000-word minimum. Editors notice when a writer has done this homework, and they notice just as quickly when one has not.",
          "Then pitch one specific idea, not a vague offer to write anything. A short email works best: the proposed title, two or three lines on what the article will cover, and one line on why it fits their readers. If you have published work elsewhere, link to your best example. Our [guest post outreach email template](/blog/guest-post-outreach-email-template) shows the shape of a pitch that gets replies, with examples you can adapt."
        ],
        "bullets": [
          "Read five recent articles to learn the site's tone and standards.",
          "Check what the site already covered, so you do not pitch a duplicate.",
          "Follow the guidelines page exactly if the site has one.",
          "Pitch one specific idea, with a title and a short outline."
        ]
      },
      {
        "heading": "Structure that editors like",
        "paragraphs": [
          "Start with a short introduction that states the problem and the promise of the article. Follow it with clear headings that match the questions a reader would ask, in the order they would ask them. Short paragraphs, one point each, keep the article readable, and a short list or example under each heading gives the reader something concrete to take away.",
          "End with a conclusion that sums up what to do next, not a sales pitch for your services. Most sites allow a short author bio with a link, and that is where your introduction belongs, not in the body of the article. If you link to your own site inside the article, do it once, where it genuinely helps the reader, and keep the anchor text natural. Our [guide to anchor text](/blog/what-is-anchor-text) explains how to choose wording that reads well and stays safe."
        ]
      },
      {
        "heading": "Writing the draft",
        "paragraphs": [
          "Write in your own voice, using plain language and specific detail. Draw on your own work wherever you can: a client problem you solved, a process you refined, a comparison you actually tested. General advice is easy to find and hard to publish, because every site already has plenty of it. Specific experience is what makes an article worth an editor's time, and it is also what [Google's guidance on helpful, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) asks writers to show: first-hand expertise, not a rewrite of what already ranks.",
          "Keep the length the editor asked for, and do not pad it to hit a word count. If the article is done in fewer words than expected, that is fine, as long as every part of the promise in the introduction is delivered. Read the draft aloud before you send it: awkward sentences, repeated words and missing steps are much easier to hear than to see on screen."
        ]
      },
      {
        "heading": "Editing, submitting and following up",
        "paragraphs": [
          "Expect edits. An editor who asks for changes is an editor who wants to publish your work, so treat their notes as part of the job, not as criticism. Make the changes promptly, keep a note of what you changed, and ask if anything is unclear rather than guessing. A writer who handles edits well gets invited back, and a second invitation is worth more than a first acceptance.",
          "After you submit, wait. Editors are busy, and a week without a reply is normal. One polite follow up after seven to ten days is reasonable. If there is still no reply, move on to the next site rather than chasing the same editor. Once the post is live, share it, reply to comments, and thank the editor. That follow through is what turns a single guest post into an ongoing relationship. If you would rather have the pitching and placement handled for you, our [guest posting service](/guest-posts) covers that work."
        ],
        "bullets": [
          "Treat edits as a sign the editor wants to publish your work.",
          "Make changes promptly and ask when a note is unclear.",
          "Follow up once after seven to ten days, then move on.",
          "Share the published post, reply to comments and thank the editor."
        ]
      }
    ],
    "faqs": [
      {
        "q": "How long should a guest post be?",
        "a": "Follow the site's guidelines first. Where no length is given, a useful guest post is usually long enough to answer its question properly and no longer. For most topics that means a solid, detailed article rather than a short overview, because the editor needs something their readers cannot already find on the site."
      },
      {
        "q": "Can I include a link to my own site in a guest post?",
        "a": "Usually yes, within the site's rules. Most sites allow one relevant link in the body and a link in the author bio. Keep the body link genuinely useful to the reader, use natural anchor text, and follow [Google's guidance on qualifying outbound links](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links) where appropriate. A link that exists only to pass ranking credit should be qualified."
      },
      {
        "q": "What if the editor rejects my guest post?",
        "a": "Rejection is normal, and it is rarely personal. Common reasons are a poor fit for the audience, a topic already covered, or a full publishing queue. Read the feedback if any is given, improve the article, and pitch it to a different site. Do not argue with the editor or resubmit the same article unchanged."
      },
      {
        "q": "How do I find sites that accept guest posts?",
        "a": "Start with sites you already read in your niche, and check whether they publish guest authors or have a write for us page. Our beginner's guide to [what a guest post is](/blog/what-is-a-guest-post) covers the search in more detail, and our [publisher marketplace](/websites) lists sites that accept guest posts. Look for real recent articles and genuine readers, and avoid sites that publish anything for anyone."
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Google Search Central: Spam policies for Google web search",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search Central: Qualify your outbound links to Google",
        "url": "https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links"
      },
      {
        "label": "Search Engine Journal: Rules for guest contributors",
        "url": "https://www.searchenginejournal.com/writers-guidelines-for-search-engine-journal/"
      }
    ],
    "relatedService": {
      "href": "/guest-posts",
      "label": "See our guest post service"
    }
  },
  {
    "slug": "internal-linking-strategy",
    "image": "/blog/internal-linking-hub-and-spoke.webp",
    "imageAlt": "Hub and spoke diagram of internal links on seodilated.com, with the link building page as the hub linking to guest posts, publisher sites, managed link building and related guides",
    "title": "Internal Linking Strategy: Help Google and Readers Find Pages",
    "seoTitle": "Internal Linking Strategy: A Practical Guide",
    "metaDescription": "A good internal linking strategy connects your best pages so readers and search engines find them. Learn how to plan hubs, choose anchors and fix orphans.",
    "excerpt": "Internal links are the paths through your website. A good strategy connects your best pages, helps readers find what they need, and shows Google what matters most.",
    "category": "SEO",
    "keyword": "internal linking strategy",
    "publishDate": "2026-12-10",
    "updatedDate": "2026-12-28",
    "readingMinutes": 7,
    "intro": [
      "An internal linking strategy is a plan for how the pages on your website link to each other. Every internal link is a path, and the paths you build decide which pages readers can reach easily, which pages search engines crawl often, and which pages your site treats as important. A site with no plan still has links, but they grow randomly, and the pages that need the most support are often the ones nobody links to.",
      "I have worked on sites where a brilliant guide sat three clicks from anywhere and earned no traffic, simply because nothing pointed at it. Fixing the links took an afternoon and changed the page's fortunes. This guide explains how to plan your internal links properly: hubs, anchor text, orphan pages, and the maintenance that keeps the structure healthy."
    ],
    "keyTakeaways": [
      "Internal links decide which pages readers and search engines can reach easily.",
      "Plan hub pages for each topic, with supporting pages linking back to them.",
      "Use anchor text that describes the destination honestly.",
      "Fix orphan pages that no other page links to.",
      "Review your links regularly, especially after publishing new content."
    ],
    "sections": [
      {
        "heading": "What internal linking actually does",
        "paragraphs": [
          "Internal links do three jobs at once. For readers, they offer the next step: a related guide, a service page, or the detail behind a claim. For search engines, they show how pages relate to each other and which pages sit at the centre of a topic. And for crawling, they are the routes Google follows to discover new pages, which is why a page with no links pointing at it can sit undiscovered for months. [Google uses links to find new pages to crawl](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) and as a signal when judging how relevant a page is.",
          "That is also why internal linking is one of the cheapest improvements in SEO. It needs no new content, no outreach, and no budget. You are simply connecting pages you already have, in a way that reflects what matters most on your site. The return is real: better crawling, clearer topical structure, and readers who stay longer because the next useful page is one click away."
        ]
      },
      {
        "heading": "Plan hubs before you add links",
        "paragraphs": [
          "Start by choosing hub pages, one for each main topic your site covers. A hub is the strongest, most complete page on that topic: a service page, a detailed guide, or a category page. Every supporting page on the same topic should link back to the hub, and the hub should link out to the best supporting pages. That shape tells Google the hub is the centre of the topic, and it gives readers a natural place to start.",
          "If you have not mapped topics to pages yet, our [keyword research checklist](/blog/keyword-research-checklist) covers that step first. Draw the structure on paper before you touch a single link. List your hubs, list the supporting pages under each one, and mark where the gaps are. You will usually find two problems straight away: supporting pages that never link to their hub, and hubs that link to nothing. Fix those first, because the structure is more important than the number of links. A site with fifty well placed links outperforms a site with five hundred random ones."
        ],
        "bullets": [
          "Choose one hub page per main topic, the strongest page on that topic.",
          "Supporting pages should link back to their hub.",
          "Hubs should link out to the best supporting pages.",
          "Draw the structure first, then add links to match it."
        ]
      },
      {
        "heading": "Choose anchor text that describes the page",
        "paragraphs": [
          "Anchor text is the clickable wording of a link, and on your own site you control it completely. Use wording that tells the reader exactly what they will find: link the phrase that describes the destination, not a vague click here, and not the same keyword phrase from every page. [Google's link best practices](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) put it plainly: good anchor text is descriptive, reasonably concise and relevant to both pages. A reader deciding whether to click should be able to predict the destination from the anchor alone.",
          "Vary the wording naturally. If ten pages all link to [your SEO service](/services/seo) with the same phrase, the pattern looks mechanical, and it wastes the chance to describe the page from different angles. One page might link with our SEO service, another with how we handle technical SEO, and a third with a plain mention of the service in context. Our [guide to anchor text](/blog/what-is-anchor-text) covers the different types in detail, and the same principles apply to internal links."
        ]
      },
      {
        "heading": "Fix orphan and buried pages",
        "paragraphs": [
          "An orphan page is a page that no other page on your site links to. Visitors can only reach it by typing the address or finding it in search, and search engines may not crawl it often. A site audit usually turns up several, often good pages that were published, shared once, and then forgotten. Linking to them from the relevant hub and from related articles is usually all it takes to bring them back into circulation. As [Ahrefs notes in its internal links guide](https://ahrefs.com/seo/glossary/internal-link), an orphan page can still be indexed, but internal links signal its importance to Google and can influence rankings and recrawl frequency.",
          "Buried pages are the related problem: pages that exist in the structure but sit many clicks from the homepage, behind categories nobody visits. Check how many clicks your important pages are from the homepage, and shorten the path where it matters. A service page should be one or two clicks away, not five. Navigation menus, related article blocks and contextual links in the body all help, but the body links matter most, because they carry context with them."
        ]
      },
      {
        "heading": "Keep the structure maintained",
        "paragraphs": [
          "Internal linking is not a one off task. Every new article you publish should link to the relevant hub and to two or three related pages, and older articles should gain a link to the new one where it fits. That habit keeps the structure growing with the site instead of falling behind it, and it takes only a few minutes per article once it becomes routine.",
          "Review the structure every few months, and always after a redesign or a migration. Check for broken internal links, pages that lost their links during a rebuild, and hubs that have grown stale as new supporting pages were added. [Ahrefs recommends auditing internal links regularly](https://ahrefs.com/seo/glossary/internal-link) for exactly these problems: broken links, redirecting URLs and orphan pages. Our [SEO audit template](/blog/seo-audit-template) includes an internal link check in its crawling section, and it is a good place to record what you find. A site whose links are maintained stays easy to use, easy to crawl, and easy to trust, which is exactly what both readers and search engines reward.",
          "A simple way to keep this honest is to run a link audit every few months and compare what you find against your internal linking strategy. The audit shows broken links, orphan pages and hubs that have lost support, while the strategy tells you which pages should be connected first. Fixing the gaps in that order keeps the work focused, instead of turning into random link adding."
        ],
        "bullets": [
          "Link every new article to its hub and to related pages.",
          "Add a link back from older articles where the new page fits.",
          "Check for broken internal links after any redesign or migration.",
          "Review the structure every few months, not once and never again."
        ]
      }
    ],
    "faqs": [
      {
        "q": "How many internal links should a page have?",
        "a": "There is no fixed number. A page should link where the reader would benefit, and nowhere else. A long guide might naturally link to ten related pages, while a short service page might link to three. Forcing links to hit a target number makes pages harder to read, and [Google's guidance](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) is that every page you care about should have a link from at least one other page on your site, placed in context where it helps the reader."
      },
      {
        "q": "Do internal links help rankings?",
        "a": "Yes, in a supporting role. Internal links help search engines discover pages, understand how they relate, and see which pages your site treats as important. They work best alongside good content and relevant external links. On their own they cannot make a weak page rank, but they can make sure a strong page is found and understood."
      },
      {
        "q": "Should every page link back to the homepage?",
        "a": "No. The homepage is already linked from your navigation on every page, so adding more links to it wastes the opportunity to point readers at useful content. Link to the pages that need support and that the reader would genuinely want next, and let the navigation handle the homepage."
      },
      {
        "q": "What is an orphan page, and why does it matter?",
        "a": "An orphan page is a live page that no other page on your site links to. It matters because visitors cannot navigate to it, and search engines may crawl it rarely or not at all. A quick check in your audit will find them, and a link from the relevant hub page and one or two related articles is usually all it takes to fix them."
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: How to make your links crawlable",
        "url": "https://developers.google.com/search/docs/crawling-indexing/links-crawlable"
      },
      {
        "label": "Google Search Central: SEO starter guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      },
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Google Search Central: Build and submit a sitemap",
        "url": "https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap"
      },
      {
        "label": "Ahrefs: What are internal links?",
        "url": "https://ahrefs.com/seo/glossary/internal-link"
      }
    ],
    "relatedService": {
      "href": "/services/seo",
      "label": "See our SEO service"
    }
  },
  {
    "slug": "how-much-do-niche-edits-cost",
    "image": "/blog/niche-edit-cost-comparison.webp",
    "imageAlt": "A balance scale comparing two website pages, one with a green link icon.",
    "title": "How Much Do Niche Edits Cost? What Really Decides the Price",
    "seoTitle": "How Much Do Niche Edits Cost? Price Factors Explained",
    "metaDescription": "Niche edit prices vary widely. Learn what really decides the cost, from site quality and relevance to placement, and how to judge value before you pay.",
    "excerpt": "There is no standard price for a niche edit. Here is what decides what you pay, and how to spot a fair deal.",
    "category": "Link Building",
    "keyword": "how much do niche edits cost",
    "publishDate": "2026-12-11",
    "updatedDate": "2026-12-28",
    "readingMinutes": 7,
    "intro": [
      "A niche edit has no fixed price. Two links that look similar on paper can cost very different amounts, because the price is set by the site, the page, the placement and the work behind it. Anyone who quotes one flat rate for every niche edit is selling a shortcut, not a service. Cost follows quality, and quality is something you can learn to judge before you pay.",
      "In this guide I will walk through the factors that move the price up or down, the warning signs, and the questions to ask before you buy. If you are new to the idea, start with our guide to [what niche edits are and how they work](/blog/what-are-niche-edits), then come back to work out what a fair price looks like."
    ],
    "keyTakeaways": [
      "There is no standard price for a niche edit; the site, page and placement set it.",
      "Relevant, well trafficked sites cost more, and are usually worth it.",
      "In-content links are worth far more than footer or sidebar links.",
      "Harder niches and genuine outreach raise the price.",
      "Judge every offer on relevance, traffic and placement first."
    ],
    "sections": [
      {
        "heading": "What a niche edit is",
        "paragraphs": [
          "A niche edit, also called a link insertion, is a link placed into an existing article. The article is already published and indexed, so the link starts working far sooner than a brand new guest post would. The page already has its own history, its own internal links and, in the best cases, its own traffic. You are buying into a page that already exists rather than waiting for a new one to earn its place.",
          "Because the page already exists, the seller has to do real work: find a relevant page, read it properly, write a natural sentence that fits the article, and persuade the site owner to accept the edit. That effort is part of what you pay for, which is why the cheapest offers are usually the weakest. A link dropped into a random paragraph on an irrelevant page is easy to place, and easy to ignore."
        ]
      },
      {
        "heading": "The website sets most of the price",
        "paragraphs": [
          "The biggest factor is the site you are buying on. A well known publication with a strong link profile, real traffic and a careful editorial team charges more than a small blog, because its links carry more weight. Relevance matters just as much: a link from a site in your own niche is worth more than one from a general site.",
          "Traffic is a useful second check. A page that real people actually visit is a better home for your link than a page that exists only to host links. Check whether the site publishes regularly, whether its articles get shared, and whether it ranks for real search terms in its niche. A site that fails those checks is rarely worth paying for. Our guide to [how much link building costs overall](/blog/how-much-does-link-building-cost) puts them in a wider context."
        ]
      },
      {
        "heading": "Where the link sits",
        "paragraphs": [
          "Placement is the next big price driver. A link in the main body of an article, surrounded by relevant text, is the most valuable kind: it reads naturally and passes the strongest signal. A link buried in a footer, a sidebar or an author bio is worth far less, and it should cost far less. The same is true of a page with dozens of other outgoing links, where your link is one of many and each one counts for less.",
          "Ask exactly where your link will go before you pay. A good provider will tell you the page, paragraph and anchor text; if they will not, that is a warning sign. Contextual, in-content placement is the standard you should expect. A cheap link in a poor spot is not a bargain, it is money spent on something that will not move your rankings."
        ]
      },
      {
        "heading": "Your niche and the outreach",
        "paragraphs": [
          "Some niches are simply harder to buy links in. Finance, health and legal sites guard their editorial standards closely, and their owners get approached constantly. That means more outreach, follow ups and rejections before a link is placed, and the price reflects that work. A niche where site owners rarely reply will always cost more than one where editors welcome contributions.",
          "The outreach method matters too. A link placed through a genuine relationship with a site owner, with a proper pitch and a useful edit, costs more than one bought from a reseller list, because the first kind is real and the second often is not. This is also where [guest posts and niche edits](/blog/guest-posts-vs-niche-edits) differ: a guest post needs a whole new article, while a niche edit needs a good edit on an existing one, but both still need real outreach. Pay for the work, not for a promise."
        ]
      },
      {
        "heading": "How to judge a niche edit",
        "paragraphs": [
          "Before you buy, check three things. First, is the site relevant to your niche and does it publish real content? Second, is the page indexed, with traffic, and ranking for anything? Third, will the link sit in the body of the article with natural anchor text? If the answer to all three is yes, the price is usually fair. If any answer is no, walk away, whatever the price. Before paying, also run the checks in our guide to [how to spot a PBN](/blog/how-to-spot-a-pbn), because a network site can look convincing at first glance.",
          "One strong niche edit is worth more than five weak ones. It is better to buy fewer links on good sites than to spread the same budget across low quality placements that add nothing. If you want help choosing, our [link building service](/link-building) starts with a look at your site and your competitors before we suggest a placement. That is how you spend money on links that actually help."
        ],
        "bullets": [
          "Relevance first: site and page should clearly match your topic.",
          "Real traffic and rankings, not just a high authority score.",
          "In-content placement with natural anchor text, never a footer.",
          "A provider who shows the page and placement before you pay."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Is a niche edit cheaper than a guest post?",
        "a": "Usually, yes, but not always. A guest post needs a whole new article written, pitched and published, while a niche edit only needs a good edit on an existing page, which usually makes it the cheaper option. The exception is a very strong page: a link inside a popular, high quality article can cost more than a guest post on a weaker site."
      },
      {
        "q": "Why do some niche edits cost so little?",
        "a": "Very cheap niche edits usually come from sites built to sell links, with thin content, little real traffic and pages full of outgoing links. The link may be indexed, but it carries little weight. If a price looks too good to be true, check the site first."
      },
      {
        "q": "Should I pay per link or per month?",
        "a": "Pay per link when you want control over each placement. A monthly retainer can work if you trust the provider, but ask for a list of every placement and check each one. Never pay for links you cannot see, and never accept a report that hides the actual pages."
      },
      {
        "q": "How do I know if a niche edit is worth it?",
        "a": "Check the site, the page and the placement. The site should be relevant and publish real content, the page should be indexed with some traffic, and the link should sit naturally in the article body. If all three check out, the price is usually fair. If you are unsure, ask the provider to show you the exact page first."
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: Spam policies",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search Central: Qualify your outbound links",
        "url": "https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links"
      },
      {
        "label": "Google Search Central: SEO starter guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      },
      {
        "label": "Google Search Central: Creating helpful content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      }
    ],
    "relatedService": {
      "label": "See our link building service",
      "href": "/link-building"
    }
  },
  {
    "slug": "what-is-domain-authority",
    "image": "/blog/domain-authority-score.webp",
    "imageAlt": "A website homepage with a rising gauge and link icons.",
    "title": "What Is Domain Authority? A Plain Explanation for Site Owners",
    "seoTitle": "What Is Domain Authority? A Plain Explanation",
    "metaDescription": "Domain Authority is a 1 to 100 score from Moz, not a Google ranking factor. Learn what it measures, why it rises and falls, and how to use it well in practice.",
    "excerpt": "Domain Authority is a 1 to 100 score predicting ranking strength, not a Google ranking factor. Here is what it measures and how to use it.",
    "category": "SEO",
    "keyword": "what is domain authority",
    "publishDate": "2026-12-12",
    "readingMinutes": 7,
    "intro": [
      "Domain Authority, usually shortened to DA, is a score from 1 to 100 that predicts how likely a website is to rank. Moz, an SEO software company, created it, and it is based mainly on the quality and quantity of links pointing to a site. A higher score suggests a stronger site, but it is a third party estimate, not a Google ranking factor, and that distinction matters more than the number itself.",
      "Many site owners treat DA as a grade for their website, and that causes confusion. A new site with a low score is not broken, and a high score guarantees nothing. In this guide I will explain what the score actually measures, how it is calculated in broad terms, and how to use it without being misled. For a related measure, see our guide to [what a good Domain Rating looks like](/blog/what-is-a-good-domain-rating)."
    ],
    "keyTakeaways": [
      "Domain Authority is Moz's 1 to 100 estimate, not a Google factor.",
      "Built from link quality and linking domains; it is logarithmic.",
      "Compare similar sites, never judge one alone.",
      "High DA, no traffic: a warning sign.",
      "Watch traffic and rankings alongside DA."
    ],
    "sections": [
      {
        "heading": "What Domain Authority measures",
        "paragraphs": [
          "Domain Authority is Moz's best guess at a site's ranking strength, built from data about its link profile. It counts the websites linking to it, the quality of those sites, and the total number of links. Links from many trusted, relevant websites count for more than links from a few weak ones. The score is logarithmic, which means it gets harder to climb as you go higher: moving from 20 to 30 is far easier than moving from 70 to 80.",
          "Because it is a prediction, DA is best used to compare sites, not to judge one site in isolation. If your competitors score between 35 and 45, reaching the top of that range is a realistic goal. The number only means something next to sites targeting the same keywords, not next to huge news sites you never compete with."
        ]
      },
      {
        "heading": "Not a Google ranking factor",
        "paragraphs": [
          "This is the point most people miss. Google does not use Moz's Domain Authority, or any similar third party score, in its ranking systems. Google uses its own signals, not these scores. It is a useful shorthand, but Google ranks pages, not DA scores, and a page on a low DA site can outrank a page on a high DA site when it answers the query better.",
          "Chasing the number itself is a mistake. Buying links to raise your DA, or paying for a service that promises a DA increase, usually produces the kind of links Google ignores or penalises. The score should follow genuine link building, not lead it. Focus on earning links from relevant sites, and read our guide on [how many backlinks you actually need to rank](/blog/how-many-backlinks-do-i-need-to-rank) before you set a target."
        ]
      },
      {
        "heading": "What moves DA up or down",
        "paragraphs": [
          "A DA score rises when a site earns links from strong, relevant websites, especially from more domains. It falls when a site loses links, when linking sites lose strength themselves, or when Moz updates its index and recalculates scores. Because the score is relative, your DA can drop when other sites get stronger, even if you did nothing wrong.",
          "Spammy links can also drag a score down, or worse, inflate it before a correction. A sudden jump in DA after a batch of low quality links is not a win, it is a warning sign. The healthiest way to raise DA is the slowest one: publish useful content, earn links naturally, and clean up toxic links. A regular [SEO audit](/blog/seo-audit-checklist) shows which links help and which need attention."
        ]
      },
      {
        "heading": "How to use Domain Authority",
        "paragraphs": [
          "Use DA as a filter, not a verdict. When you are choosing sites for outreach, a DA in the same range as your competitors, or a little above, is a sensible target. When comparing two similar sites, the higher DA is usually the stronger choice. But always check the site itself: real traffic, real content, real rankings. A site with a high DA and no traffic is often one built to sell links.",
          "The same rule applies when someone tries to sell you a link based on DA alone. Ask for the traffic, ask for the page, and ask where the link will sit. A good placement on a modest site beats a poor one on a high DA site every time. Our [SEO service](/services/seo) includes link profile reviews as part of a proper audit."
        ],
        "bullets": [
          "Compare DA only with direct competitors in your niche.",
          "Check traffic and rankings alongside the score, never instead.",
          "Treat a sudden DA jump after cheap links as a warning.",
          "Use DA to shortlist sites, then judge each one on its merits."
        ]
      },
      {
        "heading": "Better measures to watch",
        "paragraphs": [
          "DA is one signal among many, and it works best next to others. Organic traffic tells you whether real people find the site through search. The number of keywords it ranks for tells you whether its content actually competes. Referring domains tell you how broad its link profile is. Together they paint a clearer picture than any single score.",
          "For your own site, watch the measures tied to your business: rankings for the keywords that bring customers, traffic to your important pages, and enquiries or sales that follow. A rising DA is pleasant to see, but it is not the goal. The goal is a site that ranks, earns trust and brings in work. Keep DA in its place and let real results do the talking."
        ]
      }
    ],
    "faqs": [
      {
        "q": "What is a good DA score?",
        "a": "It depends entirely on your niche and your competitors. A score of 30 can be strong in a small niche and weak in a competitive one. Check the DA of sites already ranking for your keywords, then aim for the middle of that range or above. The comparison matters more than the number."
      },
      {
        "q": "How long until DA increases?",
        "a": "DA moves with your link profile, so there is no fixed timeline. A site earning good links steadily may see its score climb over several months, while one buying links may see a quick jump followed by a drop. Slow, genuine link building is the only reliable way to raise it."
      },
      {
        "q": "Can DA go down?",
        "a": "Yes. Losing links, or an update to Moz's index, can lower your score. A small drop is usually nothing to worry about if traffic and rankings are stable. Investigate only if the drop is large or comes with falling traffic."
      },
      {
        "q": "Should I pay for higher DA?",
        "a": "Be very careful. Services that promise a DA increase usually buy low quality links, and those links can hurt your rankings even if the score rises. Spend your budget on earning links and better content instead. If an offer focuses on the score rather than the links behind it, walk away."
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: Starter guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      },
      {
        "label": "Google Search Central: Crawling",
        "url": "https://developers.google.com/search/docs/crawling-indexing/links-crawlable"
      },
      {
        "label": "Google Search Central: Spam policies",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search Central: Helpful content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      }
    ],
    "relatedService": {
      "label": "See our SEO service",
      "href": "/services/seo"
    }
  },
  {
    "slug": "how-to-disavow-toxic-backlinks",
    "image": "/blog/disavow-toxic-backlinks.webp",
    "imageAlt": "A shield blocking broken chain links while clean green links pass safely.",
    "title": "How to Disavow Toxic Backlinks: A Careful, Practical Guide",
    "seoTitle": "How to Disavow Toxic Backlinks: A Careful Guide",
    "metaDescription": "Learn how to disavow toxic backlinks safely: confirm the links are harmful, try removal first, build the file correctly, and know when not to disavow at all.",
    "excerpt": "The disavow tool tells Google to ignore toxic links you cannot remove. It is a last resort, not routine cleanup. Here is how to use it carefully.",
    "category": "Link Building",
    "keyword": "how to disavow toxic backlinks",
    "publishDate": "2026-12-13",
    "readingMinutes": 7,
    "intro": [
      "The disavow tool lets you tell Google to ignore certain links pointing to your site. It exists for one situation: toxic backlinks you cannot remove, harming your rankings or earning you a manual action. It is a last resort, not a routine cleanup tool, and careless use can hurt you by removing links that were actually helping.",
      "Most sites never need to disavow anything. Google is good at ignoring spammy links on its own, and a disavowed link stops counting until you undo it. Before you touch the tool, be sure the links are genuinely toxic, that you have tried to remove them, and that the problem is real. This guide walks through each step, so you only disavow when it is genuinely the right call. Start by learning [what a toxic backlink actually is](/blog/what-is-a-toxic-backlink) if you are not sure."
    ],
    "keyTakeaways": [
      "Disavow only toxic links you cannot remove, and only when they harm you.",
      "Google ignores most spammy links, so most sites never need the tool.",
      "Try removal first and record every attempt.",
      "Disavow whole domains for spammy sites, single pages otherwise.",
      "After uploading, wait weeks, and never disavow good links."
    ],
    "sections": [
      {
        "heading": "Confirm the links are really toxic",
        "paragraphs": [
          "A toxic backlink comes from a low quality, irrelevant or manipulative site: a link farm, a hacked site, a spun content network, or a site that exists only to sell links. But not every strange link is toxic. The links that matter form a clear pattern of manipulation, especially when they appeared suddenly or in large numbers.",
          "Use a proper backlink audit to see the full picture: the linking domains, their relevance, their traffic and their own link profiles. A handful of odd links is normal, not a reason to disavow. What you are looking for is a pattern: dozens or hundreds of links from sites with no real content, no traffic and no connection to your topic. Our [link audit guide](/blog/link-audit-seo) explains how to run that check step by step."
        ]
      },
      {
        "heading": "Try removal first",
        "paragraphs": [
          "Google expects you to try removal before disavowal: contact the site owner, ask for the link to be taken down, and keep a record of every request. Many owners will remove a link if you ask politely. Even when removal fails, the attempt matters, because it shows Google you did the work before using the tool.",
          "Keep a simple log: the linking page, the date you contacted the owner, and the reply, if any. If the site has no contact details, or the owner never replies after a reasonable wait, note that down too. Give owners two or three weeks, then treat unanswered links as unremovable."
        ]
      },
      {
        "heading": "Build the disavow file",
        "paragraphs": [
          "A disavow file is a plain text file, one entry per line, listing pages or domains you want Google to ignore. You can disavow a single page with its full URL, or a whole domain by writing domain: followed by the domain name. Disavowing a whole domain is safer for an entirely spammy site, catching every link from it, including ones you have not found.",
          "Be precise. Disavowing a domain removes every link from it, including any good ones, so never disavow a domain that also sends you useful links. Add a comment line to note why each entry is there, and keep a copy of the file. Double check every line before you upload, because a typo can disavow the wrong site. The format is simple, but the decision behind each line is what matters, so review the file with fresh eyes before you upload it."
        ]
      },
      {
        "heading": "Upload and wait",
        "paragraphs": [
          "Upload your file through Google's disavow tool in Search Console, choosing the correct property first. Google will warn you that incorrect use can harm your site; take that warning seriously. Once uploaded, the file replaces any previous file for that property, so include every entry you still want disavowed, not just the new ones.",
          "Then wait. Disavowed links are not ignored overnight; it can take weeks for Google to recrawl the linking pages and apply the change. Do not expect an instant recovery or keep re-uploading the same file. If you received a manual action, you will need to submit a reconsideration request after the disavow, explaining what you found, removed and disavowed. For most sites the wait is the hardest part."
        ]
      },
      {
        "heading": "When not to disavow",
        "paragraphs": [
          "Do not disavow links just because a tool flagged them. Automated tools label many harmless links as toxic, and disavowing good links lowers rankings. Do not disavow after a small traffic dip without evidence. Google already ignores most spammy links on its own, and a disavow file adds risk without benefit when there is no real problem.",
          "The better fix is building a stronger link profile. Every good link you earn dilutes the effect of the bad ones, and a site with a healthy mix of links is far more resilient than one that depends on disavow files. If you need help, read our guide on [how to build backlinks the right way](/blog/how-to-build-backlinks) and focus on earning links worth keeping."
        ],
        "bullets": [
          "No manual action and no clear pattern: leave the links alone.",
          "A few odd links from small sites: normal, not worth disavowing.",
          "A sudden flood of spammy links you did not build: document, try removal, then disavow.",
          "Links you paid for that now look risky: remove what you can, disavow the rest."
        ]
      }
    ],
    "faqs": [
      {
        "q": "What is a toxic backlink?",
        "a": "A toxic backlink is a link from a low quality or manipulative site, such as a link farm, a hacked site or a spun content network. These links exist to manipulate rankings, not to help readers. A link from a small or unfamiliar site is not automatically toxic; what matters is the pattern and the quality of the linking site."
      },
      {
        "q": "Will disavowing improve my rankings?",
        "a": "Only if toxic links were holding you back, and only after Google has recrawled the linking pages, which takes weeks. If your rankings fell for another reason, such as a content issue, a disavow will not help. Fix the real problem first."
      },
      {
        "q": "Can I undo a disavow?",
        "a": "Yes, by uploading a new disavow file without the entries you want to restore. The change is not instant, and Google may take weeks to count those links again. That is why care matters before you disavow anything: a mistake can cost you good links for a long time."
      },
      {
        "q": "How do I know if I have a manual action?",
        "a": "Check the Manual Actions report in Google Search Console. Any manual action for unnatural links will be listed there, with details. Without a manual action, and without a clear pattern of toxic links, a disavow is usually unnecessary, and a [full SEO audit](/blog/seo-audit-checklist) is the better first step."
      }
    ],
    "sources": [
      {
        "label": "Google Search: Disavow links to your site",
        "url": "https://support.google.com/webmasters/answer/9044175"
      },
      {
        "label": "Google Search Central: Spam policies",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search Central: Qualify your outbound links",
        "url": "https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links"
      },
      {
        "label": "Google Search Central: Starter guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      }
    ],
    "relatedService": {
      "label": "See our link building service",
      "href": "/link-building"
    }
  },
  {
    "slug": "what-is-white-hat-link-building",
    "image": "/blog/white-hat-link-building.webp",
    "imageAlt": "A flat vector illustration of a white shield and connected website nodes on a dark background with green accents.",
    "title": "What Is White Hat Link Building? The Honest, Long-Term Way",
    "seoTitle": "What Is White Hat Link Building? A Practical Guide",
    "metaDescription": "White hat link building earns links through real content, outreach and relationships. Learn what it is, how it works, and why it protects your rankings.",
    "excerpt": "White hat link building means earning links the honest way: useful content, real outreach and genuine relationships. Slower than the shortcuts, but it lasts.",
    "category": "Link Building",
    "keyword": "what is white hat link building",
    "publishDate": "2026-12-14",
    "readingMinutes": 7,
    "intro": [
      "White hat link building means earning backlinks by following Google's guidelines. You create content worth linking to, you reach out to real site owners, and you build links that genuinely help readers. There is no buying links, no hidden link networks, and no trick designed to fool a search engine.",
      "I have spent seven years building links for clients, and the honest truth is that white hat work is slower than the shortcuts. It also lasts. Links earned the right way keep working for years, while links bought in bulk tend to disappear once Google spots the pattern. In this guide I explain what white hat link building really is, how it works in practice, and how you can tell a safe tactic from a risky one. If you want help with the outreach side, our [link building service](/link-building) handles the full process for you."
    ],
    "keyTakeaways": [
      "White hat link building earns links that follow Google's guidelines and help real readers.",
      "Buying links, link farms and hidden networks are black hat tactics that put your site at risk.",
      "Guest posting, digital PR and broken link building are proven white hat methods when done honestly.",
      "A good white hat campaign starts with useful content, then targeted outreach to relevant sites.",
      "White hat links take longer to earn, but they protect your rankings for the long term."
    ],
    "sections": [
      {
        "heading": "What White Hat Link Building Actually Means",
        "paragraphs": [
          "The name comes from the old idea of the good guys wearing white hats. In SEO, it means building links in a way Google accepts. Every link you earn should come from a real website, sit in content a human would actually read, and make sense for the reader who clicks it. If a link only exists to move rankings and offers nothing to the reader, it is not white hat, even if nobody has caught it yet.",
          "Google publishes clear guidance on this in its spam policies, and the core idea is simple: links should be earned, not manufactured. That is why white hat work starts with something worth linking to. A useful guide, an original piece of research, a helpful tool or a genuinely good article gives a site owner a reason to link. Outreach is the second half of the job. You find the right people, show them the content, and ask for a link when it fits their audience. Our [guide to building backlinks](/blog/how-to-build-backlinks) walks through that outreach process in more detail."
        ]
      },
      {
        "heading": "White Hat vs Black Hat: The Difference That Matters",
        "paragraphs": [
          "Black hat link building tries to game the system. The usual signs are paid links, private blog networks, automated link blasts and links hidden in footers or widgets where readers never see them. These tactics can move rankings fast, and that is exactly why people keep using them. The problem is that the gains rarely last. Google has spent years getting better at spotting manufactured link patterns, and a penalty can wipe out months of progress in a single update.",
          "White hat work is the opposite. You earn each link one at a time, from sites that chose to link because your content deserved it. The pace is slower and the cost per link is higher, but every link adds real authority that survives algorithm updates. When I audit a site that lost rankings overnight, the cause is usually a backlink profile full of shortcuts. A clean profile built the honest way almost never has that problem, which is why I recommend a proper [link audit](/blog/link-audit-seo) before any new campaign."
        ]
      },
      {
        "heading": "Tactics That Count as White Hat",
        "paragraphs": [
          "Guest posting is the best known white hat tactic, and it works when the post is genuinely useful to the host site's readers. You write a strong article, the site publishes it, and a relevant link back to your site sits naturally in the content. Digital PR works the same way at a bigger scale: you create something newsworthy, like original data or a useful study, and journalists link to it because it helps their story.",
          "Broken link building is another honest method. You find a dead link on a relevant site, tell the owner about it, and offer your working page as a replacement. Resource page outreach follows the same idea: your content is suggested for a list that already exists. All of these tactics share one thing: the link is earned because it helps the linking site and its readers, not because money changed hands."
        ]
      },
      {
        "heading": "How White Hat Link Building Works Step by Step",
        "paragraphs": [
          "Start with the content. Before any outreach, you need a page that deserves a link. That could be a detailed guide, a comparison, a free template or a piece of original research. If the page is thin or generic, no amount of outreach will save it, because good site owners will simply say no. Fix the content first, then start the campaign.",
          "Next, build a list of relevant sites and find the right contact at each one. Send a short, personal email that explains why your content fits their audience. Expect most people to ignore you or say no; that is normal, and a low reply rate does not mean the tactic is broken. Follow up once, politely, and move on. The links you do win are the ones that matter, and you can track their value as your authority grows."
        ]
      },
      {
        "heading": "Why White Hat Links Protect Your Rankings",
        "paragraphs": [
          "Search engines reward sites that other trusted sites vouch for. A white hat link is a real vote of confidence from a real website, and those votes compound over time. Each earned link makes the next one easier to win, because your site looks more credible to the next editor you contact. That snowball effect is the real payoff, and it is something bought links can never give you.",
          "There is also a practical benefit: white hat links are safe to report to a client. You can show exactly where each link lives, why it was earned, and what it is worth. Nothing needs hiding. If you are weighing the cost of doing this properly, our [guide to link building costs](/blog/how-much-does-link-building-cost) explains what a fair budget looks like and where the money actually goes."
        ]
      }
    ],
    "faqs": [
      {
        "a": "Yes, and that is the honest trade-off. Buying links can show movement in weeks, while white hat work often takes months to build real momentum. The difference is that white hat links keep their value. A bought link can vanish or turn toxic the moment Google identifies the pattern, while an earned link usually stays live for years.",
        "q": "Is white hat link building slower than buying links?"
      },
      {
        "a": "Yes, when it is done properly. A guest post should be written for the host site's readers, published on a real site with a real audience, and linked naturally from the content. It stops being white hat when posts are mass-produced, placed on low quality sites, or published only to pass links. Quality and relevance are what separate the two.",
        "q": "Is guest posting a white hat tactic?"
      },
      {
        "a": "Yes, but expect a slower start. A new site has little authority, so early links matter most when they come from relevant, trusted sites in the same niche. Start with your best content, pitch sites that genuinely fit your topic, and be patient. A handful of strong earned links will do more for a new site than dozens of weak ones.",
        "q": "Can white hat link building help a brand new website rank?"
      },
      {
        "a": "Ask to see real examples of links they have earned and check the sites yourself. A white hat agency will show you the linking pages, explain how each link was won, and never hide its methods. Be cautious of anyone who promises a fixed number of links per month, refuses to name the sites, or talks about private networks. Transparency is the clearest sign.",
        "q": "How do I know if a link building service is really white hat?"
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: Link spam policies",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search Central: SEO starter guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      },
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Google Search Central: Qualify your outbound links to Google",
        "url": "https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links"
      }
    ],
    "relatedService": {
      "href": "/link-building",
      "label": "See our link building service"
    }
  },
  {
    "slug": "how-to-find-guest-post-opportunities",
    "image": "/blog/guest-post-opportunities-search.webp",
    "imageAlt": "A flat vector illustration of a magnifying glass over website pages and a pencil on a dark background with green accents.",
    "title": "How to Find Guest Post Opportunities That Are Worth Your Time",
    "seoTitle": "How to Find Guest Post Opportunities That Work",
    "metaDescription": "Learn how to find guest post opportunities on real sites in your niche, check their quality, and pitch the ones worth your time, with a step-by-step process.",
    "excerpt": "Not every guest post site is worth your effort. Here is how to find real opportunities, check them properly, and pitch the ones that move the needle.",
    "category": "Guest Posting",
    "keyword": "how to find guest post opportunities",
    "publishDate": "2026-12-15",
    "readingMinutes": 7,
    "intro": [
      "The fastest way to find guest post opportunities is to search for sites in your niche that already publish guest authors, then check each one for real traffic, a real audience and relevant content. A site is worth pitching only when it meets all three. Everything else is a distraction, and most of the sites you find will fail at least one of those checks.",
      "I have spent seven years pitching guest posts, and the biggest lesson is that finding opportunities is easy while finding good ones is not. Lists of thousands of sites look impressive, but most of them are low quality, irrelevant or simply not worth your time. In this guide I show you the exact process I use: where to look, how to check a site in a few minutes, and how to build a shortlist of targets worth pitching. If you would rather skip the search, our [guest posting service](/guest-posts) handles outreach and placement for you."
    ],
    "keyTakeaways": [
      "The best guest post opportunities are on real sites in your niche with a genuine audience.",
      "Search operators like 'write for us' plus your topic surface sites that accept guest authors.",
      "Check traffic, relevance and content quality before you pitch any site.",
      "A short list of strong targets beats a huge list of weak ones every time.",
      "Personal, specific pitches get replies; generic mass emails get ignored."
    ],
    "sections": [
      {
        "heading": "Start With Sites That Match Your Niche",
        "paragraphs": [
          "Relevance comes first. A guest post on a site in your niche passes more value than a post on a bigger site in an unrelated topic, and it also brings readers who might actually care about your work. Start by listing the topics you can write about with real authority, then look for sites that cover those same topics. Blogs, magazines, industry sites and business publications in your field are all fair game.",
          "Your own competitors are a useful starting point. Look at where they have published guest posts and you will find sites that already accept outside authors in your niche. You can also check the sites that link to your competitors, since many of them run blogs that welcome contributors. Keep a simple spreadsheet of every site you find, with the site name, topic fit and contact details, so nothing gets lost."
        ]
      },
      {
        "heading": "Use Search Operators to Find Real Opportunities",
        "paragraphs": [
          "Google search operators are the quickest way to find sites that accept guest posts. Try searches like your topic plus 'write for us', 'contribute', 'guest post guidelines' or 'become a contributor'. Swap in different topics and phrases to widen the net. You can also add words like 'submit a guest post' or 'guest author' to find pages that explain exactly what a site wants from contributors.",
          "Do not stop at the first page of results. The best opportunities are often a few pages deep, on sites that do not actively advertise for writers. Social media can help too: search for guest post calls in your niche, and follow editors and bloggers who regularly share contributor openings. Save every promising site to your list, then move on to checking them before you pitch anyone."
        ]
      },
      {
        "heading": "Check the Site Before You Pitch",
        "paragraphs": [
          "A quick quality check saves hours of wasted pitching. Read a few recent articles and ask whether real people would actually read them. Check that the site publishes regularly, that posts get comments or shares, and that the writing is original rather than spun or copied. If the site is full of thin posts, stuffed with links, or covers every topic under the sun, it is probably a link farm, and a post there will do you no good.",
          "Also check the basics: does the site show real author names, an about page and contact details? Does it link out to other quality sites? A genuine site looks like it is run by real people who care about their readers. If you want a fuller checklist for judging a site, our [guide to toxic backlinks](/blog/what-is-a-toxic-backlink) explains the warning signs that mean a link could hurt you rather than help."
        ]
      },
      {
        "heading": "Build a Shortlist and Pitch in Order",
        "paragraphs": [
          "Once you have checked your list, rank the sites by fit and quality, then pitch the best ones first. A shortlist of twenty strong targets will beat a list of two hundred weak ones every time, because your time goes into pitches that might actually land. For each site, note the editor's name, the topics they cover, and one specific idea you could write for them. A tailored idea shows you read the site, and that alone puts you ahead of most pitchers.",
          "Keep your pitch short and specific. Say who you are, suggest two or three article ideas that fit the site, and link to one or two of your best published pieces. If you have no published work yet, offer to write on spec or point to your own blog. For a full walkthrough of the pitch itself, see our [guest post outreach email template](/blog/guest-post-outreach-email-template), which you can adapt to your own voice."
        ]
      },
      {
        "heading": "Where Most People Waste Their Time",
        "paragraphs": [
          "The most common mistake is chasing volume. Sending a hundred generic emails feels productive, but it burns your time and your reputation. Editors can spot a mass email in seconds, and a bad first impression closes a door that a good pitch would have opened. The second mistake is pitching sites that have nothing to do with your niche just because they accept guest posts. An irrelevant link is a weak link.",
          "The third mistake is giving up after one email. Editors are busy, and a polite follow up a week later often gets the reply the first email missed. One follow up is enough; after that, move on gracefully. If you stay consistent with this process, a few strong placements each month will build more authority than a flood of weak ones ever could."
        ]
      }
    ],
    "faqs": [
      {
        "a": "Quality matters far more than volume. Ten well researched, personalised pitches a week will outperform fifty generic ones. Spend most of your time finding the right sites and writing pitches that fit them, and let the replies come from the fit rather than the count.",
        "q": "How many guest post opportunities should I pitch each week?"
      },
      {
        "a": "Some genuine sites charge a publishing fee, and that can be legitimate when the site has a real audience and clear editorial standards. Be careful, though: paying a site that exists only to sell links is a different thing entirely. Check the site the same way you would for a free placement, and walk away if the quality is poor.",
        "q": "Should I pay for a guest post placement?"
      },
      {
        "a": "Three things: relevance to your niche, a real audience that reads the content, and editorial standards that keep quality high. A site that ticks all three is worth your time even if it is small. A large site that fails on relevance or quality is not, no matter how impressive its numbers look.",
        "q": "What makes a guest post site worth pitching?"
      },
      {
        "a": "It helps, but it is not essential. If you have published work, link to your two best pieces in the pitch. If you have not, point editors to strong articles on your own blog, or offer to write the piece on spec so they can judge it first. A good idea and a clean pitch can open doors without a long portfolio.",
        "q": "Do I need a portfolio before pitching guest posts?"
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: SEO starter guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      },
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Google Search Central: Link spam policies",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search Central: Qualify your outbound links to Google",
        "url": "https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links"
      }
    ],
    "relatedService": {
      "href": "/guest-posts",
      "label": "See our guest posting service"
    }
  },
  {
    "slug": "how-to-appear-in-google-ai-overviews",
    "image": "/blog/google-ai-overviews-answer.webp",
    "imageAlt": "A flat vector illustration of a search results page with a glowing AI summary panel above the organic listings",
    "title": "How to Appear in Google AI Overviews: What Actually Helps",
    "seoTitle": "How to Appear in Google AI Overviews: What Helps",
    "metaDescription": "Google AI Overviews are AI summaries shown for some searches. Learn the on-page and authority work that gives your pages the best chance of being cited.",
    "excerpt": "AI Overviews draw on pages Google already trusts. This guide covers the practical on-page, structure and authority work that improves your chances, without tricks or guarantees.",
    "category": "AI Search",
    "keyword": "how to appear in google ai overviews",
    "publishDate": "2026-12-16",
    "readingMinutes": 7,
    "intro": [
      "Google AI Overviews are AI-generated summaries that appear above the usual results for some searches. Google has said they are built on its core ranking systems and the Search index, which means the pages they draw on are pages Google already trusts enough to rank. There is no form to submit and no setting that guarantees a citation, so the honest goal is to make your pages the clearest and most trustworthy answer for the query.",
      "I have spent seven years doing SEO for clients, and the work that helps here is familiar: clear answers on crawlable pages, honest expertise, and links from relevant sites. This guide explains what to check and what to fix, and where our [AEO service](/services/aeo) fits if you would rather have a specialist handle it. For the wider AI search picture, my guide on [how to appear in ChatGPT answers](/blog/how-to-appear-in-chatgpt-answers) covers similar ground for a different system."
    ],
    "keyTakeaways": [
      "AI Overviews are built on Google's core ranking systems and the Search index, so strong ordinary SEO is the foundation.",
      "Pages need to be crawlable, indexed and clearly relevant before they can be cited.",
      "Direct answers near the top of the page are easier for an AI summary to use accurately.",
      "Real expertise, specific detail and honest sourcing make a page worth citing.",
      "Nobody can guarantee a citation, so test real searches and improve the gaps you find."
    ],
    "sections": [
      {
        "bullets": [
          "Confirm the page is indexed in Google Search Console.",
          "Remove robots.txt blocks, noindex tags and login walls from key pages.",
          "Link to the page from relevant pages on your own site.",
          "Keep the URL in your sitemap and fix any crawl errors."
        ],
        "heading": "Make sure Google can find and rank the page",
        "paragraphs": [
          "An AI Overview can only cite pages that Google can crawl, understand and rank. That sounds basic, but it is where most failed attempts start. Check in Search Console that the page is indexed and not blocked by robots.txt, a noindex tag or a login wall. If the page does not appear in ordinary search results for its target query, it will not appear in an AI Overview either, because both draw on the same index.",
          "Internal links matter here too. A page buried three clicks from anywhere, with no links pointing to it, sends a weak signal about its importance. Link to it from relevant pages using descriptive anchor text, and keep the page in your sitemap so crawlers find it quickly. Our guide to [internal linking strategy](/blog/internal-linking-strategy) explains how to structure these links so both users and search engines can follow them."
        ]
      },
      {
        "heading": "Answer the question directly, near the top",
        "paragraphs": [
          "AI summaries are built from short, extractable statements, so the direct answer should sit near the top of the page. Start with a plain sentence that answers the question, then support it with detail: how it works, what it costs where you publish prices, the conditions that apply, and the questions customers ask before buying. Pages that bury the answer under broad marketing language are harder to quote than pages that state it plainly.",
          "Use headings that match real questions, short paragraphs that each make one point, and specific wording instead of filler. For example, a page that says we fit composite doors across Manchester, with surveys booked within five working days gives a summary something concrete to use. A page that says we deliver excellence in home improvement solutions gives it almost nothing, because it contains no usable fact."
        ]
      },
      {
        "heading": "Show real expertise, not generic claims",
        "paragraphs": [
          "Google has been clear for years that helpful content comes from people with real experience of the topic. After seven years in SEO, I can tell you that generic pages rewritten from other generic pages rarely rank well, and they are rarely cited either. Write from what you actually know: the process you follow, the mistakes you see clients make, the trade-offs between options, and the cases where your service is not the right fit.",
          "Small details prove expertise. Name the tools you use, the steps in order, the time a job normally takes, and the questions a buyer should ask. Add an author note that says who wrote the page and what they do, and keep the facts on the page current. A page that reads like it was written by someone who has done the work is far more likely to be trusted than one that could have been written by anyone."
        ]
      },
      {
        "heading": "Build authority with links and mentions",
        "paragraphs": [
          "A page with no links or mentions from other sites is a lonely claim. Google uses links as one signal among many that a page is trusted, and AI systems lean on the same signals when choosing sources. Earn links by publishing genuinely useful content, contributing guest posts on relevant sites, and getting mentioned in round-ups and resource lists. One relevant link from a real site in your niche is worth more than a dozen links from unrelated directories.",
          "Mentions without links help too, especially when they use your brand name and describe what you do. Digital PR, expert quotes in articles, and podcast appearances all build the kind of footprint that makes a brand recognisable. If you want to compare the two routes, my post on [digital PR vs link building](/blog/digital-pr-vs-link-building) explains when each one makes sense and how they work together."
        ]
      },
      {
        "heading": "Keep the page current and test real searches",
        "paragraphs": [
          "Facts go stale. Prices change, features change, and Google updates its guidance, so a page that was accurate a year ago may now mislead readers. Review your important pages every few months, update the details that changed, and add a visible update date so readers and search systems can see the page is maintained. A small honest refresh is worth more than a full rewrite that adds nothing new.",
          "Finally, test the searches yourself. Type the questions your customers ask into Google and see which pages are cited in the AI Overview, if one appears. Note what those pages do differently: a clearer answer, a better structure, a stronger source. Then improve your own page to match, and test again after a few weeks. There is no shortcut here, only steady improvement measured against real results."
        ]
      }
    ],
    "faqs": [
      {
        "a": "No. Google does not sell placements inside AI Overviews, and there is no paid option that puts your page into a summary. The pages cited are chosen by Google's systems from the Search index, so the only route is to publish a page that is crawlable, relevant and trusted enough to rank.",
        "q": "Can I pay to appear in a Google AI Overview?"
      },
      {
        "a": "No. AI Overviews draw on core ranking systems, but ranking well and being cited are not the same thing. A page can rank first and still not be cited, while a page lower down may be quoted because it states the answer more clearly. Relevance and clarity matter as much as position.",
        "q": "Does ranking first guarantee a citation in an AI Overview?"
      },
      {
        "a": "There is no fixed timeline, and anyone promising one is guessing. After you publish or improve a page, Google needs to crawl and index it, then its systems need to judge it relevant for a query that triggers an overview. In practice, allow weeks rather than days, and keep improving the page in the meantime.",
        "q": "How long does it take to appear in an AI Overview?"
      },
      {
        "a": "No. Google has said AI Overviews are built on its core ranking systems, so the same work still matters: crawlable pages, helpful content, good structure and trusted links. If anything, AI search raises the bar, because a page now needs to be clear enough to be quoted, not just ranked. Our AEO service covers this work if you want help with it.",
        "q": "Do AI Overviews replace normal SEO?"
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: AI features in Search",
        "url": "https://developers.google.com/search/docs/appearance/ai-features"
      },
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Google Search Central: SEO starter guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      },
      {
        "label": "Google Search Central: Spam policies",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      }
    ],
    "relatedService": {
      "href": "/services/aeo",
      "label": "See our AEO service"
    }
  },
  {
    "slug": "ecommerce-category-page-seo",
    "image": "/blog/ecommerce-category-page-seo.webp",
    "imageAlt": "A flat vector illustration of an ecommerce category page with product tiles arranged in a grid under a category heading",
    "title": "Ecommerce Category Page SEO: Turn Browse Pages into Rankings",
    "seoTitle": "Ecommerce Category Page SEO: Rank Browse Pages",
    "metaDescription": "Category pages are often an ecommerce store's best ranking asset. Learn how to structure, write and link them so browse pages rank, convert and earn links.",
    "excerpt": "Category pages sit between your homepage and your products, and they can rank for the broad terms shoppers actually search. This guide covers structure, copy, filters and links.",
    "category": "Ecommerce SEO",
    "keyword": "ecommerce category page seo",
    "publishDate": "2026-12-17",
    "readingMinutes": 7,
    "intro": [
      "An ecommerce category page is the page a shopper lands on when they browse a group of products, such as running shoes, garden furniture or office chairs. These pages can rank for the broad, high-volume terms that product pages rarely win, because they match what a shopper actually searches for when they are still comparing options. Yet most stores treat them as an afterthought, with thin copy, messy filters and no links pointing at them.",
      "I have worked on ecommerce SEO for seven years, and category pages are often the quickest win on a store: the structure already exists, the products are already there, and the page usually needs focus rather than a rebuild. This guide walks through structure, copy, filters and internal links, and shows where our [ecommerce SEO service](/services/complete-ecommerce-management) fits if you want a specialist to run it. For the wider picture, my [ecommerce SEO tips](/blog/ecommerce-seo-tips) post covers the rest of the store."
    ],
    "keyTakeaways": [
      "Category pages can rank for broad, high-volume terms that product pages rarely win.",
      "One category should target one clear keyword theme, with a URL and heading to match.",
      "Helpful copy above or below the products gives Google text to rank and shoppers a reason to stay.",
      "Filters and sorting must not create hundreds of thin, duplicate URLs.",
      "Internal links from the homepage, blog and related categories tell Google the page matters."
    ],
    "sections": [
      {
        "heading": "Give each category one clear keyword theme",
        "paragraphs": [
          "A category page ranks best when it has one clear job. Pick a single keyword theme for each category, such as men's running shoes rather than a mix of shoes, socks and accessories, and make the URL, page title and main heading match it. When a category tries to cover three topics at once, Google struggles to decide what it should rank for, and shoppers struggle to find what they came for.",
          "Check the search results for your target term before you write anything. If the top pages are all category pages from other stores, that tells you Google expects a browse page for the query. If the results are mostly guides or product pages, your category may need stronger supporting content or a different target term. Let the results tell you what kind of page to build, not the other way round."
        ]
      },
      {
        "heading": "Write copy that helps shoppers and search engines",
        "paragraphs": [
          "Many category pages have almost no text, which leaves Google with little to rank and shoppers with no reason to trust the store. Add a short introduction that says who the products are for and what makes the range worth browsing, then a longer section below the product grid with buying advice: how to choose, what sizes or materials mean, and the questions shoppers ask before ordering. Keep it honest and specific, not a wall of keyword-stuffed filler.",
          "Place the main copy where it helps without getting in the way. A short paragraph above the products sets the scene, while the detailed buying guide sits below the grid so shoppers see products first. If you publish a buying guide on your blog, link it to the category page, and link back from the category to the guide. My post on [link building strategies for ecommerce](/blog/link-building-strategies-for-ecommerce) explains how these supporting pages earn the links that lift the category too."
        ]
      },
      {
        "heading": "Keep filters and sorting under control",
        "paragraphs": [
          "Filters are useful for shoppers and dangerous for SEO when every combination creates a new URL. A store with five filter groups can generate thousands of near-identical pages that waste crawl budget and split ranking signals. Use faceted navigation that updates the page without creating a new indexable URL for every combination, and only let Google index the filter pages that target a real search term, such as a popular brand or material.",
          "Add a canonical tag that points filtered and sorted versions back to the main category URL, and check in Search Console that only the pages you want indexed are actually indexed. If you already have hundreds of thin filter URLs in the index, fix the structure first and let Google drop the rest over time. Sorting options such as price or newest first should never create separate indexable pages."
        ]
      },
      {
        "heading": "Link to category pages from everywhere that matters",
        "paragraphs": [
          "A category page with no internal links pointing at it looks unimportant, however good its copy is. Link to your main categories from the homepage navigation, from the footer, and from relevant blog posts and buying guides. Use descriptive anchor text that matches the category, such as women's waterproof jackets rather than click here, so both shoppers and search engines understand what the page is about.",
          "Related categories deserve links too. A shopper browsing running shoes may also want running socks or trail shoes, and those links help both navigation and ranking. Keep the number of links sensible: a short row of related categories near the bottom of the page is enough. For a deeper look at how links lift commercial pages, see my guide to [link building for ecommerce](/blog/link-building-for-ecommerce), which covers earning links to category and product pages."
        ]
      },
      {
        "heading": "Measure, refresh and fix what is not working",
        "paragraphs": [
          "Once the structure is right, watch the numbers. In Search Console, check which queries the category ranks for, how many clicks it earns, and whether the right pages are indexed. In your analytics, check the bounce rate and how often shoppers move from the category to a product page. A category that ranks but never converts may need better products at the top, clearer prices, or a shorter path to checkout.",
          "Refresh the page when the range changes. Add new products near the top, remove lines you no longer stock, and update the copy when the buying advice changes. Small, regular updates keep the page accurate and give Google a reason to crawl it again. Category SEO is not a one-off job: the stores that win are the ones that treat these pages as living parts of the shop, not set-and-forget templates."
        ]
      }
    ],
    "faqs": [
      {
        "a": "There is no fixed number, and chasing one misses the point. A short introduction of a few sentences above the products, plus a buying guide of a few hundred words below the grid, is enough for most stores. What matters is that the copy answers real shopper questions and covers the topic properly, not that it hits a word count.",
        "q": "How many words should a category page have?"
      },
      {
        "a": "Yes. Every category should have its own copy, written for its own products and shoppers. Copying the same introduction across categories, or using the supplier's description word for word, leaves Google with little reason to rank one page over another. Write each category as if it were the only page a shopper sees.",
        "q": "Should category pages have unique content?"
      },
      {
        "a": "Filters themselves are fine; the problem is the URLs they create. When every filter combination produces a new indexable page, you end up with hundreds of thin duplicates that split ranking signals. Keep filtered pages out of the index with canonical tags or crawl controls, and only index the combinations that target a real search term.",
        "q": "Do filters hurt category page SEO?"
      },
      {
        "a": "There is no fixed timeline. After you improve a category page, Google needs to crawl it again and reassess it against competing pages, which usually takes weeks rather than days. Strong internal links and a few relevant external links speed the process up, but steady improvement beats waiting for a single big change.",
        "q": "How long does category page SEO take to work?"
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: SEO starter guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      },
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Google Search Central: Links crawlable",
        "url": "https://developers.google.com/search/docs/crawling-indexing/links-crawlable"
      },
      {
        "label": "Google Search Central: Build and submit a sitemap",
        "url": "https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap"
      }
    ],
    "relatedService": {
      "href": "/services/complete-ecommerce-management",
      "label": "See our ecommerce SEO service"
    }
  },
  {
    "category": "Link Building",
    "excerpt": "There is no switch that flips the day a link goes live. This honest timeline explains what happens first, what takes months, and how to judge progress without guessing.",
    "faqs": [
      {
        "a": "Early signs, such as more impressions and small position changes, often appear within the first few weeks once the linking pages are crawled. Clearer movement usually takes two to three months of steady work. Treat any promise of results in days with suspicion, because Google has to crawl, reassess and test your page first.",
        "q": "How soon will I see results from link building?"
      },
      {
        "a": "Usually, yes. One relevant link from a trusted page in your niche gives a clearer signal than many unrelated links from weak sites. Weak links are not just slower, they can muddy your profile and waste budget. Relevance and editorial quality beat raw count at every stage.",
        "q": "Does one strong link work faster than many weak ones?"
      },
      {
        "a": "A month is often too early to judge, especially for a new or weak site. Check that the linking pages are indexed, that your target page is crawlable and well linked internally, and that you are watching impressions rather than one keyword. If all of that is sound, give the campaign a full quarter before drawing conclusions.",
        "q": "Why has nothing moved after a month?"
      },
      {
        "a": "It can slow down once you hold the positions you need, but stopping completely lets competitors close the gap. Most businesses move to a lighter maintenance pace, adding a few relevant links each month and refreshing the pages those links point to, rather than switching the work off entirely.",
        "q": "Should link building ever stop?"
      }
    ],
    "image": "/blog/link-building-timeline-growth.webp",
    "imageAlt": "Flat vector illustration of chain links added along a calendar timeline with a rising growth curve",
    "intro": [
      "Link building usually takes weeks to show early movement and a few months before you can judge it properly. A new link first has to be found when the linking page is crawled again, then Google has to reassess your page against everything else competing for the same searches. Anyone promising a ranking jump in a few days is guessing, and usually selling something.",
      "I have built links for seven years, and the pattern is consistent: steady, relevant links move pages gradually, while sudden bursts rarely help for long. This guide sets out a realistic timeline, explains why [how many backlinks you need](/blog/how-many-backlinks-do-i-need-to-rank) matters as much as speed, and shows how our [manual link building service](/link-building) sequences work so progress is measurable rather than hoped for."
    ],
    "keyTakeaways": [
      "Expect weeks for early movement and months for a fair judgement, not days.",
      "A link only starts working once the linking page is crawled and your page is reassessed.",
      "Relevant links to a strong page move faster than weak links to a thin page.",
      "Steady monthly building beats a sudden burst followed by silence.",
      "Judge progress with impressions, positions and enquiries together, not one keyword."
    ],
    "keyword": "how long does link building take",
    "metaDescription": "Link building usually takes weeks to show early movement and months to judge properly. Here is an honest timeline, and what speeds it up or slows it down.",
    "publishDate": "2026-12-18",
    "readingMinutes": 6,
    "relatedService": {
      "href": "/link-building",
      "label": "See our link building service"
    },
    "sections": [
      {
        "heading": "What happens in the first few weeks",
        "paragraphs": [
          "When a link is published, nothing visible happens straight away. Google needs to crawl the page carrying your link, notice the new connection, and then recrawl or reassess your page with that signal included. On a busy, well linked site that can happen quickly. On a quiet site that is crawled rarely, it can take much longer, through no fault of the link itself.",
          "During this stage you may see small position wobbles in Search Console, up and down, as Google tests your page in slightly different places. Treat that as noise, not proof. The useful early signs are rising impressions for the terms the linked page targets, and the page appearing for a wider set of related searches than before."
        ]
      },
      {
        "heading": "What a realistic first three months looks like",
        "paragraphs": [
          "Over the first month of steady building, most small sites see groundwork rather than transformation: a few more impressions, some terms moving from nowhere into the lower pages, and the linked pages being crawled more often. That is normal. A new or weak site has to build a base of trust before competitive terms become realistic.",
          "By the second and third months, a sensible campaign usually shows clearer direction. Pages that were stuck start holding better positions, related terms join them, and organic visits begin to follow the impressions. The pace still depends on the starting point. A site with good content and some existing authority moves sooner than a brand new site with thin pages, however good the links are."
        ]
      },
      {
        "heading": "Why some campaigns move faster than others",
        "paragraphs": [
          "Relevance is the biggest accelerator. A link from a page genuinely about your topic, on a site with real readers, gives Google a clear reason to trust your page for that subject. A pile of unrelated links gives a muddled signal and often no movement at all. This is also why cost and speed are linked, which I cover in my guide to [how much link building costs](/blog/how-much-does-link-building-cost).",
          "The page receiving the links matters just as much. If it answers the search properly, loads quickly and is linked well from your own site, new external links have something solid to lift. If the page is thin, duplicated or hard to reach, links alone will struggle. Fix the page first, then build links to it, and the same budget works noticeably harder."
        ]
      },
      {
        "heading": "Why bursts and guarantees are warning signs",
        "paragraphs": [
          "A sudden flood of links followed by nothing looks unnatural and rarely produces lasting gains. Real sites earn links unevenly but continuously, as content is published, mentioned and shared. A steady monthly pace that matches the size and age of your site is both safer and easier to measure, because you can see what each month of work actually did.",
          "Be equally wary of anyone guaranteeing a position by a date. Google's own spam policies treat links built to manipulate rankings as link spam, and no honest practitioner controls the algorithm, your competitors or your site's starting authority. A credible provider talks about process, relevance and reporting, and is clear that timelines are estimates based on your market."
        ]
      },
      {
        "heading": "How to measure whether it is working",
        "paragraphs": [
          "Use Search Console as your main evidence. Watch impressions and average position for the pages receiving links, compare equal periods rather than single days, and note whether the page is winning clicks for more terms over time. Add your enquiry or sales data on top, because rankings that never produce business are only half a result.",
          "Review monthly, decide quarterly. If three months of relevant links to a sound page produce no movement at all, something else is wrong: the target terms may be too competitive for the site's current strength, the page may not match search intent, or the links may not be as relevant as they looked. That diagnosis is more useful than simply buying more links and hoping."
        ]
      }
    ],
    "seoTitle": "How Long Does Link Building Take to Work?",
    "slug": "how-long-does-link-building-take",
    "sources": [
      {
        "label": "Google Search Central: Spam policies for Google web search",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Google Search Central: SEO starter guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      },
      {
        "label": "Google Search Central: Qualify your outbound links to Google",
        "url": "https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links"
      }
    ],
    "title": "How Long Does Link Building Take to Work? An Honest Timeline"
  },
  {
    "category": "Link Building",
    "excerpt": "Private blog networks are built to sell links while looking like real websites. These are the checks I run before trusting any site with a client's money.",
    "faqs": [
      {
        "a": "PBN stands for private blog network: a group of websites controlled by one owner, created mainly to place links for buyers or for the owner's own sites. The sites are dressed up to look like independent blogs, which is why checking content, ownership and outbound links matters more than headline metrics.",
        "q": "What does PBN stand for?"
      },
      {
        "a": "Yes. Network sites are often built on expired domains with old authority, so domain rating and similar scores can look strong while the site has no real readers. Always pair metrics with a content read, an ownership check and an outbound link review before paying.",
        "q": "Can a site with good metrics still be a PBN?"
      },
      {
        "a": "No. Plenty of real niche sites accept sponsored or guest content and label it properly. The difference is that a real site has readers, a clear topic and editorial standards, and would exist without link buyers. A network site exists because of them.",
        "q": "Are all paid guest posts from PBNs?"
      },
      {
        "a": "Stop buying more, list the links, and assess how much of your profile they make up. Removing the worst placements where possible, and building genuine relevant links to rebalance the profile, is usually the practical route. Take advice before disavowing anything, because careless disavowal can remove links that were helping.",
        "q": "What should I do if I already bought PBN links?"
      }
    ],
    "image": "/blog/pbn-network-detection.webp",
    "imageAlt": "Flat vector illustration of identical website nodes in a network being inspected under a magnifying glass",
    "intro": [
      "To spot a PBN, look for a site that exists to sell links rather than to serve readers: thin articles on unrelated topics, no real audience signals, no genuine business behind it, and outbound links that read like a price list. A private blog network is a set of sites controlled by one owner, built mainly to pass ranking value to buyers.",
      "After seven years of buying and building links, I check every site the same way before it goes anywhere near a client, because a network link can become a [toxic backlink](/blog/what-is-a-toxic-backlink) problem later. The checks below are the ones that matter, and they are the same standards behind the sites listed on our [guest post websites page](/websites)."
    ],
    "keyTakeaways": [
      "A PBN site serves link buyers, not readers, and that shows in its content.",
      "Unrelated topics, thin articles and keyword rich outbound links are classic signs.",
      "Real sites have an owner, an audience and a reason to exist beyond selling links.",
      "Metrics alone cannot clear a site: check traffic quality and link patterns too.",
      "If several warning signs appear together, walk away, however cheap the link."
    ],
    "keyword": "how to spot a pbn",
    "metaDescription": "A private blog network can look like a real site at first glance. These practical checks help you spot a PBN before you pay for a link that could hurt you.",
    "publishDate": "2026-12-19",
    "readingMinutes": 6,
    "relatedService": {
      "href": "/link-building",
      "label": "See our link building service"
    },
    "sections": [
      {
        "heading": "Start with the content, not the metrics",
        "paragraphs": [
          "Open the homepage and read it as a visitor. A real niche site has a clear subject, recent articles that belong together, and writing that sounds like it was made for people in that niche. A network site often publishes a little of everything: finance one day, plumbing the next, travel after that, each article existing mainly to carry one or two outbound links.",
          "Check the quality of those articles. Thin, generic posts with no author, no images worth mentioning and no sign of editing are a strong signal. So are articles where the commercial link sits awkwardly in a sentence that seems written around the anchor text. Real editors publish for readers first, and it shows."
        ]
      },
      {
        "heading": "Look for a real owner and a real audience",
        "paragraphs": [
          "Real websites usually say who is behind them. Look for an about page with a named person or business, contact details that make sense, and social profiles that are actually used. Network sites tend to hide all of this, or use vague filler text copied across many sites. One missing detail proves nothing, but a site with no owner, no audience and no identity deserves hard questions.",
          "Then look for signs of readers. Are articles shared or commented on? Does the site appear in searches for its own topics, not just its brand name? A site with impressive looking authority scores but no visible readership is often a dressed up network property. Traffic estimates from tools help, but treat them as a clue, not a verdict."
        ]
      },
      {
        "heading": "Study the outbound links",
        "paragraphs": [
          "The outbound links tell the real story. On a genuine site, links point to sources, tools and related reading, with natural anchor text. On a network site, article after article links out to commercial pages with exact match, money keyword anchors, often to businesses in unrelated industries. That pattern is the product being sold, and it is hard to disguise once you look.",
          "Also check how many commercial links each article carries and where they sit. If every post has the same structure, the same link placement and the same kind of target page, you are probably looking at inventory, not publishing. Our own [link building service](/link-building) rejects sites on exactly this evidence, even when their headline metrics look attractive."
        ]
      },
      {
        "heading": "Check the site's history and footprint",
        "paragraphs": [
          "A site that changed topic completely at some point, or sat dormant and then suddenly published commercial articles, is worth a closer look. Expired domains with old authority are commonly rebuilt as network sites, so a mismatch between the site's past subject and its current content is a classic tell. The history does not need to be perfect, but it should make sense.",
          "Footprints matter too. The same template, the same stock images, the same about text or the same contact pattern across several sites suggests common ownership. One shared detail can be coincidence. A cluster of them, combined with thin content and commercial outbound links, is a network until proven otherwise."
        ]
      },
      {
        "heading": "What to do when you are not sure",
        "paragraphs": [
          "Ask the seller direct questions: who owns the site, who writes for it, how is traffic earned, and can you see examples of recent editorial posts that carry no paid link? Honest publishers answer these easily. Evasive answers, pressure to pay quickly, or a refusal to show the site before payment are answers in themselves.",
          "Finally, remember the risk you are managing. Google's spam policies treat link schemes as spam, and links from a network that gets identified can stop helping or start hurting. A slightly more expensive link on a real site with real readers is cheaper in the long run than a bargain link you later have to clean up."
        ]
      }
    ],
    "seoTitle": "How to Spot a PBN Before You Buy a Link",
    "slug": "how-to-spot-a-pbn",
    "sources": [
      {
        "label": "Google Search Central: Spam policies for Google web search",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search Central: Qualify your outbound links to Google",
        "url": "https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links"
      },
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      }
    ],
    "title": "How to Spot a PBN Before You Buy a Link: The Checks That Matter"
  },
  {
    "category": "AI Search",
    "excerpt": "llms.txt is often sold as a shortcut into AI answers. The honest picture is simpler: it is a proposed convention, not a requirement, and your pages still do the real work.",
    "faqs": [
      {
        "a": "No. Google's AI features guidance does not require llms.txt or any special AI file. It points to the usual fundamentals: helpful content, crawlable and indexed pages, and clear site structure. Adding the file is optional, and it does not replace that underlying work.",
        "q": "Is llms.txt required for Google AI features?"
      },
      {
        "a": "Not by itself. Citations depend on whether your pages clearly answer the question and look trustworthy next to competing sources. An accurate llms.txt may help some tools find your key pages, but it cannot force a mention or compensate for weak content.",
        "q": "Will llms.txt get my business cited by AI tools?"
      },
      {
        "a": "At the root of your domain, so it loads at yourdomain.com/llms.txt as a plain text file. It should list your most important pages with short, accurate descriptions, and it needs updating whenever those key pages change or move.",
        "q": "Where does the llms.txt file go?"
      },
      {
        "a": "The risk is low if the file is accurate and maintained. The real risks are distraction and staleness: spending time on the file instead of your pages, or leaving outdated descriptions and dead links in place. Keep it short, correct and current, or do not add one at all.",
        "q": "Is there any risk in adding llms.txt?"
      }
    ],
    "image": "/blog/llms-txt-file-guide.webp",
    "imageAlt": "Flat vector illustration of a plain text document beside a website globe, read by an abstract AI spark",
    "intro": [
      "llms.txt is a proposed plain text file, placed at the root of a website, that lists the pages a site owner most wants AI systems to read, usually with a short description of each. It is a convention suggested by parts of the AI community, not a standard that Google requires, and adding one does not place your business inside AI answers by itself.",
      "I get asked about this file a lot, usually after someone has been sold it as a secret switch. The truth is more ordinary and more useful: clear, crawlable, well structured pages are what AI systems can actually use, which is the same ground covered by our [answer engine optimisation service](/services/aeo). This guide explains where llms.txt fits, and where it does not."
    ],
    "keyTakeaways": [
      "llms.txt is a proposed convention, not a Google requirement or ranking factor.",
      "It lists your key pages in plain text for AI systems that choose to read it.",
      "It cannot fix thin content, blocked crawling or an unclear business offer.",
      "Google's AI features guidance points back to normal, helpful, crawlable pages.",
      "Adding one is low risk, but it should never replace real SEO and AEO work."
    ],
    "keyword": "what is llms.txt",
    "metaDescription": "llms.txt is a proposed file for guiding AI systems to your best content. Here is what it does, what it cannot do, and whether your site needs one at all.",
    "publishDate": "2026-12-20",
    "readingMinutes": 6,
    "relatedService": {
      "href": "/services/aeo",
      "label": "See our AEO service"
    },
    "sections": [
      {
        "heading": "What an llms.txt file actually contains",
        "paragraphs": [
          "In its proposed form, the file sits at yourdomain.com/llms.txt and is written in simple markdown style text. It typically opens with the site name and a one line summary, then lists important pages grouped by section, each with a link and a brief note on what the page covers. Some versions link to fuller text versions of key pages so a model can read clean content without page clutter.",
          "The idea is reasonable on its face: AI tools have limited context, and a tidy map of your best material could help them choose the right page. Think of it as a contents page written for machines. The important caveat is adoption. A file only helps if the systems you care about actually fetch and use it, and that is neither universal nor guaranteed."
        ]
      },
      {
        "heading": "What llms.txt cannot do",
        "paragraphs": [
          "It cannot make weak content strong. If your service pages are vague, your facts are inconsistent, or your site blocks crawlers, a text file pointing at those pages changes nothing. AI systems still need pages they can fetch, understand and trust, exactly as covered in my guide to [how to appear in ChatGPT answers](/blog/how-to-appear-in-chatgpt-answers).",
          "It also cannot force a citation. Whether an AI answer names your business depends on the question, the competing sources, and how clearly your pages answer it. No file format overrides that. Anyone selling llms.txt as a guaranteed route into AI answers is overselling a simple text file, and you should ask what evidence sits behind the claim."
        ]
      },
      {
        "heading": "What Google says about AI features",
        "paragraphs": [
          "Google's guidance on AI features in Search does not list llms.txt as a requirement. The consistent message is that the same fundamentals apply: helpful, reliable content, pages that can be crawled and indexed, and a site structure that makes your important material easy to find. That is reassuring, because it means the work you already know matters is the work that counts.",
          "This is why I treat llms.txt as optional housekeeping rather than a strategy. If you add one, keep it accurate, keep it short, and update it when your key pages change. A stale file listing pages that no longer exist helps nobody, and an inaccurate summary of your services could actively mislead anything that does read it."
        ]
      },
      {
        "heading": "Should your site add one?",
        "paragraphs": [
          "For most small businesses, the honest answer is: only after the basics are done. If your key pages are clear, crawlable and well linked, adding a tidy llms.txt costs little and may help some tools understand your site structure. It is a reasonable finishing touch, in the same category as a clean sitemap.",
          "If the basics are not done, spend the hour there instead. Write the clear service page, fix the blocked template, align your business details everywhere they appear, and earn a few genuine mentions. Those steps improve your chances in ordinary search and AI answers alike, which no single file can claim. Our [AEO landing page](/aeo) explains how we sequence that work."
        ]
      },
      {
        "heading": "If you add one, do it properly",
        "paragraphs": [
          "List only pages that genuinely matter: your main services, your best guides, your contact and about pages. Give each a plain, accurate one line description in the words a customer would use. Avoid stuffing the file with every URL on the site, because a map of everything is a map of nothing, and avoid marketing claims you cannot support.",
          "Then check the file loads publicly, returns the right content, and stays in step with the site. Revisit it whenever you launch or retire an important page. Treated that way, llms.txt is a harmless, possibly helpful extra. Treated as a shortcut, it is a distraction from the pages that actually earn citations."
        ]
      }
    ],
    "seoTitle": "What Is llms.txt? Does Your Site Need One?",
    "slug": "what-is-llms-txt",
    "sources": [
      {
        "label": "Google Search Central: AI features and your website",
        "url": "https://developers.google.com/search/docs/appearance/ai-features"
      },
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Google Search Central: SEO starter guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      },
      {
        "label": "Google Search Central: Links crawlable",
        "url": "https://developers.google.com/search/docs/crawling-indexing/links-crawlable"
      }
    ],
    "title": "What Is llms.txt? What It Does, What It Cannot Do, and Whether Your Site Needs One"
  },
  {
    "category": "AI Search",
    "excerpt": "Perplexity answers come with sources attached, which makes citation the prize. This guide covers the practical work that earns it, without tricks or guarantees.",
    "faqs": [
      {
        "a": "There is no submission switch that guarantees citation. The practical route is publishing clear, crawlable pages that answer real questions, keeping your business facts consistent, and earning genuine mentions. That makes your site findable and trustworthy when answers are assembled.",
        "q": "Can I submit my site to Perplexity directly?"
      },
      {
        "a": "Perplexity is built around web search with visible sources, so citations are central to how it answers. ChatGPT also cites sources in many answers, but the emphasis varies. In practice the preparation is the same: clear pages, consistent facts and trusted mentions.",
        "q": "How is Perplexity different from ChatGPT for citations?"
      },
      {
        "a": "No special markup guarantees citation. Sensible structured data can help systems understand your business and pages, and it is worth having, but the deciding factors are the clarity and trustworthiness of the content itself. Markup supports good pages, it does not replace them.",
        "q": "Do I need special markup to be cited?"
      },
      {
        "a": "Expect gradual progress over months, not days. New or improved pages need to be crawled and weighed against existing sources, and mentions take time to earn. Check monthly, improve the pages that nearly get cited, and judge the trend over a quarter.",
        "q": "How long does citation work take to show results?"
      }
    ],
    "image": "/blog/perplexity-answer-citations.webp",
    "imageAlt": "Flat vector illustration of an AI answer card with source citation cards linked beneath it",
    "intro": [
      "To get cited in Perplexity answers, your pages need to be easy to find, easy to read and clearly worth trusting as a source. Perplexity builds answers from web sources and shows its citations, so the businesses that get named are usually the ones with a clear page on the exact question, consistent facts, and mentions on other trusted sites.",
      "This is the same discipline behind [appearing in ChatGPT answers](/blog/how-to-appear-in-chatgpt-answers), applied to a search tool that shows its working. After seven years in SEO, I treat citation work as an extension of good publishing rather than a separate trick, and it sits inside both our [AEO service](/services/aeo) and our [GEO service](/services/geo)."
    ],
    "keyTakeaways": [
      "Perplexity cites sources, so a clear page on the exact question is your entry ticket.",
      "Answer first writing, with plain facts, is easier for AI systems to quote accurately.",
      "Consistent business details across the web help systems trust what they find.",
      "Mentions and links from relevant sites support your own pages.",
      "Check your citations monthly and improve the pages that nearly get picked."
    ],
    "keyword": "how to get cited in perplexity",
    "metaDescription": "Perplexity cites sources it can find, read and trust. This practical guide covers the pages, facts and mentions that improve your chances of being cited.",
    "publishDate": "2026-12-21",
    "readingMinutes": 6,
    "relatedService": {
      "href": "/services/aeo",
      "label": "See our AEO service"
    },
    "sections": [
      {
        "heading": "Publish a page that answers the exact question",
        "paragraphs": [
          "Citations go to pages that match the question closely. If customers ask how much your service costs, how long it takes, or how it compares with the alternative, publish a page or section that answers that question directly, in plain language, near the top. Vague marketing copy gives an AI system nothing solid to quote, so it quotes someone else.",
          "Structure helps the quoting. Use a clear heading that mirrors the question, a short direct answer underneath, then the supporting detail. Add the specifics a careful reader would want: who it is for, what is included, what it costs where you can say so, and what the limits are. Honest, complete answers are the ones worth citing."
        ]
      },
      {
        "heading": "Make your pages easy to fetch and understand",
        "paragraphs": [
          "None of this works if your pages cannot be crawled or are buried behind scripts and popups. Keep important content in ordinary HTML text, link to it from your navigation and related pages, and make sure your sitemap lists it. Fast, clean pages are easier for every system to process, human and machine alike.",
          "Keep your facts consistent everywhere. Your business name, location, services and contact details should read the same on your site, your profiles and any directories that list you. When sources disagree, AI systems have to guess, and they usually guess in favour of the business whose details line up cleanly."
        ]
      },
      {
        "heading": "Earn mentions beyond your own website",
        "paragraphs": [
          "Your own pages are only part of the evidence. When relevant sites mention your business, review it, or link to your guides, that corroboration makes your pages easier to trust as a source. Guest articles on niche sites, genuine reviews, and coverage in trade or local publications all contribute, provided they are real and relevant.",
          "Avoid the shortcuts. Fake reviews, bought mentions on irrelevant sites and copied content undermine the trust you are trying to build, and they sit against the spirit of Google's helpful content guidance as well. Citation is a reputation game played in public, so build the reputation properly.",
          "Reviews deserve special care because they are both a trust signal and a source AI systems may quote. Ask real customers for honest reviews on the platforms your market actually uses, reply to them like a business that reads them, and fix the problems reviewers raise. A steady flow of genuine, recent reviews says more about your reliability than any claim you publish about yourself, and it gives citation systems independent evidence that real people choose you."
        ]
      },
      {
        "heading": "Write facts an AI can quote without distortion",
        "paragraphs": [
          "Short, self contained statements travel well. A sentence that says what you do, who for, and where, in one breath, can be lifted into an answer accurately. Long, tangled sentences full of conditions get paraphrased badly or skipped. Write the quotable version first, then add nuance underneath for human readers.",
          "Date your guidance where freshness matters, and update pages when facts change. An out of date price, a retired service or last year's process still sitting on your site can be quoted back to customers long after it stopped being true. Accuracy is part of citation readiness, not an afterthought."
        ]
      },
      {
        "heading": "Check, learn and improve monthly",
        "paragraphs": [
          "Once a month, ask Perplexity the questions your customers ask and note who gets cited and for what. If a competitor's page is picked, read it and ask honestly why: is it clearer, more specific, better supported by mentions? That gap list is your content plan for the next month, in priority order.",
          "Do not chase every query. Focus on the questions close to buying decisions in your niche, where being the cited source puts you in front of a customer at the right moment. Steady improvement on a short list of important questions beats frantic publishing across topics nobody asks about."
        ]
      }
    ],
    "seoTitle": "How to Get Cited in Perplexity Answers",
    "slug": "how-to-get-cited-in-perplexity",
    "sources": [
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Google Search Central: AI features and your website",
        "url": "https://developers.google.com/search/docs/appearance/ai-features"
      },
      {
        "label": "Google Search Central: SEO starter guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      },
      {
        "label": "Google Search Central: Introduction to structured data",
        "url": "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data"
      }
    ],
    "title": "How to Get Cited in Perplexity Answers: A Practical Guide for Businesses"
  },
  {
    "category": "SEO",
    "excerpt": "A new website has no authority and no history, so sequence matters. This first 90 days plan covers foundations, content and links in the order that actually works.",
    "faqs": [
      {
        "a": "Expect months, not weeks. Indexing and early impressions come first, then clicks on specific, lower competition terms, then gradual movement on bigger terms as content and links accumulate. Anyone guaranteeing page one for a new site in a month is not being honest with you.",
        "q": "How long does SEO take for a brand new website?"
      },
      {
        "a": "Start with service pages, then add a blog that supports them. A blog without strong service pages gives visitors nowhere valuable to land. Once the core pages are clear, steady helpful articles build topical depth and give other sites something worth linking to.",
        "q": "Should a new website start with a blog?"
      },
      {
        "a": "Enough to cover your core services properly, plus about and contact pages, is a sound launch. A small number of strong, complete pages is better than a large number of thin ones. You can add supporting content steadily once the foundations are indexed and working.",
        "q": "How many pages should a new website launch with?"
      },
      {
        "a": "Once the pages worth linking to exist and are indexed. Claim profiles and partner mentions early, then build relevant links steadily from the second month onwards. Links pointing at thin or unfinished pages waste their value, so sequence matters.",
        "q": "When should a new site start link building?"
      }
    ],
    "image": "/blog/new-website-seo-launch.webp",
    "imageAlt": "Flat vector illustration of a new website window with a green sprout, checklist and magnifying glass",
    "intro": [
      "SEO for a new website works best in a strict order: get the technical foundations right so Google can crawl and index you, publish clear pages for the searches your customers make, then earn your first relevant links. Skipping to links or mass content before the foundations are sound wastes the little authority a new site has.",
      "I have launched and grown small sites for seven years, including our own, so this plan is deliberately unglamorous. It mirrors how our [SEO service](/services/seo) starts a new site, and it sets honest expectations: a new website is building trust from zero, and that takes months of steady work, not a launch week miracle."
    ],
    "keyTakeaways": [
      "Foundations first: crawlable pages, a sitemap, Search Console and clean structure.",
      "Publish clear service pages before chasing blog volume.",
      "Target specific, lower competition searches your customers actually make.",
      "Earn a few relevant links steadily once the pages deserve them.",
      "Judge the first 90 days on indexing and impressions, not revenue alone."
    ],
    "keyword": "seo for a new website",
    "metaDescription": "SEO for a new website works best in the right order: foundations first, then content, then links. Here is a practical first 90 days plan with honest timings.",
    "publishDate": "2026-12-22",
    "readingMinutes": 6,
    "relatedService": {
      "href": "/services/seo",
      "label": "See our SEO service"
    },
    "sections": [
      {
        "heading": "Days 1 to 30: foundations Google can trust",
        "paragraphs": [
          "Start by making the site easy to crawl and understand. Every important page should be reachable through ordinary links, with a clear title and heading, and your XML sitemap should list the pages you want indexed and nothing you do not. Connect Google Search Console straight away, because it is your evidence for everything that follows.",
          "Run through the basics with a proper [SEO audit checklist](/blog/seo-audit-checklist): no accidental noindex tags, no blocked sections in robots.txt, fast loading pages, and a mobile layout that works without pinching and zooming. Fixing these now is cheap. Fixing them after you have published fifty pages is not."
        ]
      },
      {
        "heading": "Publish the pages that make money first",
        "paragraphs": [
          "New sites often launch with a blog and no proper service pages. Reverse that. Write one clear page for each core service, saying what it is, who it helps, where you work and how to contact you, in the words customers use when they search. These pages are the ones that will eventually rank and convert, so they deserve your best writing first.",
          "Then add the supporting pages that build trust: an about page with real names and experience, a contact page that works, and honest answers to the questions customers ask before buying. A small site with ten strong pages beats a large site of thin ones, especially while authority is still being earned."
        ]
      },
      {
        "heading": "Choose searches a new site can realistically win",
        "paragraphs": [
          "A new website cannot outrank established brands for broad head terms, and pretending otherwise burns budget. Aim first at specific searches with clear intent: your service plus your town, your service for a particular type of customer, and the practical questions buyers ask. These terms bring fewer visits and far more enquiries per visit.",
          "Check the results page before committing to a topic. If the ranking pages are small businesses and niche blogs like yours, the term is contestable. If the page is wall to wall household names, park it for later and pick a sharper angle. This discipline is what separates a plan from a wish list."
        ]
      },
      {
        "heading": "Days 31 to 90: content and first links",
        "paragraphs": [
          "With foundations and service pages in place, publish supporting content steadily: one genuinely useful guide at a time, each answering a real customer question and linking to the relevant service page. Quality and relevance matter more than volume. Ten helpful articles that support your services will outperform fifty generic posts written for search engines alone.",
          "Then start earning links, gently. Claim your business profiles, ask partners and suppliers for mentions, and learn [how to build backlinks](/blog/how-to-build-backlinks) the relevant way before spending on placements. A few links from sites in your niche, pointing at your best pages, tell Google your new site belongs in its market.",
          "Keep a simple publishing rhythm you can actually sustain. One solid guide a week, each tied to a service page and a real customer question, will build more depth in three months than a burst of daily posts followed by silence. Consistency also gives you clean evidence: you can see which topics earn impressions and write more of what your market responds to."
        ]
      },
      {
        "heading": "Honest expectations for the first 90 days",
        "paragraphs": [
          "By day 90, a well run new site should be fully indexed, appearing in Search Console for a growing set of relevant terms, and starting to win clicks on its most specific pages. Competitive terms will still be out of reach, and that is normal. Authority compounds: the links, content and trust signals from these months are what later rankings are built on.",
          "Measure the right things. Watch indexed pages, impressions and the positions of your target terms, and record every enquiry and where it came from. If impressions are flat after 90 days of sound work, revisit the targeting and page quality before spending more. The plan works when each stage is done properly and in order."
        ]
      }
    ],
    "seoTitle": "SEO for a New Website: First 90 Days Plan",
    "slug": "seo-for-new-website",
    "sources": [
      {
        "label": "Google Search Central: SEO starter guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      },
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Google Search Central: Build and submit a sitemap",
        "url": "https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap"
      },
      {
        "label": "Google Search Central: Get started with Search Console",
        "url": "https://developers.google.com/search/docs/monitoring-debug/search-console-start"
      }
    ],
    "title": "SEO for a New Website: A First-90-Days Plan With Honest Expectations"
  },
  {
    "category": "SEO",
    "excerpt": "Most non-ranking websites fail for ordinary, findable reasons. This diagnostic checklist works through indexing, intent, content and links in the right order.",
    "faqs": [
      {
        "a": "Being indexed and ranking well are different things. Your pages may be indexed but losing on intent, content depth or links against stronger competitors. Check Search Console for impressions: if you appear rarely and low, the page needs to match the search better and earn more relevant support.",
        "q": "Why is my website on Google but not ranking?"
      },
      {
        "a": "Usually not. Genuine manual actions are reported in Search Console, so check there first. Most non-ranking sites have ordinary causes: indexing problems, mismatched intent, thin content or weak links. Diagnose those before assuming a penalty, because the fixes are completely different.",
        "q": "Has Google penalised my website?"
      },
      {
        "a": "Allow weeks for Google to recrawl and reassess changed pages, and longer for competitive terms. Technical and indexing fixes can show effects sooner than content and link work. Judge trends over equal periods in Search Console rather than reacting to daily wobbles.",
        "q": "How long after fixing problems will rankings improve?"
      },
      {
        "a": "Only after indexing, intent and content are sound, and only relevant links from real sites. Links cannot rescue a page Google cannot index or that answers the wrong question. Fix the page first, then build steady, relevant support for it.",
        "q": "Should I buy links if my site is not ranking?"
      }
    ],
    "image": "/blog/website-not-ranking-diagnostic.webp",
    "imageAlt": "Flat vector illustration of a website low in search results being checked with a magnifying glass",
    "intro": [
      "If your website is not ranking on Google, the cause is usually one of four ordinary things: your pages are not indexed, they do not match what searchers want, the content is too thin to compete, or the site lacks the links and trust signals its rivals have. Work through those in order before spending money on anything else.",
      "I have diagnosed this problem for seven years, and the answer is rarely a penalty or a mystery. It is usually a fixable mismatch that nobody checked. This checklist follows the same order as our [SEO service](/services/seo) audit work, so you can find the real blocker instead of guessing at one."
    ],
    "keyTakeaways": [
      "Check indexing first: a page Google has not indexed cannot rank at all.",
      "Match search intent: the ranking pages show what Google expects for the term.",
      "Thin, duplicated or vague content rarely beats complete competitor pages.",
      "Links and mentions still separate otherwise similar sites.",
      "Fix causes in order, then measure over weeks, not days."
    ],
    "keyword": "why is my website not ranking on google",
    "metaDescription": "If your website is not ranking on Google, the cause is usually findable: indexing, intent, content or links. Work through this diagnostic checklist in order.",
    "publishDate": "2026-12-23",
    "readingMinutes": 6,
    "relatedService": {
      "href": "/services/seo",
      "label": "See our SEO service"
    },
    "sections": [
      {
        "heading": "First, is the page even indexed?",
        "paragraphs": [
          "Open Search Console and check the page directly. If it is excluded, the report usually says why: blocked by robots.txt, marked noindex, treated as a duplicate of another page, or crawled but not indexed because Google judged it too thin or too similar to something else. Each cause has a different fix, so read the actual reason rather than applying generic advice.",
          "Also check the basics a full [SEO audit checklist](/blog/seo-audit-checklist) covers: the page loads, it is linked from somewhere on your site, its canonical points to itself, and your sitemap lists the version you want ranked. Orphan pages with no internal links are a quiet and common reason good content never surfaces."
        ]
      },
      {
        "heading": "Does your page match what searchers want?",
        "paragraphs": [
          "Search your target term and study what ranks. If the results are product pages and yours is a blog post, or the results are local businesses and yours is a national guide, Google is telling you the intent it sees. A page that answers a different question from the one being asked will struggle however well it is written.",
          "Then compare completeness honestly. Do the ranking pages cover prices, process, locations, comparisons and common questions that yours skips? Searchers reward the page that finishes the job. Rewrite around the real questions, answer them plainly near the top, and cut the filler that says nothing a competitor could not also claim."
        ]
      },
      {
        "heading": "Is the content strong enough to deserve ranking?",
        "paragraphs": [
          "Thin content is the most common quiet killer. A service page with three vague paragraphs cannot outrank a competitor page that explains the service, shows proof, answers objections and serves a defined area. Google's helpful content guidance rewards material written from real knowledge for real readers, and that standard is visible on the page.",
          "Duplication hurts too. If five of your pages chase the same term with near identical text, they split signals and confuse the choice. Give each page one clear job, merge the overlaps, and link the survivors together sensibly. Fewer, stronger pages almost always outperform a sprawl of similar ones.",
          "Read your page as a stranger would. Does it say plainly what you offer, who it is for, where you work and what happens next? Many non-ranking pages fail this simple test, hiding the actual offer under slogans while competitors state theirs in the first paragraph. Clarity is not a cosmetic extra. It is what lets a search engine match your page to a query with confidence, and what lets a visitor become an enquiry once they arrive."
        ]
      },
      {
        "heading": "Do you have the links and trust your rivals have?",
        "paragraphs": [
          "When content is comparable, links decide. Look at who ranks above you and ask where their authority comes from: relevant mentions, niche directories, partner pages, press coverage, guides other sites cite. A proper [link audit](/blog/link-audit-seo) of your own profile shows whether you are competing with a handful of weak links against a deep, relevant set.",
          "Trust signals around the site matter as well. Consistent business details, genuine reviews, a real about page and clear contact information all help Google and customers believe the business is real. A site that hides who is behind it asks to be trusted on faith, and search engines rarely oblige."
        ]
      },
      {
        "heading": "Fix in order, then measure properly",
        "paragraphs": [
          "Sequence the repairs: indexing and technical blockers first, intent and content second, links and trust third. Doing them out of order wastes money, because links to a non-indexed page or traffic to a page that does not match intent achieve nothing. Each fix also needs time to be crawled and reassessed, so allow weeks between judging stages.",
          "Measure with Search Console impressions and positions for the specific pages you fixed, compared over equal periods. If a sound page with relevant links still does not move after a fair interval, the target term may simply be too competitive for your current strength. Pick a sharper term, win it, and build upward from there."
        ]
      }
    ],
    "seoTitle": "Why Is My Website Not Ranking on Google?",
    "slug": "why-is-my-website-not-ranking",
    "sources": [
      {
        "label": "Google Search Central: SEO starter guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      },
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Google Search Central: Get started with Search Console",
        "url": "https://developers.google.com/search/docs/monitoring-debug/search-console-start"
      },
      {
        "label": "Google Search Central: How Google Search works",
        "url": "https://developers.google.com/search/docs/fundamentals/how-search-works"
      }
    ],
    "title": "Why Is My Website Not Ranking on Google? A Diagnostic Checklist"
  },
  {
    "category": "Link Building",
    "excerpt": "Link velocity advice is full of invented limits. The safe monthly pace depends on your site, your market and link quality, and this guide shows how to judge it.",
    "faqs": [
      {
        "a": "No published maximum exists. Google judges patterns in context: a burst that fits a press mention on a large site differs from the same burst of unrelated commercial links to a new site. Set pace against your site's size, age, content output and niche activity.",
        "q": "Is there a maximum number of backlinks per month Google allows?"
      },
      {
        "a": "Start with a small number of relevant links each month, after claiming profiles and publishing pages worth linking to. Increase pace as content, traffic and enquiries grow. A new site building faster than its footprint justifies looks manufactured, however good the individual links claim to be.",
        "q": "How many backlinks per month should a new site build?"
      },
      {
        "a": "Indirectly, yes. If competitors earn relevant links monthly while you stand still, their authority pulls away and your positions can slip over time. Safe pacing means steady and sustainable, not zero. Match the rate to your market and keep it consistent.",
        "q": "Can building links too slowly hurt rankings?"
      },
      {
        "a": "Yes. Repetitive exact match commercial anchors across many new links is a classic bought package footprint. Vary anchors naturally between brand, page topic and plain descriptive phrases, the way real editors would link. Natural variation matters as much as the monthly count.",
        "q": "Does anchor text matter for monthly pace?"
      }
    ],
    "image": "/blog/backlinks-per-month-velocity.webp",
    "imageAlt": "Flat vector illustration of a calendar with chain links arriving at a steady pace along a rising line",
    "intro": [
      "There is no universal safe number of backlinks per month. A pace that looks natural for an established site in a busy niche would look absurd for a brand new five page website, and the reverse is also true. What matters is whether the rate fits your site's size, age and market, and whether the links themselves are relevant and real.",
      "This question is different from [how many backlinks you need to rank](/blog/how-many-backlinks-do-i-need-to-rank) in total, and confusing the two leads to bad buying. After seven years of building links, I set pace by context rather than a magic figure, which is how our [managed link building service](/managed-link-building) plans monthly work."
    ],
    "keyTakeaways": [
      "No fixed monthly limit exists: safe pace depends on site size, age and niche.",
      "Steady and relevant beats fast and random at every level.",
      "New sites should build slowly while content and trust catch up.",
      "Sudden bursts followed by silence look unnatural and rarely help.",
      "Review pace quarterly against impressions, positions and competitor activity."
    ],
    "keyword": "how many backlinks per month",
    "metaDescription": "There is no universal safe number of backlinks per month. What matters is pace against your site size, relevance and quality. Here is how to set the rate.",
    "publishDate": "2026-12-24",
    "readingMinutes": 6,
    "relatedService": {
      "href": "/managed-link-building",
      "label": "See our managed link building"
    },
    "sections": [
      {
        "heading": "Why link velocity myths persist",
        "paragraphs": [
          "Sellers love simple numbers because they are easy to package. A fixed monthly count sounds scientific, but it ignores everything that actually decides risk: how big the site is, how much content it publishes, how active its niche is, and whether the links come from real relevant pages or a network built for selling.",
          "Google does not publish a safe monthly allowance, because natural link growth has no single shape. A site mentioned in the press can gain many links in a week legitimately. A quiet local business gaining the same number from unrelated blogs looks manufactured. Context is the signal, which is why pace must be judged against your own footprint."
        ]
      },
      {
        "heading": "Setting a pace for a new or small site",
        "paragraphs": [
          "A new site should start gently. Claim profiles and partner mentions first, publish pages worth linking to, then add a small number of relevant links each month while the site's content and traffic grow. The aim is a profile that looks like a real business being discovered, because that is what it should be.",
          "As pages, impressions and enquiries grow, the pace can grow with them. More content gives more natural link targets, and a busier site can absorb more links without the pattern looking forced. Growth in pace should follow growth in the business, not run ahead of it hoping to drag rankings behind.",
          "Anchor text and target pages should vary just as naturally as the count. A new site whose first links all point to the homepage with the same commercial phrase looks engineered, whatever the monthly total. Spread early links across your strongest service pages and guides, with anchors that read the way a real editor would describe them. That variety is part of pace, because it is part of how natural the growth looks."
        ]
      },
      {
        "heading": "Setting a pace for an established site",
        "paragraphs": [
          "An established site with deep content, existing authority and competitors actively building links can sustain a faster monthly pace, provided quality holds. The constraint becomes relevance, not count: there are only so many genuinely suitable sites in a niche each month, and forcing volume beyond that means accepting weaker placements.",
          "This is where a planned [link building service](/link-building) earns its keep. Sequencing targets across service pages and guides, varying anchor text naturally, and spacing placements through the month produces a profile that reads as publishing and outreach, not a bulk order dumped in one week."
        ]
      },
      {
        "heading": "Warning signs your pace is wrong",
        "paragraphs": [
          "Too fast usually shows as a spike: many links in a few days, from unrelated sites, with repetitive commercial anchor text, followed by nothing. That pattern matches bought packages, and Google's spam policies treat link schemes as spam regardless of how the package was marketed. If a seller cannot explain where links will come from, pace is the least of your problems.",
          "Too slow has a cost too. If competitors in your niche earn relevant links every month and you add none, the gap widens quietly until positions slip. Safe does not mean static. It means a rate your site's size and activity can justify, maintained consistently, with quality checked on every placement."
        ]
      },
      {
        "heading": "Reviewing pace like a practitioner",
        "paragraphs": [
          "Each quarter, compare three things: your link growth, your Search Console impressions and positions, and what ranking competitors appear to be doing. If impressions rise with your current pace, hold it. If pages stall despite sound content, the issue may be relevance or targeting rather than volume, and more links of the same kind will not fix it.",
          "Keep a simple record of every link built: date, source, target page and anchor. That log turns pace from a feeling into evidence, and it makes any future audit far easier. Link building done steadily, relevantly and on the record is the version that keeps working when algorithms change."
        ]
      }
    ],
    "seoTitle": "How Many Backlinks Per Month Is Safe?",
    "slug": "how-many-backlinks-per-month",
    "sources": [
      {
        "label": "Google Search Central: Spam policies for Google web search",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search Central: Qualify your outbound links to Google",
        "url": "https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links"
      },
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      }
    ],
    "title": "How Many Backlinks Per Month Is Safe? Link Velocity Without the Myths"
  },
  {
    "slug": "unlinked-brand-mentions",
    "image": "/blog/unlinked-brand-mention-reclamation.webp",
    "imageAlt": "Illustration of a magnifying glass over an article panel with a highlighted mention connected by a glowing chain link to a website window.",
    "title": "Unlinked Brand Mentions: How to Find Them and Turn Them Into Links",
    "seoTitle": "Unlinked Brand Mentions: Turn Them Into Links",
    "metaDescription": "Find unlinked brand mentions with simple searches and alerts, qualify the best ones first, and ask politely for a link without sounding pushy or spammy.",
    "excerpt": "Someone already wrote about your brand but forgot the link. Here is how to find those mentions, qualify them quickly, and ask for the link in a way that actually gets a yes.",
    "category": "Link Building",
    "keyword": "unlinked brand mentions",
    "publishDate": "2026-12-25",
    "readingMinutes": 6,
    "intro": [
      "Unlinked brand mentions are pages that name your brand, product, or founder without linking to your site, and they are some of the easiest links you will ever earn. The author already knows you exist and already decided you were worth mentioning, so your outreach is a small favour request rather than a cold pitch. In my experience, that one difference makes the whole conversation far easier.",
      "The work has three parts: find the mentions, filter out the ones that are not worth chasing, and send a short, polite request that makes saying yes effortless. This guide walks through each part in the order I do it for clients, and it sits naturally alongside a broader plan for [how to build backlinks](/blog/how-to-build-backlinks) without relying on any single tactic."
    ],
    "keyTakeaways": [
      "An unlinked mention is a warm lead because the author already chose to reference your brand.",
      "Search engines, alerts, and backlink tools together find most mentions worth reclaiming.",
      "Qualify before you email: relevance, indexation, and page quality matter more than volume.",
      "The best request is short, specific, and gives the exact URL to link to.",
      "Track every ask so you follow up once, politely, and never pester the same editor twice."
    ],
    "sections": [
      {
        "heading": "What counts as an unlinked brand mention",
        "paragraphs": [
          "A mention can be your company name, a product name, a distinctive tagline, or the name of a founder who is publicly tied to the business. It appears in roundups, reviews, podcast show notes, resource lists, news coverage, and comparison articles. If the name is there but no clickable link points to your domain, that is a reclamation opportunity.",
          "Not every mention should become a link. A passing reference in a forum thread, a scraper site that copies other content, or a page that mentions you in a negative context is usually best left alone. The goal is not to collect links at any cost. It is to help readers who see your name reach the right page, which is exactly the sort of natural link Google describes as helpful for users."
        ]
      },
      {
        "heading": "How to find mentions without expensive tooling",
        "paragraphs": [
          "Start with search operators. Search your brand name in quotes, then exclude your own domain with a minus site operator so your own pages disappear from the results. Repeat the search with common misspellings, your product names, and your founder's name paired with your industry. Work through the first few pages of results and note anything that names you without linking.",
          "Then set up ongoing alerts so new mentions come to you instead of you hunting for them. A free alert service for your brand name, checked weekly, catches most fresh coverage while the article is still new and the author still remembers writing it. If you already use a backlink tool, its mention or content explorer features can widen the net, but they are a supplement rather than a requirement.",
          "Keep a simple spreadsheet from day one: the mentioning URL, the author or editor if you can find one, the date you found it, whether it links, and the status of your request. That sheet becomes your memory, and it stops you emailing the same person twice about the same page."
        ],
        "bullets": [
          "Quoted brand search with your own domain excluded",
          "Product name and founder name variations",
          "Weekly alerts for fresh mentions",
          "A tracking sheet with URL, contact, and status"
        ]
      },
      {
        "heading": "Qualify mentions before you spend time on outreach",
        "paragraphs": [
          "Before writing a single email, open each page and judge it like a reader. Is the site real, with genuine content and a clear audience? Is the mention in the main body of the article rather than buried in a comment or a copied sidebar? Is the page indexed and topically relevant to what you sell? A relevant mention on a modest site is worth more than a random name-drop on a huge but unrelated one.",
          "Prioritise mentions where a link genuinely helps the reader: a tool roundup that lists your product, a how-to article that cites your guide, or a review that discusses your service. These are the requests editors grant most often because the link improves their page. It is the same principle that makes [digital PR campaigns](/blog/digital-pr-campaigns) work, where coverage comes first and links follow naturally."
        ]
      },
      {
        "heading": "Write a request that is easy to say yes to",
        "paragraphs": [
          "Keep the email short and human. Thank the author for the mention, point to the exact sentence or section where your brand appears, and suggest the specific page on your site that readers would want. Give them the full URL so they can copy and paste it in seconds. Never demand a particular anchor text, and never make the request sound like an SEO transaction.",
          "Tone matters more than cleverness. Editors ignore emails that read like templates, and they respond to ones that sound like a person who actually read the article. Mention one genuine detail from the piece, keep the ask to a single sentence, and sign off with your real name. If you run outreach at any scale, this is the standard a good [link building service](/link-building) should hold itself to as well."
        ],
        "bullets": [
          "Thank them and reference the exact mention",
          "Suggest one specific, relevant URL",
          "Do not dictate anchor text or link attributes",
          "One polite follow-up at most, then let it go"
        ]
      },
      {
        "heading": "What to do after the link goes live",
        "paragraphs": [
          "When an editor adds your link, reply with a brief thank you and check the page once to confirm the link works and points to the right place. Log the result in your sheet. That small courtesy keeps the door open, and editors who linked once are far more likely to include you in future updates or new articles.",
          "Finally, treat reclamation as a routine rather than a one-off project. Brands that publish useful content, appear on podcasts, or get quoted in their niche accumulate new mentions every month. A short weekly check turns that steady trickle into a reliable source of relevant, editorial links that no outreach campaign has to manufacture from scratch."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Are unlinked brand mentions worth pursuing for a small business?",
        "a": "Yes, often more than for a large one. A small business usually has fewer mentions, so each one is manageable, and the sites mentioning you tend to be local, niche, or community publications where a link is highly relevant. Start with the mentions you already have before spending money on colder outreach."
      },
      {
        "q": "What if the mention uses the wrong name or outdated information?",
        "a": "That is actually a helpful reason to get in touch. Politely point out the correct name or detail, offer the accurate information, and suggest linking to your site so readers always land on the current version. Editors appreciate accuracy corrections, and the link request rides along naturally."
      },
      {
        "q": "Should I ask for a specific anchor text?",
        "a": "No. Suggesting exact anchor text makes a friendly request feel like a paid placement and can put editors off. Your brand name as the anchor is natural and perfectly fine. If they link a different phrase, accept it gracefully, because a relevant editorial link matters far more than the wording."
      },
      {
        "q": "How often should I check for new mentions?",
        "a": "Weekly is a sensible rhythm for most businesses. Fresh mentions are easier to convert because the author still remembers the article and may still be editing it. A monthly sweep is acceptable if mentions are rare, but do not let a backlog build up for a whole quarter."
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: Link best practices",
        "url": "https://developers.google.com/search/docs/crawling-indexing/links-crawlable"
      },
      {
        "label": "Google Search Central: Spam policies for Google web search",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search Central: SEO starter guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      }
    ],
    "relatedService": {
      "label": "See our link building service",
      "href": "/link-building"
    }
  },
  {
    "slug": "how-to-appear-in-google-ai-mode",
    "image": "/blog/google-ai-mode-answer.webp",
    "imageAlt": "Illustration of a search bar above a glowing AI answer panel with source cards connected below it.",
    "title": "How to Appear in Google AI Mode: What Actually Helps",
    "seoTitle": "How to Appear in Google AI Mode: What Helps",
    "metaDescription": "There is no switch for Google AI Mode, but helpful, well-structured, crawlable content gives your pages the best chance of being cited in its answers.",
    "excerpt": "AI Mode pulls from the same index as regular search, so the fundamentals matter more than tricks. Here is what genuinely improves your chances of being cited.",
    "category": "AI Search",
    "keyword": "how to appear in google ai mode",
    "publishDate": "2026-12-26",
    "readingMinutes": 6,
    "intro": [
      "There is no separate submission, schema type, or optimisation switch that gets your site into Google AI Mode. Google has been clear that AI features in Search draw on the same indexed, crawlable content as ordinary results, and that the existing fundamentals of helpful content and technical accessibility are what qualify a page to be shown or cited. Anyone promising a guaranteed placement is selling something Google does not offer.",
      "That is actually good news, because it means the work overlaps heavily with sound SEO. If you have already read our guide on [how to appear in Google AI Overviews](/blog/how-to-appear-in-google-ai-overviews), much of this will feel familiar. AI Mode goes further with conversational, follow-up style answers, so depth, clarity, and trust signals on your pages matter even more."
    ],
    "keyTakeaways": [
      "AI Mode uses the same index as Search, so crawlability and indexation come first.",
      "No special markup is required, and structured data must match visible page content.",
      "Answer the question directly, then support it with depth, evidence, and experience.",
      "Clear headings and scannable structure help systems extract and cite your content.",
      "Brand mentions and authoritative links elsewhere support whether you get cited at all."
    ],
    "sections": [
      {
        "heading": "Start with the same foundations as regular search",
        "paragraphs": [
          "Before thinking about AI answers, confirm the basics. Your important pages must be crawlable, indexable, and allowed to appear in search results, because content that Google cannot index cannot be cited. Check that robots rules, noindex tags, or preview controls are not accidentally blocking the pages you most want referenced, and make sure those pages are linked internally so they are easy to discover.",
          "Page experience still counts in the background. A page that loads slowly, jumps around, or buries its main content under popups is a poor candidate for citation and a poor experience for the reader who clicks through. None of this is glamorous, but in seven years of SEO work I have seen more visibility lost to basic technical neglect than to any missing AI tactic."
        ]
      },
      {
        "heading": "Write content that answers real questions completely",
        "paragraphs": [
          "AI Mode answers are built for questions, often longer and more specific than classic keywords. Pages that state the answer plainly near the top, then explain the reasoning, steps, and caveats underneath, give the system clean material to work with. Vague introductions that circle the topic for several paragraphs before saying anything useful are much harder to cite.",
          "Depth matters as much as directness. A page that covers the follow-up questions a reader would naturally ask, with first-hand experience and specific detail, is more likely to be useful across a whole conversation rather than a single query. This is the heart of [generative engine optimisation](/services/geo): making your expertise legible to systems that summarise, not just to people who click."
        ],
        "bullets": [
          "Lead with a direct answer, then expand",
          "Cover the obvious follow-up questions on the same page",
          "Use first-hand experience and concrete detail",
          "Keep information current and correct outdated sections"
        ]
      },
      {
        "heading": "Structure pages so machines and people can parse them",
        "paragraphs": [
          "Descriptive headings that mirror the questions readers ask, short paragraphs, and lists where a list genuinely helps all make a page easier to extract from. This is not about writing for robots. It is about removing ambiguity, so both a person skimming and a system summarising can tell exactly which section answers which question.",
          "Structured data can support that clarity where it accurately describes the visible content, such as product details, events, or organisation information. What it cannot do is manufacture eligibility. Adding markup that does not match the page, or chasing every schema type in the hope of an AI shortcut, wastes time and can create trust problems. Treat schema as labelling, not leverage."
        ]
      },
      {
        "heading": "Build the authority signals that get you cited",
        "paragraphs": [
          "When several pages answer a question equally well, systems still have to choose sources. A site that is mentioned, linked to, and referenced by other credible sites in its niche presents a stronger case than an isolated site saying the same thing. Digital PR, expert commentary, original resources, and genuinely useful tools all build that footprint over time.",
          "Consistency helps too. A clear About page, named authors with real credentials, accurate contact details, and a coherent topical focus across the site all help establish who you are and what you are qualified to speak about. This overlaps with [answer engine optimisation](/services/aeo) more broadly: being the source that systems and readers can verify, not just the page that matches a phrase."
        ]
      },
      {
        "heading": "Measure sensibly and avoid the common traps",
        "paragraphs": [
          "Do not judge AI visibility by a handful of manual searches. Answers vary by phrasing, location, and context, so a single check proves very little. Instead, watch Search Console for impressions and clicks on question-led queries, track whether branded searches and direct visits grow, and periodically sample a fixed set of important questions to see which sources get cited.",
          "Avoid the traps that keep circulating: bulk-generated pages targeting every conceivable question, content rewritten to sound like a chatbot, and paying for placements that promise AI citations. Google's spam policies apply to AI features just as they do to classic results. The durable strategy is unglamorous: publish genuinely helpful pages, keep them technically accessible, and earn a reputation worth citing."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Is there a way to submit my site to Google AI Mode?",
        "a": "No. There is no submission form, feed, or special file for AI Mode. If your pages are indexed and eligible to appear in Google Search, they are eligible to be considered for AI features. The practical work is improving the quality, structure, and accessibility of those pages."
      },
      {
        "q": "Does structured data help me appear in AI Mode?",
        "a": "It can help Google understand your page more clearly when it accurately reflects the visible content, but it is not a requirement and it does not guarantee citation. Add relevant schema where it genuinely describes the page, and spend the rest of your effort on the content itself."
      },
      {
        "q": "Will AI Mode reduce clicks to my website?",
        "a": "It can change click behaviour for informational queries, since some readers will be satisfied by the answer itself. That makes being cited, building brand recognition, and publishing content with depth beyond a summary more important, rather than less. Track your own data before assuming the impact."
      },
      {
        "q": "How is AI Mode different from AI Overviews?",
        "a": "AI Overviews appear within the standard results page as a summary above the listings. AI Mode is a more conversational experience where users ask follow-up questions and the system draws on multiple sources across the exchange. The underlying content requirements are broadly the same for both."
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: AI features and your website",
        "url": "https://developers.google.com/search/docs/appearance/ai-features"
      },
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Google Search Central: Introduction to structured data markup in Google Search",
        "url": "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data"
      },
      {
        "label": "Google Search Central: How Google Search works",
        "url": "https://developers.google.com/search/docs/fundamentals/how-search-works"
      }
    ],
    "relatedService": {
      "label": "See our GEO service",
      "href": "/services/geo"
    }
  },
  {
    "slug": "keyword-cannibalization",
    "image": "/blog/keyword-cannibalisation-pages.webp",
    "imageAlt": "Illustration of two overlapping web page panels with crossing arrows competing for one glowing search result marker.",
    "title": "Keyword Cannibalisation: How to Find It in Search Console and Fix It",
    "seoTitle": "Keyword Cannibalisation: Find and Fix It",
    "metaDescription": "Keyword cannibalisation splits your rankings across competing pages. Use Search Console to spot it, then merge, retarget, or re-link pages to fix it properly.",
    "excerpt": "When two of your own pages chase the same query, Google has to guess which one you mean. Here is how to spot the clash in Search Console and resolve it properly.",
    "category": "SEO",
    "keyword": "keyword cannibalization",
    "publishDate": "2026-12-27",
    "readingMinutes": 6,
    "intro": [
      "Keyword cannibalisation happens when two or more pages on your site target the same search intent, so Google alternates between them instead of ranking one strongly. The symptoms are familiar: positions that yo-yo week to week, clicks split across similar URLs, and a page you care about stuck below a weaker page you had forgotten existed.",
      "The good news is that you do not need paid tools to find it. Search Console shows you exactly which queries trigger multiple pages, and that data is more reliable than any third-party estimate. This guide explains how I check for cannibalisation during audits, how to decide which page should win, and how to fix the clash without losing the traffic you already have."
    ],
    "keyTakeaways": [
      "Cannibalisation is about shared search intent, not just identical keywords.",
      "Search Console query data reveals which of your pages compete for the same searches.",
      "Decide one primary page per intent before changing anything.",
      "Fixes include merging, retargeting, internal linking, and occasionally redirecting.",
      "Recheck the same queries after changes settle to confirm one page now leads."
    ],
    "sections": [
      {
        "heading": "What cannibalisation actually is, and is not",
        "paragraphs": [
          "Two pages mentioning the same phrase is not automatically a problem. A product page and a buying guide can both mention a term while serving different intents, and Google is quite capable of showing each for the right query. Cannibalisation only bites when the pages genuinely overlap: same intent, similar content, similar titles, and no clear signal about which one is the main answer.",
          "It usually creeps in through growth rather than a single mistake. A blog post targets a term your service page already covers. A new location page copies an old one. A category and a tag archive describe the same products. Left alone, the pages dilute each other's relevance, split internal links and backlinks, and make your rankings harder to predict. It is one of the first things I look for on any [SEO audit checklist](/blog/seo-audit-checklist) because the fix is often quick."
        ]
      },
      {
        "heading": "Find competing pages in Search Console",
        "paragraphs": [
          "Open the Performance report, look at queries over a decent date range, and pick a query that matters to the business. Then switch to the Pages view for that query. If two or more of your URLs have meaningful impressions for the same query, and especially if their positions keep swapping, you are looking at cannibalisation rather than a single clear winner.",
          "Work through your most valuable queries first rather than trying to audit everything at once. Note the competing URLs, their clicks, impressions, and average positions, and check whether the page Google prefers is the one you would choose. Sometimes Google picks the blog post over the service page simply because the post matches the wording more closely, which tells you exactly where the signals need strengthening."
        ],
        "bullets": [
          "Filter Performance data to one important query at a time",
          "Compare the Pages view for that query",
          "Flag URLs with overlapping impressions and swapping positions",
          "Prioritise queries tied to revenue or key services"
        ]
      },
      {
        "heading": "Decide which page should win",
        "paragraphs": [
          "Before editing anything, choose the primary page for that intent. Usually it is the page closest to the money for transactional queries, or the most comprehensive resource for informational ones. Consider which page has the stronger backlinks, the better conversion path, and the content that most completely satisfies the searcher. That page becomes the one everything else supports.",
          "Then decide what happens to the competing page. It might serve a genuinely different intent once you look closely, in which case it needs retargeting rather than removal. It might be a thinner duplicate that should be merged into the winner. Or it might be an outdated page that has no remaining purpose and should redirect. Naming the outcome for each URL first prevents half-fixes that leave the clash in place."
        ]
      },
      {
        "heading": "Apply the right fix for each situation",
        "paragraphs": [
          "If the pages overlap heavily, merge the best content into the primary page and redirect the weaker URL to it, so links and relevance consolidate in one place. If both pages deserve to exist, differentiate them properly: distinct titles, headings, and angles that match their separate intents, so Google no longer has to guess. Cosmetic tweaks to a title tag alone rarely resolve a real overlap.",
          "Internal links are your clearest signal of preference. Link to the primary page with descriptive anchor text from relevant articles, and remove or repoint internal links that push the competing page for the same intent. A deliberate [internal linking strategy](/blog/internal-linking-strategy) does a lot of this work quietly, because every link becomes a vote for the page you actually want to rank."
        ]
      },
      {
        "heading": "Verify the fix and stop it coming back",
        "paragraphs": [
          "After making changes, give Google time to recrawl and reprocess before judging the result. Then return to the same queries in Search Console and confirm that one page now takes the clear majority of impressions and clicks, with a steadier average position. If the wrong page still leads, strengthen the primary page's content and internal links further rather than reaching for heavier tools.",
          "Prevention is mostly process. Keep a simple keyword map that assigns one primary page to each important intent, and check it before publishing new content. Most cannibalisation I see was created by a well-meaning new post that nobody checked against existing pages. If your site has grown quickly and rankings feel unstable, a structured review through our [SEO service](/services/seo) can untangle it systematically."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Is keyword cannibalisation a Google penalty?",
        "a": "No. There is no penalty involved. Google simply chooses between your similar pages, and that choice can change as signals shift. The cost is diluted relevance and unstable rankings, not a punishment, which is why clarifying which page matters most usually resolves it."
      },
      {
        "q": "Should I delete the weaker page?",
        "a": "Rarely as a first step. If the page has useful content or backlinks, merge what is valuable into the primary page and redirect the old URL. Deleting outright throws away any equity the page holds and can leave broken links. Only remove a page with no value and no traffic."
      },
      {
        "q": "Can a blog post cannibalise a service page?",
        "a": "Yes, and it is one of the most common patterns. A detailed blog post can outrank the service page for a commercial query because it matches the wording better. The fix is to retarget the post toward the informational angle and link it clearly to the service page."
      },
      {
        "q": "How long does a cannibalisation fix take to show results?",
        "a": "It depends on how often Google recrawls the pages involved. Some sites see consolidation within a few weeks, while larger or slower sites take longer. Judge the change on Search Console data over a sensible period rather than checking positions daily."
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: Get started with Search Console",
        "url": "https://developers.google.com/search/docs/monitoring-debug/search-console-start"
      },
      {
        "label": "Google Search Central: SEO starter guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      },
      {
        "label": "Google Search Central: Link best practices",
        "url": "https://developers.google.com/search/docs/crawling-indexing/links-crawlable"
      }
    ],
    "relatedService": {
      "label": "See our SEO service",
      "href": "/services/seo"
    }
  },
  {
    "slug": "do-press-releases-help-seo",
    "image": "/blog/press-release-coverage-links.webp",
    "imageAlt": "Illustration of a press release document and megaphone linked to newspaper and news website pages",
    "title": "Do Press Releases Help SEO? What Google's Rules Actually Say",
    "seoTitle": "Do Press Releases Help SEO? Google Rules Explained",
    "metaDescription": "Do press releases help SEO? Learn how Google treats press release links, why they should be qualified, and when coverage still earns real search value.",
    "excerpt": "Press releases can support visibility and brand searches, but their links should be qualified. Here is how to use them without falling foul of Google rules.",
    "category": "Link Building",
    "keyword": "do press releases help seo",
    "publishDate": "2026-12-28",
    "readingMinutes": 6,
    "intro": [
      "Press releases can help SEO indirectly, but not in the way many sellers promise. A release that earns genuine coverage can put your brand in front of journalists, customers and partners, and that attention can lead to searches, mentions and editorial links later. The links inside the release itself are a different matter. Because you wrote or paid for that content, Google expects those links to be qualified with nofollow or sponsored, so they should not be treated as ordinary editorial endorsements.",
      "In seven years of link building work, I have seen press releases sold as a shortcut to rankings. That framing usually disappoints. Used honestly, a release is a communications tool first and an SEO asset second. It works best when there is real news behind it and when it sits inside a wider plan, such as [digital PR campaigns](/blog/digital-pr-campaigns) that aim for coverage a journalist would choose to write."
    ],
    "keyTakeaways": [
      "Links inside a press release you wrote or paid for should be qualified with nofollow or sponsored.",
      "The SEO value comes mainly from genuine coverage, brand searches and later editorial mentions.",
      "Syndicated copies of the same release on many sites rarely add much search value on their own.",
      "A release needs real news, such as a launch, award, partnership or useful data, to earn attention.",
      "Treat press releases as one part of link building, never as a guaranteed route to higher rankings."
    ],
    "sections": [
      {
        "heading": "What Google actually says about press release links",
        "paragraphs": [
          "Google is clear that links placed in content you control should not pass ranking credit as if another site had independently endorsed you. Its guidance on qualifying outbound links says links in press releases and similar distributed articles should use nofollow or sponsored. The reason is simple. A link you placed yourself, or paid to place, is not the same signal as a link an editor chose freely.",
          "This is not a ban on press releases. Google does not say you must never publish one. It says the relationship behind the link should be declared through the link attribute. If a distribution service promises followed links as the main selling point, that promise itself should make you pause and ask how the placement is being labelled."
        ]
      },
      {
        "heading": "Where the real SEO value comes from",
        "paragraphs": [
          "The useful outcome is coverage. If a trade publication reads your release, checks the story and writes its own piece, that article may link to you editorially because the journalist decided your page helps readers. That is a very different link from one embedded in the syndicated release text. It is also why the difference between [digital PR and link building](/blog/digital-pr-vs-link-building) matters when you plan a campaign.",
          "Coverage also creates brand demand. People who see your name in a trusted publication may search for it directly, visit your site, or mention you in future content. Those effects are harder to attribute neatly, but they are real marketing value. A release with no news value rarely creates them, however many sites republish it."
        ],
        "bullets": [
          "Genuine editorial coverage written by a journalist who chose the story.",
          "Brand searches and direct visits from readers who saw the announcement.",
          "Mentions on relevant sites that help people and search engines connect your brand with a topic.",
          "Relationships with publications that may cover stronger stories later."
        ]
      },
      {
        "heading": "Why syndication volume is a weak selling point",
        "paragraphs": [
          "Many press release packages boast about the number of sites that will carry your release. Volume sounds impressive in a sales deck, yet identical copies of the same text across low quality sites do not show that anyone valued the story. Search engines are built to group duplicate versions and pick a representative, so a long list of copies is not the same as broad independent coverage.",
          "I would rather see one relevant publication write a short, accurate piece than a hundred automated copies nobody reads. Relevance matters too. A local business announcing a new service gains little from unrelated sites in other countries, while a specialist tool may benefit from a handful of niche publications its buyers actually follow."
        ]
      },
      {
        "heading": "How to write a release that can earn coverage",
        "paragraphs": [
          "Start with the news test. What changed, who does it affect, and why should a reader care now? A product launch, a meaningful partnership, a local expansion, an award from a credible body or original findings from your own work can pass that test. A minor website redesign or a routine promotion usually cannot, and dressing it up as news fools nobody.",
          "Then make the journalist's job easy. Put the key facts in the opening lines, name the people involved, include one honest quote, and link to a page that supports the story rather than a generic homepage. Keep the language plain and British readers will thank you for it. Hype, superlatives and keyword stuffed anchor text make a release look like an advert, and editors treat it that way."
        ],
        "bullets": [
          "Lead with what happened, who it affects and why it matters now.",
          "Use specific facts you can stand behind, with no invented figures.",
          "Link to the most relevant supporting page, with natural anchor text.",
          "Qualify links in the distributed release with nofollow or sponsored."
        ]
      },
      {
        "heading": "Where press releases fit in a link building plan",
        "paragraphs": [
          "A sensible plan uses press releases for announcements and uses other methods for steady authority building. Guest articles, resource page outreach, partnerships and genuinely useful content can earn editorial links over time. Our [link building service](/link-building) is built around that slower, relevance first approach rather than bulk placements.",
          "If you do publish a release, judge it on coverage quality, referral visits and brand searches, not on a count of syndicated copies. Ask any provider how links will be qualified before you pay. An honest answer protects your site and sets the right expectation: a press release can support SEO, but it is not a loophole in Google's rules."
        ]
      }
    ],
    "faqs": [
      {
        "a": "They are links, but links inside a release you wrote or paid for should be qualified with nofollow or sponsored. That tells Google the link is not an independent editorial endorsement, so you should not rely on it for ranking credit.",
        "q": "Do press release links count as backlinks?"
      },
      {
        "a": "A normal, honestly labelled release is unlikely to hurt. Risk grows when links are left unqualified at scale, anchor text is stuffed with keywords, or the release is pushed through spammy networks built only to manipulate rankings.",
        "q": "Can a press release hurt my SEO?"
      },
      {
        "a": "Send one when you have real news, not to a fixed quota. A steady trickle of thin announcements trains editors to ignore you, while occasional releases with genuine substance are far more likely to earn coverage.",
        "q": "How often should a business send press releases?"
      },
      {
        "a": "Look at genuine coverage on relevant sites, referral traffic, brand searches and enquiries that mention the story. A long list of identical syndicated copies is a weak measure of whether the release worked.",
        "q": "What should I measure after a press release?"
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: Qualify outbound links",
        "url": "https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links"
      },
      {
        "label": "Google Search Central: Spam policies",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search Central: Creating helpful content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Google Search Central: SEO starter guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      }
    ],
    "relatedService": {
      "href": "/link-building",
      "label": "See our link building service"
    }
  },
  {
    "slug": "sponsored-posts-and-paid-links",
    "image": "/blog/sponsored-post-rel-label.webp",
    "imageAlt": "Illustration of a blog article page with a green label pinned to its corner above a link symbol",
    "title": "Sponsored Posts and Paid Links: How Labelling Works and Why It Matters",
    "seoTitle": "What Is a Sponsored Post? Paid Link Labelling Guide",
    "metaDescription": "What is a sponsored post, and how should paid links be labelled? A plain guide to rel sponsored, nofollow, disclosure and protecting both sites involved.",
    "excerpt": "A sponsored post is paid content, and its links should say so. Here is how rel sponsored labelling works and why it protects publisher and advertiser alike.",
    "category": "Guest Posting",
    "keyword": "what is a sponsored post",
    "publishDate": "2026-12-29",
    "readingMinutes": 6,
    "intro": [
      "A sponsored post is an article a publisher runs because an advertiser paid for it, supplied it, or gave something of value in return. The content may still be useful and well written, but the commercial relationship changes how its links should be handled. Google asks publishers to qualify paid links with rel sponsored, so search engines know the link exists because of a deal rather than a purely editorial choice.",
      "Labelling is sometimes treated as a nuisance that spoils the value of a placement. I see it the other way. Clear labelling protects the publisher's site, protects the advertiser from building on a link that breaks the rules, and keeps readers from being misled. If you are comparing placements, start with [how dofollow and nofollow links differ](/blog/dofollow-vs-nofollow-links) and then ask how each publisher labels paid work."
    ],
    "keyTakeaways": [
      "A sponsored post is paid content, even when the article itself is genuinely useful to readers.",
      "Paid links should carry rel sponsored so Google knows a commercial relationship sits behind them.",
      "Visible disclosure for readers and the link attribute for search engines do different jobs; use both.",
      "Labelling protects the publisher from spam policy risk and the advertiser from worthless placements.",
      "Any seller who hides paid labelling or promises secret followed links is a risk to both sides."
    ],
    "sections": [
      {
        "heading": "What makes a post sponsored",
        "paragraphs": [
          "Payment is the obvious trigger, but money is not the only form of value. Free products, free services, affiliate arrangements and reciprocal deals can all make content commercial. If a brand provided the article, approved the wording, chose the anchor text or paid for publication, calling it ordinary editorial content stretches the truth.",
          "Compare that with [what a guest post is](/blog/what-is-a-guest-post) in its cleanest form: a contributor writes something useful for another site's audience, the editor shapes it, and any link is there because it helps readers. Real life sits on a spectrum between those poles, which is exactly why honest labelling matters more than clever definitions."
        ]
      },
      {
        "heading": "How rel sponsored labelling works",
        "paragraphs": [
          "The label lives in the link code. A paid link can carry rel sponsored on its own or combined with nofollow, and Google treats both as a clear signal that the link should not be counted as an editorial vote. The reader still sees a normal clickable link, and the page can still send referral traffic and brand awareness.",
          "Labelling does not make a post invisible or worthless. It simply removes the pretence. A sponsored article on a relevant site with a real audience can still introduce your brand to the right readers, earn clicks and support a launch. What it should not do is quietly pass ranking credit as if no money changed hands."
        ],
        "bullets": [
          "rel sponsored marks a link that exists because of payment or another commercial deal.",
          "rel nofollow is the older, broader signal and can be combined with sponsored.",
          "rel ugc marks links in comments and other user generated areas.",
          "Ordinary editorial links to sources you genuinely recommend need no attribute."
        ]
      },
      {
        "heading": "Disclosure for readers is a separate job",
        "paragraphs": [
          "The link attribute speaks to search engines. Disclosure speaks to people. Readers deserve to know when content is advertising, and in the UK that expectation sits behind advertising standards as well as basic trust. A short line such as sponsored content or paid partnership near the top of the article does the job without ruining the reading experience.",
          "Publishers sometimes worry that disclosure will put readers off. In practice, clear labelling on a good article rarely causes the damage that being caught hiding a deal causes. Audiences forgive advertising. They are far less forgiving when they realise a recommendation was bought and dressed up as independent advice."
        ]
      },
      {
        "heading": "Why labelling protects both sides",
        "paragraphs": [
          "For the publisher, unlabelled paid links are a spam policy risk. A site that sells followed links at scale can lose trust in search, and that loss damages every future advertiser too. For the advertiser, a secretly followed paid link is a fragile asset. It can be discounted, removed, or become part of a pattern that draws attention to the whole link profile.",
          "This is why I would rather place a clearly labelled article on a relevant site with real readers than chase a hidden followed link on a site that sells to anyone. When we arrange [guest posts](/guest-posts), the conversation about labelling happens before publication, not after a problem appears. Both sides then know exactly what they are getting."
        ]
      },
      {
        "heading": "Questions to ask before you buy or sell a post",
        "paragraphs": [
          "Ask how the post will be disclosed to readers and how its links will be qualified. Ask who writes the content, whether the editor can change it, and whether the site publishes sponsored material in your niche at all. Vague answers, or a promise that nobody will ever know, tell you the placement depends on concealment.",
          "Also judge the audience, not only the metrics. A sponsored post earns its keep through relevant readers, clicks and enquiries, so check that the site covers your topic and looks maintained. If the only value on offer is a secret ranking boost, walk away. That boost is precisely what Google's rules are written to prevent."
        ],
        "bullets": [
          "How will readers be told this content is sponsored?",
          "Will paid links carry rel sponsored, and can you show an example?",
          "Who writes and edits the article, and can the editor refuse weak copy?",
          "Does this site have a real, relevant audience for the topic?"
        ]
      }
    ],
    "faqs": [
      {
        "a": "It is an article published because a brand paid for it or gave something of value in return. The content can still be helpful, but readers should be told it is sponsored and its paid links should carry rel sponsored.",
        "q": "What is a sponsored post in simple terms?"
      },
      {
        "a": "No. The link still works for readers and can send referral visits and enquiries. The attribute only tells search engines not to treat the link as an independent editorial endorsement for ranking purposes.",
        "q": "Does rel sponsored stop a link from sending traffic?"
      },
      {
        "a": "Not always. A guest post is contributed content written for another site's audience, while a sponsored post involves payment or value changing hands. When money is involved, the sponsored label and disclosure should apply.",
        "q": "Is a guest post the same as a sponsored post?"
      },
      {
        "a": "Yes, when the site is relevant and has real readers. A well placed sponsored article can build awareness, send qualified traffic and support a launch, even though its links should not pass ranking credit.",
        "q": "Can sponsored posts still help a business?"
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: Qualify outbound links",
        "url": "https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links"
      },
      {
        "label": "Google Search Central: Spam policies",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search Central: Creating helpful content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      }
    ],
    "relatedService": {
      "href": "/guest-posts",
      "label": "See our guest posts service"
    }
  },
  {
    "slug": "link-building-for-saas",
    "image": "/blog/saas-link-building-growth.webp",
    "imageAlt": "Illustration of a software dashboard with a rising chart connected by link symbols to smaller website windows",
    "title": "Link Building for SaaS Companies: What Works When Content Alone Stalls",
    "seoTitle": "Link Building for SaaS: What Works Beyond Content",
    "metaDescription": "Link building for SaaS that works when content stalls: integrations, comparison pages, original data, partnerships and outreach your buyers actually trust.",
    "excerpt": "SaaS content often stalls because every competitor publishes the same guides. These link building approaches give other sites a real reason to cite you.",
    "category": "Link Building",
    "keyword": "link building for saas",
    "publishDate": "2026-12-30",
    "readingMinutes": 6,
    "intro": [
      "Link building for SaaS works when your product gives other sites a reason to mention you that a blog post alone cannot. Integrations, templates, calculators, original data from your own user base and honest comparison pages all create natural link targets. Publishing more generic guides into a crowded niche rarely does, because every competitor is doing the same thing with the same headings.",
      "I see this pattern often. A SaaS team invests in content for a year, traffic plateaus, and the missing piece turns out to be authority rather than more articles. That is where structured [link building](/link-building) earns its place: earning relevant mentions and links that help your best pages compete, while the product itself supplies the reasons to link."
    ],
    "keyTakeaways": [
      "SaaS content stalls when every competitor publishes near identical guides on the same topics.",
      "Integrations, templates, tools and original data give other sites concrete reasons to link.",
      "Comparison and alternative pages attract links when they are honest and kept up to date.",
      "Partnerships with complementary tools often earn the most relevant SaaS links of all.",
      "Steady, relevant link earning beats bulk placements that have nothing to do with your buyers."
    ],
    "sections": [
      {
        "heading": "Why SaaS content alone often stalls",
        "paragraphs": [
          "Software niches are crowded and well funded. For almost any how to topic, a new entrant faces established tools with large content teams, strong domains and years of accumulated links. Matching their article count does not close the authority gap, and search engines have little reason to favour the newest copy of a familiar guide.",
          "The stall is not a sign that content is useless. It is a sign that content needs support. Pages that answer real buyer questions still matter, but they compete far better when relevant sites link to your domain and your product pages. Authority is the multiplier that makes the same content work harder.",
          "There is also a trust question that pure content cannot answer on its own. A buyer choosing software is choosing a supplier they may rely on for years, so they look for signs that other credible sites take the product seriously. Mentions in niche publications, partner pages and community discussions all feed that judgement. Search engines read similar signals when they decide which domain deserves visibility for competitive terms. When those signals are missing, even a well written guide can sit on page three while a thinner page from a better linked rival holds the traffic. Closing that gap is the practical job of link building, and it is why the work should start with relevance rather than volume."
        ]
      },
      {
        "heading": "Build linkable product assets, not only articles",
        "paragraphs": [
          "The strongest SaaS link targets usually come from the product. A free calculator, a template library, a public benchmark drawn from anonymised usage patterns, or a well documented integration gives bloggers and community managers something concrete to reference. People link to things that save their readers time.",
          "Original observations deserve special mention. If your tool sees how teams actually work, a careful summary of patterns, with honest method notes and no invented figures, can become a citation source in your niche. Journalists and newsletter writers are always looking for credible data they did not have to collect themselves."
        ],
        "bullets": [
          "Free tools and calculators that solve one narrow problem well.",
          "Templates, checklists and swipe files your buyers genuinely reuse.",
          "Integration pages that partner sites have a reason to reference.",
          "Original data summaries with clear methods and honest limits."
        ]
      },
      {
        "heading": "Comparison and alternative pages that deserve links",
        "paragraphs": [
          "Buyers search for alternatives and head to head comparisons before they commit to a subscription, so those pages carry commercial weight. They also attract links from review roundups and community threads when they are fair. A page that admits where a rival is stronger reads as trustworthy; a page that claims victory on every line reads as an advert.",
          "Keep these pages current. Pricing, features and integrations change, and an outdated comparison quietly erodes trust with readers and with the sites that linked to it. The same maintenance mindset applies in other sectors, as our guide to [link building strategies for ecommerce](/blog/link-building-strategies-for-ecommerce) shows for stores."
        ]
      },
      {
        "heading": "Partnerships are the most natural SaaS links",
        "paragraphs": [
          "Every integration partner, agency partner and complementary tool in your stack is a potential relevant link. Partner directories, joint webinars, shared guides and customer stories all create pages where linking to you is the obvious, helpful thing to do. These links tend to be topical, durable and hard for competitors to copy.",
          "Start by listing the tools your customers use alongside yours, then look for co-marketing that serves both audiences. A joint template or a shared benchmark gives both sides something worth promoting. That is slower than buying placements, but the relevance is exactly what search engines and buyers both reward."
        ]
      },
      {
        "heading": "Outreach that respects how SaaS buyers read",
        "paragraphs": [
          "Guest articles still work in SaaS when they are written for a specific audience and say something only your team could say. A practitioner piece on a niche publication, drawing on real implementation experience, beats a generic listicle on an unrelated site every time. Editors in software niches can spot filler quickly, and so can their readers.",
          "Pace matters as well. A steady rhythm of relevant links, month after month, looks like a growing product because it is one. That is the model behind our [managed link building](/managed-link-building): planned outreach, relevant placements and honest reporting, with no promise of guaranteed rankings. Combine it with product assets worth citing and the content you already have starts to move."
        ]
      }
    ],
    "faqs": [
      {
        "a": "Usually because competitors publish similar guides from stronger domains with more links. The content may be fine, but without authority behind it, search engines keep favouring established sites on the same topics.",
        "q": "Why does SaaS content stop growing traffic?"
      },
      {
        "a": "Free tools, templates, integration pages, original data summaries and honest comparison pages tend to earn links because other sites can reference them to help their own readers, not as a favour to you.",
        "q": "What pages earn the most links for a SaaS company?"
      },
      {
        "a": "Yes, when the publication reaches your buyers and the article shares real practitioner insight. Generic listicles on unrelated sites add little, while a strong piece in a niche community can earn traffic and links.",
        "q": "Are guest posts still useful for SaaS link building?"
      },
      {
        "a": "Expect gradual movement rather than a sudden jump. Relevant links, kept up to date comparison pages and growing brand mentions compound over months, and no honest provider can guarantee specific rankings or dates.",
        "q": "How quickly should a SaaS team expect results?"
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: Creating helpful content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Google Search Central: SEO starter guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      },
      {
        "label": "Google Search Central: Spam policies",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search Central: How Search works",
        "url": "https://developers.google.com/search/docs/fundamentals/how-search-works"
      }
    ],
    "relatedService": {
      "href": "/managed-link-building",
      "label": "See our managed link building"
    }
  },
  {
    "slug": "how-to-check-backlink-quality",
    "image": "/blog/backlink-quality-checks.webp",
    "imageAlt": "Magnifying glass inspecting a row of interlocking chain links with one link highlighted in green",
    "title": "How to Check Backlink Quality: 8 Signals to Run Before You Trust a Link",
    "seoTitle": "How to Check Backlink Quality: 8 Signals",
    "metaDescription": "Learn how to check backlink quality with 8 practical signals covering relevance, real traffic, editorial standards, placement, anchors and link attributes.",
    "excerpt": "A backlink is only worth trusting after a few simple checks. Here are the eight signals I run through before I count any link as a quality link.",
    "category": "Link Building",
    "keyword": "how to check backlink quality",
    "publishDate": "2026-12-31",
    "readingMinutes": 6,
    "intro": [
      "To check backlink quality, look past the headline metric and run eight practical signals: topical relevance, a real audience, editorial standards, a clean outbound link pattern, sensible placement, natural anchor text, the right link attributes, and an indexable page that is likely to stay live. A link that passes most of these checks is usually worth trusting.",
      "I have spent seven years in SEO, and the pattern is consistent. Weak links are usually easy to spot once you open the page and read it like a visitor, not like a spreadsheet. I use the same checks inside a wider [link audit process](/blog/link-audit-seo) and before any new placement."
    ],
    "keyTakeaways": [
      "Relevance comes first. A link from a closely related topic usually beats a stronger looking link from an unrelated site.",
      "Check for a real audience and real editorial standards, not just a domain score in a tool.",
      "Read the page. Placement, surrounding copy and anchor text tell you whether the link belongs there.",
      "Confirm the link attributes and that the page can be indexed and found by search engines.",
      "Judge the eight signals together. One weakness may be fine, but a cluster of weaknesses is a warning."
    ],
    "sections": [
      {
        "heading": "Signals 1 and 2: relevance and a real audience",
        "paragraphs": [
          "The first signal is topical relevance. Ask whether the linking page and the wider site genuinely cover subjects close to yours. A home improvement article linking to a guide on kitchen renovation makes sense to a reader. The same link dropped into an unrelated finance roundup looks placed, even if the site itself is well known. Relevance also works at page level, so read the actual article rather than judging the homepage alone.",
          "The second signal is whether the site has a real audience. Look for signs of normal publishing behaviour: articles written for a clear readership, sensible categories, recent updates, and pages that appear in search results for their own topics. Traffic estimates from tools can support this judgement, but they should never replace it."
        ]
      },
      {
        "bullets": [
          "Original articles with a clear audience and a consistent publishing rhythm.",
          "Selective outbound links that a reader would expect to find on the page.",
          "No long lists of unrelated commercial links across recent posts."
        ],
        "heading": "Signals 3 and 4: editorial standards and outbound links",
        "paragraphs": [
          "Next, check editorial standards. Does the site publish useful, original content with a consistent voice? Are author names, dates and contact details handled in a normal way? Thin articles written only to host links, copied content, and pages stuffed with unrelated commercial anchors all point the other way.",
          "Then look at the outbound link pattern. Open a few recent articles and see where they link. A healthy site links out selectively to relevant sources. A risky site links to casinos, loans, essay services and dozens of unrelated businesses in the same week. That pattern is a key clue in [how to spot a private blog network](/blog/how-to-spot-a-pbn)."
        ]
      },
      {
        "heading": "Signals 5 and 6: placement and anchor text",
        "paragraphs": [
          "Placement is the fifth signal. A link inside the main body copy, surrounded by relevant sentences, carries more weight with readers and looks far more natural than a link hidden in a footer, a sidebar blogroll, or a long list at the bottom of the page.",
          "Anchor text is the sixth signal. Natural anchors describe the destination in plain language, use a brand name, or form part of a normal sentence. Repeated exact match anchors across many sites look engineered, and anchors that promise more than the landing page delivers are poor practice for readers."
        ]
      },
      {
        "heading": "Signals 7 and 8: link attributes and indexability",
        "paragraphs": [
          "The seventh signal is the link attribute. A standard editorial link has no special attribute, while paid or sponsored placements should be qualified in line with Google guidance, and user generated links are handled differently again. There is nothing automatically wrong with a qualified link, but you should know what you are getting before you pay for it.",
          "The eighth signal is whether the page can be indexed and is likely to stay live. Check that the article URL loads properly, is not blocked from indexing, and sits within the normal structure of the site rather than on an orphan page nobody can reach. A stable publishing history matters too, because deleted posts and changed URLs waste spend."
        ]
      },
      {
        "bullets": [
          "Pass: relevant, read by real people, clean outbound pattern, natural placement and anchor.",
          "Pause: one or two weaknesses that the publisher can explain or fix before publication.",
          "Walk away: off topic, thin content, spammy outbound links or unclear attributes."
        ],
        "heading": "Putting the eight signals together",
        "paragraphs": [
          "No single signal decides quality on its own. I score a link in my head across all eight, then look for clusters. A relevant site with real readers, clean outbound links and sensible placement will usually pass even if its headline metrics are modest. A site that is off topic, thin on content, heavy with commercial outbound links and vague about attributes will usually fail, even if a tool paints it green.",
          "Keep a short record of what you checked for each placement, including the page URL, the anchor used and the date you verified it live. If you would rather start from a vetted list than check every site from scratch, you can [browse publisher websites](/websites) and still run these eight signals on the shortlist before you commit."
        ]
      }
    ],
    "faqs": [
      {
        "a": "Open the linking page and read it. Check that the topic is relevant, the content looks genuinely useful, the link sits naturally in the copy, and the anchor text reads like normal language. Then confirm the page is indexable and glance at recent posts to see whether outbound links look selective or spammy.",
        "q": "What is the quickest way to check backlink quality?"
      },
      {
        "a": "No. Domain scores are third party estimates, not a Google metric, and they say nothing about relevance, placement or editorial standards on the actual page. Use a score as one input alongside the eight signals, never as the whole decision.",
        "q": "Is a high domain score enough on its own?"
      },
      {
        "a": "Not at all. A qualified link on a relevant site with real readers can still send referral traffic and support brand visibility. The key point is honesty: you should know which attribute will be used before you agree to the placement, and the price should reflect it.",
        "q": "Are nofollow or sponsored links always low quality?"
      },
      {
        "a": "A light check every few months is sensible for your most important placements. Confirm the page is still live, the link and anchor are unchanged, and the site has not drifted into spammy outbound linking. Sites change hands and standards slip, so quality is not a one time judgement.",
        "q": "How often should I recheck links I already have?"
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: Spam policies for Google web search",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search Central: Qualify outbound links",
        "url": "https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links"
      },
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Google Search Central: SEO starter guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      }
    ],
    "relatedService": {
      "href": "/websites",
      "label": "Browse publisher websites"
    }
  },
  {
    "slug": "what-is-topical-authority",
    "image": "/blog/topical-authority-topic-cluster.webp",
    "imageAlt": "A central hub page connected to a cluster of smaller related article pages, forming a topic map",
    "title": "What Is Topical Authority? A Plain Guide for Small Sites",
    "seoTitle": "What Is Topical Authority? A Plain Guide",
    "metaDescription": "Topical authority means covering a subject in depth so search engines trust your site on it. Here is how small sites can build it, one cluster at a time.",
    "excerpt": "Topical authority is earned by covering a subject properly, not by publishing random posts. Here is how a small site builds it without a huge content team.",
    "category": "SEO",
    "keyword": "what is topical authority",
    "publishDate": "2027-01-01",
    "readingMinutes": 6,
    "intro": [
      "Topical authority means your website is recognised as a reliable source on a particular subject because you cover that subject in depth, from several angles, with pages that support each other. It is not a score Google publishes, and there is no certificate to apply for. It is simply what happens when your content, your internal links and your external mentions all point to the same conclusion: this site knows this topic.",
      "In seven years of SEO work I have seen small sites outrank much bigger ones this way. They did not publish more content overall. They published the right content around one subject, linked it together properly through a sensible [internal linking strategy](/blog/internal-linking-strategy), and kept it updated. This guide explains how to do the same without writing hundreds of articles."
    ],
    "keyTakeaways": [
      "Topical authority is built by covering one subject in depth, not by publishing on everything.",
      "A cluster works best with one strong hub page and supporting articles that answer related questions.",
      "Internal links between cluster pages show search engines how your content fits together.",
      "Depth beats volume: a few complete, updated pages beat many thin ones.",
      "Links and mentions from relevant sites reinforce the topic you want to be known for."
    ],
    "sections": [
      {
        "heading": "What topical authority actually means",
        "paragraphs": [
          "Think of it from a reader's point of view. If a site has one article about guest posting, you learn one thing. If it also explains what a guest post is, how outreach works, what placements cost and how to judge quality, you start to trust it as a source on that subject. Search engines read the same signals through your pages, your headings and your links.",
          "This is why random blogging rarely builds anything. Ten unrelated posts give a search engine ten weak signals. Ten connected posts around one subject give one strong signal, repeated in a way that is easy to understand. The subject also needs to match what you sell, because authority in the wrong topic does not help your service pages."
        ]
      },
      {
        "heading": "Start with one topic you can own",
        "paragraphs": [
          "Pick a topic close to your money pages, where you have real experience and where the questions are specific enough for a small site to answer well. A local accountant will not own the topic of tax, but could own tax questions for contractors in their city. Specificity is your advantage, because large sites usually write for everyone and answer nobody precisely.",
          "Use [keyword research](/blog/keyword-research-checklist) to list the questions people actually ask around that topic, then group them. Questions that share the same intent belong on one page. Questions with different intent each deserve their own page. That grouping exercise is the whole plan, so take it seriously before you write anything."
        ],
        "bullets": [
          "One hub page that covers the main topic and links out to every supporting article.",
          "Supporting articles that each answer one clear question in full.",
          "Service or product pages linked from the cluster where they genuinely help the reader.",
          "No orphan pages: every article should be reachable from at least one other page."
        ]
      },
      {
        "heading": "Write depth, not filler",
        "paragraphs": [
          "Depth means answering the question completely: the definition, the process, the common mistakes, the costs or trade-offs where relevant, and what to do next. It does not mean padding an article to an arbitrary word count. A complete answer in 900 words beats a vague one in 2,000 words every time, because readers and search engines both reward usefulness.",
          "Write from experience where you can. Examples from real work, honest limits and clear opinions are exactly what generic content lacks. Google's guidance on [helpful, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) makes the same point: content written to help a specific reader tends to perform better than content written only to rank."
        ]
      },
      {
        "heading": "Link the cluster together properly",
        "paragraphs": [
          "Internal links are how you show the shape of your expertise. The hub page links to each supporting article with descriptive anchor text. Supporting articles link back to the hub and sideways to related pieces where a reader would naturally want more detail. Done well, a visitor can move through the whole topic without ever returning to a search engine.",
          "Keep anchors descriptive and varied rather than repeating one exact phrase everywhere. If two pages start competing for the same query, that is a sign the cluster needs tidying, which is exactly the problem covered in our guide to [keyword cannibalisation](/blog/keyword-cannibalization). One page per intent keeps the signal clean."
        ]
      },
      {
        "heading": "Reinforce the topic from outside your site",
        "paragraphs": [
          "Your own pages make the claim. Other sites confirm it. Links and mentions from relevant publications, directories and industry sites tell search engines that your topic coverage is recognised beyond your own domain. This is where [link building](/link-building) and topical authority meet: a link from a site in your niche supports both the page it points to and the subject that page belongs to.",
          "Be patient with the order of work. Build the cluster first, then earn links to its strongest pages. Sending links to a thin site with no supporting content wastes most of their value, because there is nothing around the linked page to reinforce what it is about."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Is topical authority a Google ranking factor?",
        "a": "Google does not publish a topical authority score, so treat the term as a description of an outcome rather than a dial you can turn. Sites that cover a subject in depth, with clear internal linking and relevant external mentions, tend to rank more consistently across that subject. The practical work is the same either way: complete content, sensible structure and earned links."
      },
      {
        "q": "How many articles do I need for topical authority?",
        "a": "There is no fixed number. A tight cluster of one hub page and six to ten genuinely useful supporting articles can establish a small site in a narrow topic. What matters is whether the obvious questions in that topic are answered well and linked together, not whether you hit an arbitrary count."
      },
      {
        "q": "Can a new website build topical authority?",
        "a": "Yes, and narrow topics are where new sites have their best chance. Choose one subject close to what you sell, answer its questions completely, and resist the urge to blog about everything. Our SEO for a new website guide covers the order to do this in during the first months."
      },
      {
        "q": "Does topical authority help AI search answers?",
        "a": "It helps in the same indirect way it helps ordinary search. AI systems cite sources they can find and understand, and a site with clear, connected coverage of a subject is easier to understand and quote than a site with one isolated page. It is not a guarantee of citation, but it improves your chances."
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Google Search Central: SEO starter guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      },
      {
        "label": "Google Search Central: How to make your links crawlable",
        "url": "https://developers.google.com/search/docs/crawling-indexing/links-crawlable"
      }
    ],
    "relatedService": {
      "label": "See our SEO service",
      "href": "/services/seo"
    }
  },
  {
    "slug": "image-seo",
    "image": "/blog/image-seo-alt-text-optimisation.webp",
    "imageAlt": "A framed landscape photo with a magnifying glass, a tag and resize arrows beside it",
    "title": "Image SEO: Alt Text, File Names and Sizes That Help Pages Rank",
    "seoTitle": "Image SEO: Alt Text, File Names and Sizes",
    "metaDescription": "Image SEO is mostly simple habits: descriptive file names, honest alt text, sensible sizes and modern formats. Here is the checklist we use on every page.",
    "excerpt": "Images can bring search traffic and support the page they sit on, or they can slow it down and say nothing. Here are the habits that make them work.",
    "category": "SEO",
    "keyword": "image seo",
    "publishDate": "2027-01-02",
    "readingMinutes": 6,
    "intro": [
      "Image SEO is the practice of preparing images so search engines can understand them and visitors can load them quickly: descriptive file names, honest alt text, sensible dimensions, modern formats and placement near relevant copy. None of it is complicated, yet it is one of the most skipped parts of on-page SEO, because images feel like decoration rather than content.",
      "On our own site every blog post carries a header image at 1200 by 675 pixels in WebP format with a descriptive file name and alt text. That standard came from watching oversized, unnamed images quietly drag down page speed and add nothing to relevance. This guide covers the checks that matter, in the order I run them."
    ],
    "keyTakeaways": [
      "Name image files descriptively before upload, using plain words separated by hyphens.",
      "Alt text should describe the image for someone who cannot see it, not repeat keywords.",
      "Resize images to the size they are displayed at and compress them before upload.",
      "WebP usually gives smaller files than JPEG or PNG at similar quality.",
      "Place images near relevant text and link them where a larger view helps the reader."
    ],
    "sections": [
      {
        "heading": "Start with the file name",
        "paragraphs": [
          "A file called IMG_4821.jpg tells a search engine nothing. A file called guest-post-outreach-email-workflow.webp describes the image before anyone opens it. Rename files before uploading, using short descriptive words separated by hyphens, and keep the name honest. The name should match what the image actually shows, not the keyword you wish the page ranked for.",
          "This takes seconds per image and it is the one step you cannot easily fix later, because renaming a file after upload changes its URL. Build the habit into your publishing process rather than treating it as a clean-up job for later."
        ]
      },
      {
        "heading": "Write alt text for people first",
        "paragraphs": [
          "Alt text exists so that someone using a screen reader, or someone whose image failed to load, still understands what the image shows. Write a short, plain description of the image itself. If the image is purely decorative, an empty alt attribute is the correct choice, because it tells assistive technology to skip it.",
          "Keyword stuffing alt text helps nobody and reads badly. One natural mention of the subject is fine when it genuinely describes the picture. Google's [image SEO guidance](https://developers.google.com/search/docs/appearance/google-images) is clear that descriptive, useful alt text is what helps images appear in image search results."
        ],
        "bullets": [
          "Good: a balance scale comparing two website pages, one with a green link icon.",
          "Bad: best cheap guest post service buy guest posts SEO link building.",
          "Keep it to one short sentence in most cases.",
          "Do not start with the words image of, unless the format itself matters."
        ]
      },
      {
        "heading": "Size and compress before upload",
        "paragraphs": [
          "Uploading a 4000 pixel photo to display at 800 pixels wastes bandwidth on every visit and slows the page, especially on mobile connections. Resize images to roughly the largest size they will be displayed at, then compress them. For blog headers we use 1200 by 675, which covers full width display and social sharing previews without excess weight.",
          "Format matters too. WebP generally produces smaller files than JPEG or PNG at similar visual quality, and browser support is now broad. PNG still suits graphics that need transparency or crisp line art. If page speed is a wider problem, our [performance optimisation service](/services/performance-optimization) looks at images alongside scripts, fonts and hosting."
        ]
      },
      {
        "heading": "Place images where they support the copy",
        "paragraphs": [
          "Search engines read the text around an image to understand it, so placement is part of the signal. Put the image near the paragraph it illustrates, use a caption when it adds context, and make sure the page title and headings match the subject. An image dropped at the bottom of an unrelated page contributes very little.",
          "For product and service pages, original images beat stock photos. A real photo of your product, your work or your premises is unique, more trustworthy and more likely to earn clicks in image results. Stock images are fine for illustration, but they appear on thousands of other sites, so they carry less distinctive value."
        ]
      },
      {
        "heading": "Check indexing and structured data",
        "paragraphs": [
          "Images need to be crawlable to appear in image search. Avoid blocking image folders in robots.txt, and include important images in your sitemap where your platform supports it. For products, recipes and articles, [structured data](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data) can make images eligible for richer results, provided the markup matches what is visible on the page.",
          "Finally, audit what you already have. Our [SEO audit checklist](/blog/seo-audit-checklist) includes image checks, and they usually surface the same findings: oversized uploads, missing alt text and file names that say nothing. Fixing the worst offenders on your highest traffic pages is a quick win. The same applies to [ecommerce product pages](/blog/ecommerce-seo-tips), where image quality directly affects both rankings and sales."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Does alt text help SEO?",
        "a": "Yes, in a supporting way. Alt text helps search engines understand what an image shows, which helps the image appear in image search and reinforces the topic of the page. It is not a place to stuff keywords. Write it for a person who cannot see the image and the SEO benefit follows naturally."
      },
      {
        "q": "What size should blog images be?",
        "a": "For a header image that also serves as the social sharing preview, 1200 by 675 pixels is a practical standard. In-page images should be resized to about the width they display at. The goal is simple: no image should be much larger than the space it occupies on screen."
      },
      {
        "q": "Is WebP better than JPEG for SEO?",
        "a": "WebP usually gives a smaller file at similar quality, and smaller files mean faster pages, which is the real benefit. The format itself is not a ranking factor. Use WebP where your platform supports it, keep PNG for transparency and line art, and compress whatever format you choose."
      },
      {
        "q": "Should every image have alt text?",
        "a": "Every informative image should. Purely decorative images should have an empty alt attribute so screen readers skip them. The mistake to avoid is leaving alt text missing entirely on images that carry meaning, because then neither visitors nor search engines get the information."
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: Image SEO best practices",
        "url": "https://developers.google.com/search/docs/appearance/google-images"
      },
      {
        "label": "Google Search Central: SEO starter guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      },
      {
        "label": "Google Search Central: Introduction to structured data",
        "url": "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data"
      }
    ],
    "relatedService": {
      "label": "See our performance optimisation service",
      "href": "/services/performance-optimization"
    }
  },
  {
    "slug": "product-page-seo-checklist",
    "image": "/blog/product-page-seo-checklist.webp",
    "imageAlt": "An ecommerce product page layout beside a checklist panel with green tick marks",
    "title": "Product Page SEO Checklist: Pages That Have to Sell and Rank",
    "seoTitle": "Product Page SEO Checklist for Online Stores",
    "metaDescription": "A practical product page SEO checklist covering titles, descriptions, images, reviews, structured data and internal links, for pages that must sell and rank.",
    "excerpt": "Product pages have two jobs: rank in search and persuade a buyer. This checklist covers the checks that serve both, in the order I run them for stores.",
    "category": "Ecommerce SEO",
    "keyword": "product page seo checklist",
    "publishDate": "2027-01-03",
    "readingMinutes": 6,
    "intro": [
      "A product page ranks and sells when it answers the buyer's questions completely: what the product is, who it suits, what it costs, whether it is in stock, how delivery and returns work, and why this store is safe to buy from. Search engines reward the same completeness, because a page that satisfies a shopper usually satisfies a search query too.",
      "Most product pages I audit fail on basics rather than clever tactics: copied manufacturer descriptions, thin titles, missing delivery information and no reviews. This checklist works through the fixes in a sensible order. It pairs with our guide to [ecommerce category page SEO](/blog/ecommerce-category-page-seo), because category and product pages support each other."
    ],
    "keyTakeaways": [
      "Write unique titles and descriptions; copied manufacturer copy rarely ranks or persuades.",
      "Show price, stock, delivery and returns information clearly on the page.",
      "Use original images with descriptive file names and alt text.",
      "Reviews and questions from real buyers add unique content and trust.",
      "Link product pages from category pages, guides and related products."
    ],
    "sections": [
      {
        "heading": "Titles and descriptions that earn the click",
        "paragraphs": [
          "The title tag should name the product plainly, with the detail buyers search for: brand, model, size or key attribute where relevant. The meta description should read like a short sales line with a reason to click, not a keyword list. Google may rewrite either one, but a clear, accurate version gives it the best material to work with, as its [title link guidance](https://developers.google.com/search/docs/appearance/title-link) explains.",
          "On the page, the product name should be the main heading, followed by a description written for your customers. Manufacturer copy appears on every store selling the same item, so it gives search engines no reason to prefer your page and gives buyers no reason to trust your expertise. Even a short unique paragraph covering who the product suits and what problem it solves changes the page."
        ]
      },
      {
        "heading": "The buying information buyers look for",
        "paragraphs": [
          "Price, availability, delivery cost and timing, and returns terms should be visible without hunting. Hiding delivery charges until checkout is one of the fastest ways to lose a sale and earn a bounce back to the search results. If a product is out of stock, say so honestly, offer a notification option or a close alternative, and keep the page live if the product will return.",
          "Specifications belong in a tidy table or list: dimensions, materials, compatibility, warranty. Buyers compare on these details, and search engines extract them for long-tail queries. Writing them as readable text rather than an image of a spec sheet makes them usable for both."
        ],
        "bullets": [
          "Price and stock status visible near the buy button.",
          "Delivery options, costs and timeframes stated on the page.",
          "Returns terms summarised with a link to the full policy.",
          "Specifications in text, not locked inside an image or PDF."
        ]
      },
      {
        "heading": "Images that show the product properly",
        "paragraphs": [
          "Product images carry the sale. Show the product from the angles a buyer would inspect in a shop, include a sense of scale where size matters, and keep backgrounds clean and consistent. Original photography also helps in image search, where shoppers often start. Our [image SEO guide](/blog/image-seo) covers file names, alt text and sizing in detail.",
          "Keep image files reasonably sized so the page loads quickly on mobile, where much shopping now happens. A beautiful gallery that takes ten seconds to appear sells nothing. Compress, resize to display size and lazy load images below the first screen where your platform allows it."
        ]
      },
      {
        "heading": "Reviews, questions and structured data",
        "paragraphs": [
          "Reviews are unique content you do not have to write. They answer objections, mention use cases you would never think of, and reassure the next buyer. Ask for them after delivery, publish them honestly including the critical ones, and reply where a response helps. A questions and answers section works the same way for pre-sale doubts.",
          "Product [structured data](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data) can make your page eligible for richer search results showing price, availability and review ratings. The markup must match what is visible on the page. Marking up prices or ratings that visitors cannot see breaks Google's rules and risks losing the enhancement entirely."
        ]
      },
      {
        "heading": "Internal links and page hygiene",
        "paragraphs": [
          "Product pages should be reachable within a few clicks from the homepage, through category pages that link to them with descriptive anchors. Related product links, buying guides and blog posts that mention the product all help search engines understand where the page fits. Our wider [ecommerce SEO tips](/blog/ecommerce-seo-tips) cover how these pieces connect across a store.",
          "Watch for duplicate product URLs created by colour or size variants, tracking parameters or multiple categories. Choose one main URL per product and point the variants to it with canonical tags where appropriate. When a product is discontinued permanently, redirect its page to the closest alternative rather than leaving a dead end for visitors and links."
        ]
      }
    ],
    "faqs": [
      {
        "q": "How long should a product description be?",
        "a": "Long enough to answer the buyer's real questions, and no longer. For a simple product that might be a short paragraph plus specifications. For an expensive or technical product, buyers expect detail on suitability, compatibility and care. Completeness matters more than word count."
      },
      {
        "q": "Should I keep out of stock product pages live?",
        "a": "If the product will return, keep the page live, mark it clearly as out of stock and offer alternatives or a stock notification. If it is gone for good, redirect the URL to the closest equivalent product or its category page, so visitors and existing links land somewhere useful."
      },
      {
        "q": "Do product reviews help SEO?",
        "a": "They help in practical ways: fresh unique content on the page, answers to real buyer questions, and ratings that can appear in search results through structured data. They also help conversion, which is the point of the page. Publish genuine reviews only, including critical ones."
      },
      {
        "q": "What is the most common product page SEO mistake?",
        "a": "Copied manufacturer descriptions. When fifty stores publish identical copy, search engines have little reason to rank any particular one, and buyers learn nothing about why they should choose you. A unique, helpful description is the single highest value fix on most product pages."
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: Influencing title links in search results",
        "url": "https://developers.google.com/search/docs/appearance/title-link"
      },
      {
        "label": "Google Search Central: Introduction to structured data",
        "url": "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data"
      },
      {
        "label": "Google Search Central: Image SEO best practices",
        "url": "https://developers.google.com/search/docs/appearance/google-images"
      },
      {
        "label": "Google Search Central: SEO starter guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      }
    ],
    "relatedService": {
      "label": "See our ecommerce SEO service",
      "href": "/services/complete-ecommerce-management"
    }
  },
  {
    "slug": "faceted-navigation-seo",
    "image": "/blog/faceted-navigation-filter-index.webp",
    "imageAlt": "Ecommerce filter panels feeding a funnel that reduces many duplicate page cards to a few clean pages",
    "title": "Faceted Navigation SEO: How to Stop Filters Flooding Your Index",
    "seoTitle": "Faceted Navigation SEO: Filters and Indexing",
    "metaDescription": "Faceted navigation can create thousands of duplicate URLs that waste crawl budget. Here is how to choose which filter pages to index, block or canonicalise.",
    "excerpt": "Filters help shoppers narrow a catalogue, but left unmanaged they generate endless near-duplicate URLs. Here is how to keep the useful ones and control the rest.",
    "category": "Ecommerce SEO",
    "keyword": "faceted navigation seo",
    "publishDate": "2027-01-04",
    "readingMinutes": 6,
    "intro": [
      "Faceted navigation is the filter system on a category page: size, colour, brand, price range and so on. It is excellent for shoppers and dangerous for SEO, because every combination of filters can create a new URL. A store with a few hundred products can generate tens of thousands of near-duplicate pages, most of which should never be indexed.",
      "The fix is not to remove filters. It is to decide deliberately which filtered pages deserve to exist in search results, which should point to a main category page, and which search engines should not crawl at all. This guide explains how to make those decisions without breaking the shopping experience."
    ],
    "keyTakeaways": [
      "Every filter combination can create a URL, so unmanaged filters flood your index with duplicates.",
      "Index only filtered pages that match real search demand and hold enough products.",
      "Use canonical tags to point minor variations back to the main category page.",
      "Block crawling of combinations with no search value, such as sorting and price sliders.",
      "Keep filter URLs clean and consistent so rules are easy to apply."
    ],
    "sections": [
      {
        "heading": "Why filters cause SEO problems",
        "paragraphs": [
          "A category page with five filter groups, each with several options, can produce thousands of combinations: red shoes, red shoes size nine, red shoes size nine under a certain price, sorted by newest, and so on. Most of these pages contain nearly identical product lists. Search engines spend crawl time on them instead of your real pages, and the duplicates dilute the signals pointing at your main category page.",
          "The symptoms are recognisable: Search Console reports huge numbers of discovered or duplicate pages, category rankings wobble, and new products take a long time to be indexed. It is one of the most common technical findings in [ecommerce SEO](/services/complete-ecommerce-management) audits of larger stores."
        ]
      },
      {
        "heading": "Decide which filter pages deserve indexing",
        "paragraphs": [
          "Some filtered pages match genuine searches. If people search for a specific brand within a category, or a product type with a defining attribute, a dedicated page can rank and sell. The test is demand plus substance: is there real search interest, and does the page hold enough products to be a satisfying result? Both need to be true.",
          "Pages that pass the test should be treated as real landing pages: a clean URL, a unique title and heading, a short introduction, and internal links from the parent category. This is the same thinking behind our [category page SEO guide](/blog/ecommerce-category-page-seo). A filtered page you want indexed should look deliberate, not accidental."
        ],
        "bullets": [
          "Index: high demand combinations with plenty of products and a unique title.",
          "Canonicalise: minor variations that shoppers use but nobody searches for.",
          "Block from crawling: sorting options, price ranges and multi-select combinations.",
          "Never index: empty results, single product filters and session-based URLs."
        ]
      },
      {
        "heading": "Canonical tags for minor variations",
        "paragraphs": [
          "For variations that are useful to shoppers but not worth indexing, a canonical tag pointing to the main category page tells search engines which version counts. This consolidates ranking signals onto the page you actually want to rank. Google's [canonicalisation guidance](https://developers.google.com/search/docs/crawling-indexing/canonicalization) explains how it chooses between duplicate URLs when you do not specify.",
          "Canonicals are a hint, not an order, and they work best when the pages are genuinely similar. If a filtered page shows a very different product set, a canonical to the parent may be ignored. That is another reason to reserve indexing for combinations with real demand and treat the rest consistently."
        ]
      },
      {
        "heading": "Control crawling of low value combinations",
        "paragraphs": [
          "Sorting parameters, price sliders and multi-select filters almost never match searches, so search engines do not need to crawl them. Robots.txt rules can block those URL patterns, provided your URLs follow a predictable structure. Google's advice on [URL structure](https://developers.google.com/search/docs/crawling-indexing/url-structure) is worth reading before you write those rules, because a sloppy pattern can block pages you care about.",
          "Be careful with the order of operations. Blocking a URL in robots.txt prevents crawling, which also prevents search engines from seeing a noindex tag or canonical on that page. For pages already indexed that you want removed, allow crawling first with a noindex instruction, then block once they drop out. Rushing this sequence is a classic way to leave duplicate pages stuck in the index."
        ]
      },
      {
        "heading": "Keep the shopping experience intact",
        "paragraphs": [
          "None of this requires making filters worse for customers. Shoppers can still filter by size, colour and price exactly as before. The changes sit underneath: which URLs search engines crawl, which they index, and which page gets the credit. Test the store thoroughly after any change, especially pagination, because filters and page numbers interact in ways that surprise people.",
          "Review the setup whenever the catalogue changes significantly. A filter combination that held three products last year might hold fifty now and deserve its own page. Treat faceted navigation as ongoing housekeeping, like the checks in our [ecommerce SEO tips](/blog/ecommerce-seo-tips), rather than a one-time project."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Should filter pages be indexed?",
        "a": "Only the combinations that match real search demand and contain enough products to satisfy a visitor. Those pages should be built properly with unique titles and introductions. All other combinations should canonicalise to the parent category or be blocked from crawling, so they do not dilute your main pages."
      },
      {
        "q": "Is noindex or robots.txt better for filter URLs?",
        "a": "They do different jobs. Noindex removes a page from search results but still requires crawling to be seen. Robots.txt stops crawling, which saves crawl budget but also hides any noindex or canonical on the page. For already indexed duplicates, use noindex first, then block crawling once they are out."
      },
      {
        "q": "Can faceted navigation hurt a small store?",
        "a": "Yes, though the scale is smaller. Even a modest catalogue can generate hundreds of duplicate filter URLs, which is enough to confuse indexing on a young site. The same rules apply: index deliberate combinations, canonicalise minor variations and block sorting and price parameters."
      },
      {
        "q": "How do I know which filters people search for?",
        "a": "Check Search Console queries for your category pages, look at your own site search data, and test likely combinations in a keyword tool. If shoppers repeatedly filter by an attribute and search engines show demand for that phrasing, the combination is a candidate for its own page."
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: What is URL canonicalisation",
        "url": "https://developers.google.com/search/docs/crawling-indexing/canonicalization"
      },
      {
        "label": "Google Search Central: URL structure best practices",
        "url": "https://developers.google.com/search/docs/crawling-indexing/url-structure"
      },
      {
        "label": "Google Search Central: SEO starter guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      }
    ],
    "relatedService": {
      "label": "See our ecommerce SEO service",
      "href": "/services/complete-ecommerce-management"
    }
  },
  {
    "slug": "what-should-an-seo-report-include",
    "image": "/blog/monthly-seo-report-metrics.webp",
    "imageAlt": "A clean report dashboard with a rising line chart, bar charts and a magnifying glass checking the metrics",
    "title": "What a Monthly SEO Report Should Include (and What to Ignore)",
    "seoTitle": "What Should an SEO Report Include?",
    "metaDescription": "A useful monthly SEO report shows work done, rankings, traffic, conversions and next steps. Here is what to ask for, and the vanity metrics to ignore.",
    "excerpt": "If your SEO report is a pile of charts with no explanation, you are not being reported to, you are being decorated. Here is what a useful report contains.",
    "category": "SEO",
    "keyword": "what should an seo report include",
    "publishDate": "2027-01-05",
    "readingMinutes": 6,
    "intro": [
      "A monthly SEO report should answer four questions in plain language: what work was done, what changed as a result, what it means for the business, and what happens next month. Rankings, traffic and conversions belong in it, but only with context. A chart without an explanation is decoration, not reporting.",
      "I have seen reports from other providers that clients forwarded to me, full of impressive looking graphs that said nothing about whether the phone rang more often. This guide sets out what to ask for, whether your SEO is done by an agency, a freelancer or your own team, and which numbers you can safely ignore."
    ],
    "keyTakeaways": [
      "Start with work completed: pages improved, content published, links earned.",
      "Report rankings for agreed keywords, with movement explained rather than just shown.",
      "Traffic matters most when split by landing page and tied to enquiries or sales.",
      "Conversions are the point; everything else is a leading indicator.",
      "Every report should end with next steps and anything blocking progress."
    ],
    "sections": [
      {
        "heading": "Work completed, in plain language",
        "paragraphs": [
          "The first section should list what was actually done: pages rewritten, technical fixes shipped, articles published, links placed with their URLs. This is the part you are paying for, so it should be specific enough to check. Vague lines about ongoing optimisation tell you nothing and cannot be verified.",
          "If link building is part of the retainer, ask for the live URLs of placements, not just counts. A [managed link building](/managed-link-building) report that hides the actual pages is a warning sign we discuss in our guide to [how much link building costs](/blog/how-much-does-link-building-cost). You should always be able to click through and see what you bought."
        ]
      },
      {
        "heading": "Rankings with context",
        "paragraphs": [
          "Ranking reports should track an agreed set of keywords that match what you sell and where you sell it, measured consistently month to month. Movement should be explained: a drop after a site change, a gain after new content, a competitor entering the results. Positions also vary by location and device, so treat single day snapshots with suspicion and look at the trend.",
          "Be wary of reports padded with keywords nobody searches for, chosen because they rank easily. Ranking first for a phrase with no demand is worth nothing. The keyword list itself is worth reviewing every few months against what customers actually type, which is the same discipline as keyword research done properly."
        ],
        "bullets": [
          "Agreed target keywords tied to services or products, not vanity phrases.",
          "Month on month movement with a short explanation for big changes.",
          "Visibility across the whole keyword set, not just a few winners.",
          "Honest reporting of drops, with a plan to address them."
        ]
      },
      {
        "heading": "Traffic that connects to the business",
        "paragraphs": [
          "Organic traffic is useful when it is broken down by landing page, so you can see which pages attract visitors and whether those pages are the ones that generate enquiries. Total sessions going up while your service pages stay flat is not progress, it is usually a blog post doing well. That can be valuable, but the report should say which it is.",
          "Search Console data belongs here too: impressions, clicks and average position for your important queries, straight from Google. It is free, it is the closest thing to ground truth, and any provider should be happy to show it. If you do not have access to your own Search Console and analytics accounts, fix that before anything else."
        ]
      },
      {
        "heading": "Conversions are the point",
        "paragraphs": [
          "Enquiries, calls, bookings and sales from organic search are the numbers that justify the spend. Tracking is not always perfect, especially for phone calls, but a report that never mentions conversions is avoiding the only question that matters. Even a simple count of form submissions and tracked calls, compared month on month, changes the conversation.",
          "This also keeps expectations honest. SEO builds over months, and early reports will mostly show work done and leading indicators moving. That is normal. What is not normal is a year of reports with rising charts and no change in enquiries. Our guide to [how many backlinks you need to rank](/blog/how-many-backlinks-do-i-need-to-rank) makes the same point about judging effort by outcomes."
        ]
      },
      {
        "heading": "Vanity metrics and next steps",
        "paragraphs": [
          "Domain scores from third party tools, total backlink counts with no quality check, and social follower numbers are the usual padding. They are not meaningless in every context, but they do not show whether SEO is working, and they are easy to inflate. If a report leads with them, ask what changed for rankings, traffic and enquiries instead.",
          "A good report ends with next month's plan and anything blocking progress: approvals needed, content waiting on you, technical issues your developer must fix. That turns the report into a working document rather than a receipt. If your current provider cannot explain their report in a ten minute call, the report is the problem, and possibly the provider too. Our [SEO service](/services/seo) reports are built around the four questions at the top of this guide."
        ]
      }
    ],
    "faqs": [
      {
        "q": "How often should SEO be reported?",
        "a": "Monthly suits most businesses. SEO moves slowly enough that weekly reports mostly show noise, and quarterly reports leave problems unaddressed for too long. Monthly reporting with a short call to explain the numbers gives you oversight without drowning you in charts."
      },
      {
        "q": "What if rankings go down one month?",
        "a": "Ask why, and expect a specific answer. Algorithm updates, competitor activity, site changes and seasonal demand all move rankings. A single month dip with an explanation and a response plan is normal. Repeated drops with no explanation are a reason to question the work."
      },
      {
        "q": "Should I have access to my own analytics?",
        "a": "Yes, always. Search Console and analytics should sit under accounts you own, with your provider given access. If a provider insists on reporting only from their own tools and will not share raw data, you cannot verify anything they tell you."
      },
      {
        "q": "Are domain authority scores useful in reports?",
        "a": "Only as rough context. Scores like Domain Authority and Domain Rating are third party estimates, not Google metrics, and they can rise while your rankings and enquiries fall. A report that celebrates a score increase without showing business results is showing you the wrong thing."
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: SEO starter guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      },
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      },
      {
        "label": "Google Search Central: Spam policies for Google web search",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      }
    ],
    "relatedService": {
      "label": "See our SEO service",
      "href": "/services/seo"
    }
  },
  {
    "slug": "tiered-link-building",
    "image": "/blog/tiered-link-building-layers.webp",
    "imageAlt": "A layered pyramid of website pages linking upwards through a middle layer to one top page",
    "title": "Tiered Link Building: What It Is, How It Works and the Risk",
    "seoTitle": "Tiered Link Building: How It Works and Risks",
    "metaDescription": "Tiered link building points links at your links to boost them. Here is how the layers work, why sellers use it, and where the risk really sits for your site.",
    "excerpt": "Tiered link building is sold as a clever way to strengthen your backlinks. Here is what the layers actually are, and why the risk usually outweighs the gain.",
    "category": "Link Building",
    "keyword": "tiered link building",
    "publishDate": "2027-01-06",
    "readingMinutes": 6,
    "intro": [
      "Tiered link building means building links to the pages that link to you, in layers. Your website sits at the top. Tier one links point directly at your site, usually from guest posts or similar placements. Tier two links point at those tier one pages to strengthen them, and tier three links point at tier two. The idea is to pass more authority up the chain while keeping the weakest links at a distance from your site.",
      "You will meet this term in cheap link packages, where it is presented as sophisticated. Sometimes it is used carefully. More often it is a way to inflate link counts with low quality placements. This guide explains how it works, where the risk sits, and what to do instead."
    ],
    "keyTakeaways": [
      "Tier one links point at your site; lower tiers point at the pages linking to you.",
      "The aim is to strengthen tier one pages without exposing your site to weak links.",
      "In practice, lower tiers are usually bulk, low quality links that add little.",
      "Google treats link schemes as spam regardless of how many layers hide them.",
      "One strong, relevant link beats a pyramid of weak ones."
    ],
    "sections": [
      {
        "heading": "How the layers are supposed to work",
        "paragraphs": [
          "Imagine a guest post on a decent blog linking to your service page. That is tier one. If other pages link to that guest post, it may become stronger and pass more value to you. Those are tier two. Tier three links then point at the tier two pages. Sellers argue the distance protects your site, because the spammiest links never touch your domain directly.",
          "The logic is not entirely imaginary. Links do pass value through pages, which is why internal linking works. The problem is what fills the lower tiers in real packages: automated blog comments, forum profiles, article directories and other bulk placements that exist only to be counted. Weak pages linking to weak pages add very little, however neatly the pyramid is drawn."
        ]
      },
      {
        "heading": "Why sellers like it",
        "paragraphs": [
          "Tiered packages let a seller advertise huge link numbers at a low price. A package promising hundreds of links sounds substantial until you learn that only a handful point at your site and the rest point at each other. The reporting looks busy, the cost to deliver is tiny, and the buyer struggles to judge quality because the structure is deliberately complicated.",
          "Compare that with straightforward [link building](/link-building), where every placement is a real page you can open, read and judge. Transparency is the difference. If a provider cannot show you the exact pages linking to your site and explain why each one is there, the structure is hiding something."
        ],
        "bullets": [
          "Ask how many links point directly at your site, not at other links.",
          "Ask to see the tier one pages before you pay.",
          "Be suspicious of packages sold mainly on total link count.",
          "Check whether lower tiers are automated bulk placements."
        ]
      },
      {
        "heading": "Where the risk sits",
        "paragraphs": [
          "Google's [spam policies](https://developers.google.com/search/docs/essentials/spam-policies) treat link schemes as a violation whether the links point at your site or at pages built to support it. Layers do not make a scheme invisible; they make it more obviously engineered. If tier one pages are part of an obvious network, the risk lands on your site anyway, because those are the links pointing at you.",
          "There is also a practical risk. Tier one pages built only for links tend to disappear, get deindexed or fill up with other buyers' links. When they do, whatever value the pyramid was supposed to pass evaporates. Our guide to [toxic backlinks](/blog/what-is-a-toxic-backlink) explains how to judge whether links you already have are worth worrying about."
        ]
      },
      {
        "heading": "Is there a legitimate version?",
        "paragraphs": [
          "Supporting a genuinely good piece of content with promotion is normal marketing. If you publish a strong guest article or a digital PR story, sharing it, linking to it from your own relevant pages and earning further mentions all help it perform. That is not tiered link building in the package sense; it is simply promoting good content, and every link involved would pass a quality check on its own.",
          "The dividing line is intent and quality. Links built to help real readers find real content are fine. Links built in bulk to manipulate rankings, hidden behind layers, are the scheme Google describes. Our explainer on [white hat link building](/blog/what-is-white-hat-link-building) sets out where that line sits in practice."
        ]
      },
      {
        "heading": "What to do instead",
        "paragraphs": [
          "Spend the budget on fewer, better tier one links: relevant sites with real readers, sensible placement and natural anchor text. Then support your own pages with internal links so the value spreads where you need it. That approach is slower to describe in a sales page and much easier to verify, which is exactly why honest providers prefer it.",
          "If you are comparing packages, judge them by the pages you can inspect. Browse real publisher sites through [our websites list](/websites), check relevance and traffic, and ask what each placement costs and why. A short list of links you understand beats a pyramid you cannot."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Is tiered link building against Google's rules?",
        "a": "Building links in layers to manipulate rankings falls under Google's link scheme policy, even if the weakest links do not point directly at your site. Promoting genuinely good content so real readers find it is different. The distinction is whether the links exist for readers or only for rankings."
      },
      {
        "q": "Do tier two links strengthen tier one links?",
        "a": "In principle, a page with good links pointing to it can pass more value onward. In practice, tier two links in cheap packages are bulk, low quality placements that add very little. The theory is sound; the typical execution is not."
      },
      {
        "q": "How can I tell if a package uses tiered links?",
        "a": "Ask how many links point directly at your website and ask to see those pages. If the headline number is hundreds but only a few links touch your domain, the rest are lower tiers. Reputable providers will show you placements and explain each one."
      },
      {
        "q": "What should I buy instead of a tiered package?",
        "a": "Fewer placements on relevant sites with real audiences, where you can see the page, the placement and the anchor text before paying. Support them with good internal linking on your own site. It costs more per link and delivers value you can actually verify."
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: Spam policies for Google web search",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search Central: Qualify outbound links",
        "url": "https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links"
      },
      {
        "label": "Google Search Central: SEO starter guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      }
    ],
    "relatedService": {
      "label": "See our link building service",
      "href": "/link-building"
    }
  },
  {
    "slug": "what-are-editorial-links",
    "image": "/blog/editorial-link-publication.webp",
    "imageAlt": "An online article page with one highlighted green hyperlink in the body text and an editorial checkmark badge",
    "title": "What Are Editorial Links? Why They Are the Links Worth Having",
    "seoTitle": "What Are Editorial Links? A Plain Guide",
    "metaDescription": "Editorial links are links a publisher chooses to add because your content helps their readers. Here is why they matter and how to earn more of them honestly.",
    "excerpt": "Editorial links are the links every SEO strategy claims to want. Here is what makes a link editorial, why it carries weight, and how to earn them.",
    "category": "Guest Posting",
    "keyword": "what are editorial links",
    "publishDate": "2027-01-07",
    "readingMinutes": 6,
    "intro": [
      "An editorial link is a link a publisher adds to their content because it genuinely helps their readers, chosen by an editor or writer rather than placed by the site being linked to. A journalist citing your research, a blogger recommending your guide, or a trade publication referencing your service are all editorial links. Nobody bought the placement and nobody inserted it themselves.",
      "They are the links search engines value most, because they represent an independent vote of confidence. They are also the hardest to get at scale, which is why so much of the link building industry imitates them. This guide explains what makes a link editorial, how it differs from other link types, and how to earn more of them."
    ],
    "keyTakeaways": [
      "Editorial links are chosen by the publisher because the destination helps readers.",
      "They carry weight because they are independent, relevant and hard to fake at scale.",
      "Guest posts can be editorial when the content is genuinely useful and properly reviewed.",
      "Paid placements should be labelled; unlabelled paid links are not editorial.",
      "Earning editorial links means publishing things worth citing and telling the right people."
    ],
    "sections": [
      {
        "heading": "What makes a link editorial",
        "paragraphs": [
          "Three things: choice, context and independence. The publisher chose to add the link. It sits inside relevant content where a reader would naturally click it. And the decision was theirs, made for their audience rather than because you paid for that specific placement. A link meeting those tests is editorial whether it points to a homepage, a guide or a product page.",
          "Anchor text usually reflects this. Editorial anchors read like part of a sentence, use a brand name, or describe the destination plainly. Repeated exact match commercial anchors across many sites are a sign of placement, not editorial choice, which is why our [anchor text guide](/blog/what-is-anchor-text) treats natural wording as the standard."
        ]
      },
      {
        "heading": "Editorial links versus other link types",
        "paragraphs": [
          "A directory listing you submitted yourself is not editorial, even on a good directory. A forum signature is not editorial. A paid placement is not editorial, and Google asks for paid links to be qualified with the appropriate attribute, as its guidance on [qualifying outbound links](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links) sets out. None of these links are automatically worthless, but they do not carry the same independent endorsement.",
          "Guest posts sit in the middle. A [guest post](/guest-posts) written to a publication's standards, reviewed by an editor and published because it serves their readers has an editorial character, even though you pitched it. A thin article placed on a site that publishes anything for a fee does not. The difference is visible the moment you read the site, which is why judging the publication matters more than the label."
        ],
        "bullets": [
          "Editorial: a trade magazine cites your guide in its own article.",
          "Editorial in spirit: a guest article an editor reviewed and chose to publish.",
          "Not editorial: a paid placement, however well written the surrounding copy.",
          "Not editorial: links you placed yourself in comments, profiles or directories."
        ]
      },
      {
        "heading": "Why search engines value them",
        "paragraphs": [
          "Links work as signals because they are hard to earn honestly. An editorial link from a relevant, trusted publication tells a search engine that an independent party found your content worth sending readers to. That is a stronger signal than a link you arranged, and it is why a handful of editorial links often outperforms a large pile of placed ones.",
          "This is also why schemes that imitate editorial links attract penalties. Google's [spam policies](https://developers.google.com/search/docs/essentials/spam-policies) target link schemes precisely because they fake this endorsement. The closer a tactic gets to manufacturing editorial looking links at scale, the more risk it carries for the site receiving them."
        ]
      },
      {
        "heading": "How to earn editorial links",
        "paragraphs": [
          "Start by publishing things worth citing: original data, clear guides, tools, or a genuinely expert view on a question your industry argues about. Then tell the people who write about your topic. Journalists, bloggers and editors cannot cite what they have never seen, so outreach is part of earning links, not a separate trick. Our guide to [finding guest post opportunities](/blog/how-to-find-guest-post-opportunities) covers how to identify the right publications.",
          "Relationships compound. A publication that has cited you once and found the experience easy will consider you again. Respond quickly to requests for comment, provide usable quotes and facts, and never make an editor regret linking to you by changing the destination page into a sales pitch afterwards."
        ]
      },
      {
        "heading": "A realistic place in your strategy",
        "paragraphs": [
          "Pure editorial link earning is slow, so most businesses combine it with legitimate outreach based placements: guest articles on real publications, digital PR, and partnerships. The goal is a profile that looks like what it is, a business being talked about by relevant sites. If every link you have was bought last month with identical anchors, no label will save the pattern.",
          "Judge opportunities by the publication first. Read recent articles, check whether real readers would visit, and ask whether you would be proud to show the link to a customer. If the answer is yes, it is the right kind of link, whether it arrived through a pitch, a [guest post](/blog/what-is-a-guest-post) or a journalist finding you on their own."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Are guest post links editorial links?",
        "a": "They can be close, when the article is written for the publication's readers, reviewed by an editor and published on merit. They are not editorial when the site publishes anything for a fee with no review. Judge the publication and the process, not the label in the sales pitch."
      },
      {
        "q": "Do editorial links have to be dofollow?",
        "a": "No. Editorial describes how the link was chosen, not its attribute. Some publications qualify outbound links as a matter of policy, and those links can still send readers and support your reputation. An unqualified link from a relevant publication is generally the strongest form, but attribute alone does not define quality."
      },
      {
        "q": "How many editorial links do I need?",
        "a": "There is no target number. A few relevant editorial links from trusted sites in your niche usually matter more than a large volume of placed links. Focus on earning links from publications your customers actually read, and let the count follow from that."
      },
      {
        "q": "Can I buy editorial links?",
        "a": "If you pay for a specific placement, it is a paid link rather than an editorial one, and it should be labelled accordingly. You can pay for the work of outreach, content and digital PR that earns editorial coverage, which is a different thing from buying the link itself."
      }
    ],
    "sources": [
      {
        "label": "Google Search Central: Qualify outbound links",
        "url": "https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links"
      },
      {
        "label": "Google Search Central: Spam policies for Google web search",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies"
      },
      {
        "label": "Google Search Central: Creating helpful, reliable, people-first content",
        "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
      }
    ],
    "relatedService": {
      "label": "See our guest posting service",
      "href": "/guest-posts"
    }
  }
];

export function publishedPosts(): BlogPost[] {
  const today = todayLondon();
  return blogPosts
    .filter((p) => p.publishDate <= today)
    .sort((a, b) => (a.publishDate < b.publishDate ? 1 : -1));
}

export function getPublishedPost(slug: string): BlogPost | undefined {
  const today = todayLondon();
  return blogPosts.find((p) => p.slug === slug && p.publishDate <= today);
}

export function formatBlogDate(iso: string): string {
  // Parse at midday UTC so the London date never shifts a day either way.
  const d = new Date(`${iso}T12:00:00Z`);
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}
