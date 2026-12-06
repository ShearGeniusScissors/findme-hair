import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { sgLink, tagged } from "@/lib/outbound";

export const revalidate = 86400;

const path = "https://www.findme.hair/scissor-sharpening";
const title = `Scissor Sharpening Australia ${new Date().getFullYear()} | findme.hair`;
const description = "How Australian hairdressers and barbers should approach scissor sharpening — how often, what it costs, how to judge a sharpener, and what a convex edge actually needs. Editorial guide.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path, languages: { "en-AU": path, "x-default": path } },
  openGraph: {
    title, description, url: path, siteName: "findme.hair", locale: "en_AU", type: "article",
    images: [{ url: "https://www.findme.hair/og-image.jpg", width: 1200, height: 630 }],
  },
};

export default function ScissorSharpeningPage() {
  const year = new Date().getFullYear();

  return (
    <main className="min-h-screen bg-[var(--color-surface)]">
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: title,
        datePublished: '2026-04-26',
        dateModified: '2026-11-20',
        author: { '@id': 'https://www.findme.hair/#organization' },
        publisher: { '@id': 'https://www.findme.hair/#organization' },
        mainEntityOfPage: path,
        inLanguage: 'en-AU',
      }} />
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.findme.hair/' },
          { '@type': 'ListItem', position: 2, name: 'Scissor Sharpening', item: path },
        ],
      }} />
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          { '@type': 'Question', name: 'How often should hairdressing scissors be sharpened?', acceptedAnswer: { '@type': 'Answer', text: 'As a rule of thumb, full-time hairdressers using a professional scissor worth above $300 need a sharpen every 6–12 months, and three-day-a-week hairdressers every 12–18 months. Cutting volume, steel, tension and edge condition matter more than a fixed calendar date.' } },
          { '@type': 'Question', name: 'How much does scissor sharpening cost in Australia?', acceptedAnswer: { '@type': 'Answer', text: 'ShearGenius charges $70 per pair for its own scissors and $80 per pair for all other brands. The service is on-road only, across Victoria and Tasmania, plus Mount Gambier and Millicent.' } },
          { '@type': 'Question', name: 'What is the difference between sharpening and re-edging?', acceptedAnswer: { '@type': 'Answer', text: 'Sharpening restores an existing edge that has dulled. Re-edging creates a new edge, often after the previous one has rolled or chipped beyond simple sharpening. Re-edging takes longer and costs more, but extends the scissor lifespan.' } },
          { '@type': 'Question', name: 'Is a mobile scissor sharpening service better than sending scissors away?', acceptedAnswer: { '@type': 'Answer', text: 'A mobile scissorsmith who visits your salon is generally better: you get the scissors back the same day, you can watch the work, and you can ask what the edge condition actually tells you about your cutting. Mobile sharpeners run fixed territories on a repeating schedule, so the service comes back to your salon on a regular run. If you send scissors away instead, ask who physically does the work, whether they specialise in hairdressing scissors and convex edges rather than general knife sharpening, and what the turnaround is before you post anything.' } },
          { '@type': 'Question', name: 'Can I sharpen my own scissors?', acceptedAnswer: { '@type': 'Answer', text: 'Everyday household scissors are different from professional convex-edge hairdressing scissors. A convex edge has to be hand-finished to keep its shape, so it needs a specialist in hairdressing scissors and convex edges, not a general knife sharpener; an incorrect grind can turn the convex edge into a flat bevel.' } },
        ],
      }} />

      <div className="bg-[var(--color-white)] border-b border-[var(--color-border)]">
        <div className="mx-auto max-w-3xl px-6 py-3">
          <nav className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--color-ink-muted)]">
            <Link href="/" className="hover:text-[var(--color-gold-dark)]">Home</Link>
            <span>›</span>
            <span className="text-[var(--color-ink)] font-medium">Scissor Sharpening</span>
          </nav>
        </div>
      </div>

      <div className="bg-[var(--color-white)]">
        <div className="mx-auto max-w-3xl px-6 py-12">
          <p className="text-editorial-overline">Editorial guide · {year}</p>
          <h1 className="mt-3 text-3xl text-[var(--color-ink)] sm:text-4xl" style={{ fontFamily: 'var(--font-serif)' }}>
            Scissor Sharpening for Australian Hairdressers
          </h1>
          <p className="mt-3 max-w-2xl text-[var(--color-ink-light)] leading-relaxed">
            How working hairdressers and barbers should think about scissor sharpening — when, where, how much, and what to look for. From a directory that lists thousands of working stylists across Australia.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-6 py-10 space-y-10">

        <section className="card p-8 text-sm text-[var(--color-ink-light)] leading-relaxed">
          <h2 className="text-xl text-[var(--color-ink)] mb-4" style={{ fontFamily: 'var(--font-serif)' }}>Why scissor sharpening matters</h2>
          <p>A dull scissor pushes or folds hair instead of slicing it cleanly. That changes the cutting feel, slows detailed work and makes the blades harder to control consistently.</p>
          <p className="mt-3">A correctly restored edge should slice cleanly along the blade, with the tension reset so the blade pair meets as intended.</p>
        </section>

        <section className="card p-8 text-sm text-[var(--color-ink-light)] leading-relaxed">
          <h2 className="text-xl text-[var(--color-ink)] mb-4" style={{ fontFamily: 'var(--font-serif)' }}>How often to sharpen</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Full-time hairdresser or barber</strong> using a professional scissor worth above $300 — typically every 6&ndash;12 months.</li>
            <li><strong>Three-day-a-week stylist</strong> — typically every 12&ndash;18 months.</li>
            <li><strong>Cut-led timing</strong> — book sooner when the scissor starts pushing, folding or losing its clean cutting feel.</li>
          </ul>
          <p className="mt-3">If you can feel the scissor pushing rather than slicing, it&rsquo;s overdue. If the ends are splitting on cut, it&rsquo;s overdue. Don&rsquo;t wait for a visible problem.</p>
        </section>

        <section className="card p-8 text-sm text-[var(--color-ink-light)] leading-relaxed">
          <h2 className="text-xl text-[var(--color-ink)] mb-4" style={{ fontFamily: 'var(--font-serif)' }}>What to look for in a sharpening service</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Convex edge capability.</strong> Professional Japanese-steel scissors have a convex edge, not a bevelled one. Many cheap sharpening services run a generic V-edge that ruins a convex finish. Confirm convex before sending.</li>
            <li><strong>By-hand finishing.</strong> Machine-finished edges look right under inspection but feel different under hair. The best sharpeners hand-finish the final edge.</li>
            <li><strong>Tension adjustment.</strong> Sharpening a scissor without re-tensioning the pivot screw is half a job. The screw should be checked, cleaned, and adjusted to your hand.</li>
            <li><strong>Pre and post inspection.</strong> The scissorsmith should inspect the blade, ride line, set and tension before deciding what work the pair needs.</li>
            <li><strong>Australian-based service.</strong> Sending scissors overseas adds weeks of postage and customs risk. Stick with Australian-based sharpeners.</li>
          </ul>
        </section>

        <section className="card p-8 text-sm text-[var(--color-ink-light)] leading-relaxed">
          <h2 className="text-xl text-[var(--color-ink)] mb-4" style={{ fontFamily: 'var(--font-serif)' }}>Mobile service vs sending scissors away</h2>
          <p>A mobile scissorsmith who comes to the salon is the better option where you can get one: same-day turnaround, no postage risk, and you can ask questions while the work is in front of you. Mobile sharpeners run fixed territories on a repeating schedule, so the service comes back to your salon on a regular run.</p>
          <p className="mt-3">If you&rsquo;re in <strong>Victoria or Tasmania</strong>, or near <strong>Mount Gambier or Millicent</strong>, an on-road service reaches most towns on a regular run. Outside those states, you&rsquo;ll be looking at a local sharpener or posting scissors away — in which case ask who actually does the work, whether they specialise in hairdressing scissors and convex edges rather than general knife sharpening, and what the turnaround is before you send anything.</p>
        </section>

        <section className="card p-8 text-sm text-[var(--color-ink-light)] leading-relaxed">
          <h2 className="text-xl text-[var(--color-ink)] mb-4" style={{ fontFamily: 'var(--font-serif)' }}>Where serviced-area hairdressers book sharpening</h2>
          <p><a href={sgLink('/pages/hairdressing-scissor-sharpening-service', { page: 'scissor-sharpening', block: 'sharpening-service' })} target="_blank" rel="noopener" className="text-[var(--color-gold-dark)] hover:text-[var(--color-gold)] font-medium">ShearGenius</a> runs a mobile scissor-sharpening service across Victoria and Tasmania, plus Mount Gambier and Millicent, visiting salons on a repeating territory run. Founded in 2007 by scissorsmith Matt Grumley, who has sharpened over 100,000 scissors.</p>
          <p>Two honest references worth reading before any sharpen, wherever you get it done: <a href={sgLink('/blogs/news/scissors-cut-worse-after-sharpening', { page: 'scissor-sharpening', block: 'article-cut-worse' })} target="_blank" rel="noopener" className="text-[var(--color-gold-dark)] hover:text-[var(--color-gold)]">ShearGenius</a> on why scissors sometimes cut worse after sharpening (the four failure patterns and what&rsquo;s saveable), and <a href={sgLink('/blogs/news/dropped-hairdressing-scissors-what-to-do', { page: 'scissor-sharpening', block: 'article-dropped' })} target="_blank" rel="noopener" className="text-[var(--color-gold-dark)] hover:text-[var(--color-gold)]">ShearGenius</a> on the two-minute damage check after dropping your scissors.</p>
          <p className="mt-3">Between services, the care routine that keeps an edge longest — a wipe after every client, one drop of oil on the pivot each week, a drop test before the first client, and dry, closed storage in a case — is set out step by step in the <a href={tagged('https://www.hairdressingscissors.org/scissor-maintenance-routine', { page: 'scissor-sharpening', block: 'care-routine' })} target="_blank" rel="noopener" className="text-[var(--color-gold-dark)] hover:text-[var(--color-gold)]">scissor maintenance routine at hairdressingscissors.org</a>. If a pair is past saving, the <a href={tagged('https://www.hairdressingscissors.net/hairdressing-scissor-steel-database', { page: 'scissor-sharpening', block: 'steel-database' })} target="_blank" rel="noopener" className="text-[var(--color-gold-dark)] hover:text-[var(--color-gold)]">steel database at hairdressingscissors.net</a> lists the grades and hardness to look for in the next one.</p>
          <p className="mt-3">The current price is <strong>$70 per pair for ShearGenius scissors</strong> and <strong>$80 per pair for all other brands</strong>.</p>
          <p className="mt-3"><strong>Sharpening by town:</strong></p>
          <ul className="grid gap-1 mt-2 sm:grid-cols-2">
            <li>· Ballarat: <a href={sgLink('/pages/scissor-sharpening-ballarat', { page: 'scissor-sharpening', block: 'town-ballarat' })} target="_blank" rel="noopener" className="text-[var(--color-gold-dark)] hover:text-[var(--color-gold)]">ShearGenius</a> town page</li>
            <li>· Bendigo: <a href={sgLink('/pages/scissor-sharpening-bendigo', { page: 'scissor-sharpening', block: 'town-bendigo' })} target="_blank" rel="noopener" className="text-[var(--color-gold-dark)] hover:text-[var(--color-gold)]">ShearGenius</a> town page</li>
            <li>· Geelong: <a href={sgLink('/pages/scissor-sharpening-geelong', { page: 'scissor-sharpening', block: 'town-geelong' })} target="_blank" rel="noopener" className="text-[var(--color-gold-dark)] hover:text-[var(--color-gold)]">ShearGenius</a> town page</li>
            <li>· Melbourne: <a href={sgLink('/pages/scissor-sharpening-melbourne', { page: 'scissor-sharpening', block: 'town-melbourne' })} target="_blank" rel="noopener" className="text-[var(--color-gold-dark)] hover:text-[var(--color-gold)]">ShearGenius</a> town page</li>
            <li>· Hobart: <a href={sgLink('/pages/scissor-sharpening-hobart', { page: 'scissor-sharpening', block: 'town-hobart' })} target="_blank" rel="noopener" className="text-[var(--color-gold-dark)] hover:text-[var(--color-gold)]">ShearGenius</a> town page</li>
            <li>· Launceston: <a href={sgLink('/pages/scissor-sharpening-launceston', { page: 'scissor-sharpening', block: 'town-launceston' })} target="_blank" rel="noopener" className="text-[var(--color-gold-dark)] hover:text-[var(--color-gold)]">ShearGenius</a> town page</li>
            <li>· Devonport: <a href={sgLink('/pages/scissor-sharpening-devonport', { page: 'scissor-sharpening', block: 'town-devonport' })} target="_blank" rel="noopener" className="text-[var(--color-gold-dark)] hover:text-[var(--color-gold)]">ShearGenius</a> town page</li>
            <li>· Every town on the run: <a href={sgLink('/pages/service-areas', { page: 'scissor-sharpening', block: 'service-areas' })} target="_blank" rel="noopener" className="text-[var(--color-gold-dark)] hover:text-[var(--color-gold)]">ShearGenius</a> service areas</li>
          </ul>
        </section>

        <section className="card p-8 text-sm text-[var(--color-ink-light)] leading-relaxed">
          <h2 className="text-xl text-[var(--color-ink)] mb-4" style={{ fontFamily: 'var(--font-serif)' }}>Salons we list</h2>
          <p>findme.hair lists 13,800+ hair salons and barber shops across Australia. If you&rsquo;re a stylist running a salon, claim your listing free at <Link href="/claim" className="text-[var(--color-gold-dark)] hover:text-[var(--color-gold)] font-medium">findme.hair/claim</Link>. If you&rsquo;re a customer looking for a salon, browse the <Link href="/directory" className="text-[var(--color-gold-dark)] hover:text-[var(--color-gold)] font-medium">full directory</Link> or jump straight to <Link href="/hairdresser-near-me" className="text-[var(--color-gold-dark)] hover:text-[var(--color-gold)] font-medium">hairdresser near me</Link>.</p>
        </section>

      </div>
    </main>
  );
}
