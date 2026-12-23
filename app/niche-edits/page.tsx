import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import {
  pageMetadata,
  serviceJsonLd,
  faqJsonLd,
  breadcrumbJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Niche Edits Service: Link Insertions on Real Sites",
  description:
    "Buy niche edits placed inside existing, indexed articles on real websites with genuine traffic. Manual outreach, relevant anchors, permanent placements, live URL report.",
  path: "/niche-edits",
  image: "/blog/niche-edit-before-after-insertion.webp",
  imageWidth: 1200,
  imageHeight: 675,
});

const stats = [
  { num: "7+", lbl: "Years Experience" },
  { num: "15+", lbl: "Niches Covered" },
  { num: "100%", lbl: "Manual Outreach" },
  { num: "60-Day", lbl: "Link Replacement" },
];

const benefits = [
  {
    title: "The page already has authority",
    text: "Your link joins an article that is already published, indexed and assessed by search engines. It does not start from zero the way a brand new post does.",
  },
  {
    title: "Faster than a new article",
    text: "There is no article to write, review and wait on. Once the editor agrees, the insertion goes into live content, so placements usually land sooner.",
  },
  {
    title: "Context that already fits",
    text: "We target articles where your page genuinely belongs: guides, roundups and resource pages in your niche. The link reads as part of the content because it is.",
  },
  {
    title: "Anchors that read naturally",
    text: "A short, relevant sentence is written or adjusted around your link, with anchor text agreed with you first and kept natural rather than forced.",
  },
];

const included = [
  { title: "Site vetted before outreach", text: "Every target is checked for real organic traffic, topical relevance and editorial standards. Link farms and private blog networks are rejected, not sold." },
  { title: "You approve the sites first", text: "Matched sites are sent to you with their authority and traffic picture and a per-placement price before any outreach starts. You only pay for placements you approved." },
  { title: "Contextual sentence written for you", text: "The insertion is not dropped into a footer or a link list. A relevant sentence is added or adjusted so your link sits inside the article body." },
  { title: "Anchor and target agreed first", text: "Target page and anchor text are agreed before placement, so the link supports the page you actually want to strengthen." },
  { title: "Live link, verified by us", text: "Every placement is opened and checked after go-live: link present, anchor correct, article live and indexable on the right page." },
  { title: "Full report and 60-day cover", text: "You receive the exact live URL of every placement in your report, and each one is covered by our free 60-day replacement if it drops." },
];

const steps = [
  { num: "1", title: "Tell us your niche and targets", text: "Share your site, the pages you want to support and the kind of articles you want to appear in. We review your site free before matching." },
  { num: "2", title: "Approve your sites", text: "We send matched sites with their authority and traffic picture and a per-placement price. You approve only the sites you want." },
  { num: "3", title: "We outreach and place", text: "Our team contacts the editor, agrees the insertion and the contextual sentence, and follows through until your link is live in the article." },
  { num: "4", title: "Verify your live links", text: "You receive the full live-link report with the exact URL of every niche edit, ready for you to open and verify yourself." },
];

const comparison = [
  { point: "Where the link sits", niche: "Inside an existing, indexed article", guest: "Inside a brand new article written for the site" },
  { point: "Speed to live", niche: "Faster, no article to produce", guest: "Slower, writing and editorial review first" },
  { point: "Page authority at placement", niche: "The page already has age and indexation", guest: "The page starts from zero and builds over time" },
  { point: "Content control", niche: "The surrounding sentence only", guest: "The whole article, written around your topic" },
  { point: "Best for", niche: "Strengthening pages with proven, relevant placements", guest: "Brand presence, audience and topical depth" },
];

const faqs = [
  {
    q: "What are niche edits?",
    a: "A niche edit, also called a link insertion, is a link placed inside an article that is already published on a relevant website. Instead of creating new content, the editor adds or adjusts a sentence in existing content so your link sits in context, on a page search engines have already crawled and indexed.",
  },
  {
    q: "How much do niche edits cost?",
    a: "It depends on the site: authority, real traffic and niche all change the price, so a single flat rate would be misleading. Every site is quoted individually before you pay, there is no minimum order, and you only pay for placements you approved. Contact us for pricing on your niche.",
  },
  {
    q: "Are niche edits safe?",
    a: "They carry the same considerations as any paid placement, which is why how they are done matters. We place on real sites with genuine traffic and editorial standards, keep anchors natural and varied, and pace placements sensibly. We never promise rankings, and where a publisher only allows a nofollow or sponsored attribute, we tell you before the link goes live.",
  },
  {
    q: "How long do niche edit placements last?",
    a: "Placements are intended to be permanent. If a link is removed within 60 days of delivery and cannot be restored, we replace it free. After that window, if a site ever changes, tell us and we will look at what can be done.",
  },
  {
    q: "What anchor text do you use?",
    a: "Anchor text is agreed with you before placement. In practice we favour branded and natural, descriptive anchors that fit the sentence, rather than repeated exact-match keywords, because natural anchors age better and read as editorial choices.",
  },
  {
    q: "Niche edits or guest posts: which should I buy?",
    a: "They do different jobs. Niche edits put your link into proven, indexed content quickly. Guest posts build brand presence and topical depth with a full article. Most link profiles benefit from a mix, and we will tell you honestly which fits your site and budget first.",
  },
];

export default function NicheEditsPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({
            name: "Niche Edits Service",
            description:
              "Buy niche edits placed inside existing, indexed articles on real websites with genuine traffic. Manual outreach, relevant anchors, permanent placements, live URL report.",
            path: "/niche-edits",
            serviceType: "Niche Edits (Link Insertions)",
          }),
          faqJsonLd(faqs),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Niche Edits", path: "/niche-edits" },
          ]),
        ]}
      />
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Link Insertion Service</span>
          <h1>Niche edits service: your link inside articles that already rank.</h1>
          <p>
            A niche edit places your link inside an article that is already
            published, indexed and earning traffic, instead of waiting for a
            new post to gain authority from zero. We secure placements on
            real websites in your niche through manual outreach, with anchors
            that read naturally in context.
          </p>
          <div className="chips">
            {["Sites approved by you", "Existing indexed articles", "Natural anchors", "Live-link report"].map((c) => (
              <span className="chip" key={c}>{c}</span>
            ))}
          </div>
          <div style={{ marginTop: 30, display: "flex", gap: 14, flexWrap: "wrap" }}>
            <Link href="/contact?service=Niche%20Edits" className="btn btn-primary">Contact for price</Link>
            <Link href="/websites" className="btn btn-outline">Browse Websites</Link>
          </div>
        </div>
      </section>

      <section className="section slim">
        <div className="container">
          <div className="stat-grid">
            {stats.map((s) => (
              <div className="stat-card" key={s.lbl}>
                <div className="num">{s.num}</div>
                <div className="lbl">{s.lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">What a Niche Edit Is</span>
            <h2>Link insertions into content that already works.</h2>
            <p>
              Our guide to <Link href="/blog/what-are-niche-edits">what niche edits are</Link> explains
              the format in full. In short: the page already has age,
              indexation and topical relevance, and your link joins it in a
              sentence written to fit. That is the whole appeal, and also why
              site quality matters more than volume.
            </p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/blog/niche-edit-before-after-insertion.webp"
            alt="Illustration of a niche edit: a relevant sentence with a contextual link inserted into an existing published article"
            width={1200}
            height={675}
            loading="lazy"
            style={{ width: "100%", height: "auto", borderRadius: 16, marginBottom: 28 }}
          />
          <div className="grid grid-2">
            {benefits.map((b) => (
              <div className="card" key={b.title}>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Niche Edits vs Guest Posts</span>
            <h2>Which one does your site need?</h2>
            <p>
              Both earn links on real sites, but they work differently. Our
              comparison of <Link href="/blog/guest-posts-vs-niche-edits">guest posts vs niche edits</Link> goes
              deeper; the short version is below. Many clients run niche edits
              alongside <Link href="/guest-posts">guest posts</Link> as part of one{" "}
              <Link href="/link-building">link building</Link> program.
            </p>
          </div>
          <div className="table-scroll">
            <table className="data">
              <thead>
                <tr>
                  <th scope="col"> </th>
                  <th scope="col">Niche edits</th>
                  <th scope="col">Guest posts</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.point}>
                    <th scope="row">{row.point}</th>
                    <td>{row.niche}</td>
                    <td>{row.guest}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">What Is Included</span>
            <h2>Every niche edit order includes all of this.</h2>
            <p>
              Site vetting, editor outreach, the contextual sentence,
              verification and reporting sit in one price per placement, quoted
              before you pay. You can browse the kind of inventory we place on
              in our <Link href="/websites">websites marketplace</Link>.
            </p>
          </div>
          <ul className="check-list">
            {included.map((item) => (
              <li className="check-item" key={item.title}>
                <span className="check-icon">✓</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How It Works</span>
            <h2>From brief to live insertion in four steps.</h2>
            <p>
              Prefer the whole program run for you month to month? Our{" "}
              <Link href="/managed-link-building">managed link building</Link> service
              combines niche edits, guest posts and strategy end to end.
            </p>
          </div>
          <div className="grid grid-4">
            {steps.map((s) => (
              <div className="card" key={s.num}>
                <div className="step-circle">{s.num}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Straight Answers</span>
            <h2>Honest about how this works.</h2>
            <p>
              Niche edits are paid placements, and we treat them that way:
              real sites only, no link farms, no private blog networks, no
              guaranteed rankings and no invented metrics. If a publisher
              requires a sponsored or nofollow attribute, you hear it from us
              before the link goes live, not after. On cost, our guide to{" "}
              <Link href="/blog/how-much-do-niche-edits-cost">how much niche edits cost</Link> explains
              what drives the price, and every quote is per placement before
              you commit.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Keep Exploring</span>
            <h2>Related services.</h2>
          </div>
          <div className="grid grid-3">
            <div className="card">
              <h3><Link href="/guest-posts">Guest Posts</Link></h3>
              <p>Full human-written articles on real sites in your niche, placed through manual outreach with a live-link report.</p>
            </div>
            <div className="card">
              <h3><Link href="/link-building">Link Building</Link></h3>
              <p>Guest posts, niche edits and a full quality-checked link program for your site, with per-placement pricing.</p>
            </div>
            <div className="card">
              <h3><Link href="/managed-link-building">Managed Link Building</Link></h3>
              <p>Prefer a monthly program run for you? Strategy, content and placements handled end to end by our team.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Common Questions</span>
            <h2>Asked about niche edits.</h2>
          </div>
          <div className="faq-list">
            {faqs.map((f) => (
              <details className="faq-item" key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section slim">
        <div className="container">
          <div className="cta-band">
            <h2>Tell us your niche. We will match the articles.</h2>
            <p>Send your site and the pages you want to support. We will come back with matched sites and an honest per-placement quote, with no minimum order.</p>
            <Link href="/contact?service=Niche%20Edits" className="btn btn-primary">Contact for price</Link>
          </div>
        </div>
      </section>
    </>
  );
}
