import { useParams } from 'react-router-dom';
import { Reveal, Title, Badge, Button, Compare, img } from '../components/ui.jsx';
import { PageHero, CaseCard, Booking, Visit, Journal } from '../components/sections.jsx';
import { cases, articles } from '../data/site.js';
import text from '../data/text.json';

const rich = (s) => s.split(/\*\*(.+?)\*\*/).map((t, i) => (i % 2 ? <b key={i}>{t}</b> : t));

/** Renders [tag, text] rows, gathering neighbouring list items into one list. */
function RichText({ rows, className }) {
  const out = [];
  rows.forEach(([tag, t], i) => {
    if (tag === 'li') {
      const last = out.at(-1);
      const item = <li key={i}>{rich(t)}</li>;
      if (last?.list) last.list.push(item);
      else out.push({ key: i, list: [item] });
      return;
    }
    const el = {
      h4: <h2 key={i} className="h4">{t}</h2>,
      h5: <h3 key={i} className="h5">{t}</h3>,
      strong: <h3 key={i} className="label">{t}</h3>,
      lead: <p key={i} className="h4 it opening">{t}</p>,
      quote: <blockquote key={i}>{t}</blockquote>,
    }[tag] ?? <p key={i}>{rich(t)}</p>;
    out.push(el);
  });
  return <div className={`rich ${className}`}>{out.map((o) => (o.list ? <ul key={o.key}>{o.list}</ul> : o))}</div>;
}

export function CasePage() {
  const c = cases.find((x) => x.slug === useParams().slug);
  if (!c) return <NotFound />;
  const cut = text.case.findIndex(([, t]) => t === 'Results');
  return (
    <>
      <section className="case-hero wrap">
        <div>
          <p>{c.tag}</p>
          <h1 className="h3">{c.title}</h1>
          <p className="lead med">{c.text}</p>
          <dl><div><dt>Result</dt><dd className="h5">{c.result}</dd></div><div><dt>Duration</dt><dd className="h5">{c.duration}</dd></div></dl>
          <Reveal as="figure" y={30}>
            <blockquote className="h5">&ldquo;I can eat whatever I want again. The whole experience was easier than I expected.&rdquo;</blockquote>
            <figcaption><img src={img('patient')} alt="" /><span>— Daniel K.<small>Treatment: {c.title}</small></span></figcaption>
          </Reveal>
        </div>
        <Compare before={c.before} after={c.after} alt={c.title} />
      </section>
      <section className="case-body">
        <RichText rows={text.case.slice(0, cut)} className="grey spaced" />
        <div className="treatment">{['Micro-surgical root canal', 'Custom post placement', 'Porcelain crown'].map((t, i) => <div key={t}><p aria-hidden="true">{Array.from({ length: i + 1 }, (_, k) => <i key={k} />)}</p><h3 className="h5">{t}</h3></div>)}</div>
        <RichText rows={text.case.slice(cut)} className="grey spaced" />
      </section>
      <section className="wrap pad">
        <div className="head-row"><div><Badge>More Transformation</Badge><Title a="Similar" b="Transformation" /></div><Button to="/transformation">View All Cases</Button></div>
        <div className="cases">{cases.filter((x) => x !== c).slice(0, 2).map((x) => <CaseCard key={x.slug} c={x} />)}</div>
      </section>
      <Booking />
      <Visit />
    </>
  );
}

export function ArticlePage() {
  const a = articles.find((x) => x.slug === useParams().slug);
  if (!a) return <NotFound />;
  return (
    <article>
      <header className="article-hero wrap">
        <h1 className="h3">{a.title}</h1>
        <p><span>{a.date}</span><span>{a.read}</span></p>
        <img src={img(a.wide)} alt="" />
      </header>
      <aside className="pull">
        <p className="h5">Rediscover what your smile has been trying to tell you — before it&apos;s too late to hear it.</p>
        <p className="person"><img src={img('doctor')} alt="Dr. Shriya Saxena" /><span><b>Dr. Shriya Saxena</b><small>Lead Dentist · BDS</small></span></p>
      </aside>
      <RichText rows={text.article} className="small" />
      <Journal similar={a.slug} />
      <Visit />
    </article>
  );
}

export function LegalPage({ kind }) {
  const privacy = kind === 'privacy';
  return (
    <>
      <PageHero badge="Legal" a={privacy ? 'Privacy' : 'Terms'} b={privacy ? '& Policy' : '& Conditions'} text={privacy ? "Your trust matters as much as your smile. Here's how we protect both." : "The fine print, made readable. Here's everything you need to know about using our site and services."} />
      <RichText rows={text[kind]} className="grey legal" />
    </>
  );
}

export function NotFound() {
  return (
    <section className="hero lost">
      <div className="wrap hero-copy">
        <Badge>Error</Badge>
        <Title as="h1" size="h1" a="Page Not" b="Found" />
        <p className="lead">The page you&apos;re looking for doesn&apos;t exist anymore — or maybe it never did. Either way, your smile is still waiting.</p>
        <Button to="/" light>Back To Home</Button>
        <Reveal as="img" src={img('not-found')} alt="404, with a cracked tooth as the zero" />
      </div>
    </section>
  );
}
