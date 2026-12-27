import { Reveal, Title, Badge, Compare } from '../components/ui.jsx';
import { PageHero, Services, Booking, Visit, Counters, CaseCard, Process, Plans, Differences, ArticleCard } from '../components/sections.jsx';
import { cases, articles } from '../data/site.js';

export const ServicePage = () => (
  <>
    <PageHero badge="Service" a="Core" b="Service" text="From prevention to transformation — every treatment designed around your comfort, your goals, and your long-term health." />
    <Services />
    <Booking />
    <Visit />
  </>
);

export const TransformationPage = () => (
  <>
    <PageHero badge="Transformation" a="Real" b="Smiles" text="No filters. No retouching. Just honest results from real patients who trusted us with their smile." />
    <Compare before="hero-before" after="hero-after" alt="Teeth whitening" large className="full" />
    <section className="wrap pad center team-words">
      <Badge>About Us</Badge>
      <Reveal as="h2" className="h3 big-text">At Dentally Yours In Whitefield, We Believe One Thing: You Deserve To Feel Safe And Heard In The Chair.</Reveal>
      <Counters extra />
    </section>
    <section className="wrap case-section">
      <div className="center"><Badge>Before &amp; After</Badge><Title size="h2" a="Real" b="Smiles" /><p className="lead">Drag the slider to see what&apos;s possible</p></div>
      <div className="cases">{cases.map((c) => <CaseCard key={c.slug} c={c} />)}</div>
    </section>
    <Process />
    <Visit />
  </>
);

export const PricingPage = () => (
  <>
    <PageHero badge="Pricing" a="Transparent" b="Pricing" text="Every Treatment Plan Comes With Clear Costs Upfront. Here's What You Can Expect." className="wide-text" />
    <div className="wrap"><Plans /></div>
    <Differences />
    <Visit />
  </>
);

export const JournalPage = () => (
  <>
    <PageHero badge="Blog" a="Insights &" b="Updates" text="We care about your smile. Expert advice, practical tips, and the science behind your smile." />
    <section className="wrap"><div className="cards rows">{articles.map((a) => <ArticleCard key={a.slug} a={a} />)}</div></section>
    <Visit />
  </>
);

export const ContactPage = () => (
  <>
    <PageHero badge="Reach Us" a="One Step" b="Away" text="Reserve your appointment online, call +91 96118 54058, or visit our Immadihalli, Whitefield clinic." />
    <Booking bare />
    <Visit />
  </>
);
