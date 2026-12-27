import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { Reveal, Title, Badge, Button, Arrows, Arrow, Check, Compare, Counter, img, at, useActiveStep, useMobile } from './ui.jsx';
import { site, solutions, services, cases, steps, team, plans, stories, faqs, articles, comparison } from '../data/site.js';

const ease = [0.65, 0, 0.35, 1];
const cycle = (i, n) => (i + n) % n;

export function PageHero({ badge, a, b, text, className = '', children }) {
  return (
    <section className={`page-hero wrap ${className}`}>
      <Badge>{badge}</Badge>
      <Title as="h1" size="h1" a={a} b={b} />
      <Reveal as="p" y={30} delay={0.3} className="lead">{text}</Reveal>
      {children}
    </section>
  );
}

export function Counters({ extra }) {
  return (
    <div className={`counters ${extra ? 'four' : ''}`}>
      <Counter value="9" suffix="+" label="Years of Experience" />
      <Counter value="170" suffix="+" label="5-Star Patient Reviews" />
      <Counter value="98" suffix="%" label="Patient Satisfaction" />
      {extra && <Counter value="5.0" suffix="*" label="Patient Rating" />}
    </div>
  );
}

function Solution({ i }) {
  const [name, image, text] = solutions[i];
  return (
    <article className="solution">
      <img src={img(image)} alt={`Close-up of a smile: ${name.toLowerCase()}`} loading="lazy" />
      <p className="h5">{text}</p>
    </article>
  );
}

export function Solutions() {
  const ref = useRef(null);
  const mobile = useMobile();
  const scrolled = useActiveStep(ref);
  const [picked, setPicked] = useState(0);
  const active = mobile ? picked : scrolled;
  const choose = (i) => {
    if (mobile) return setPicked(i);
    return ref.current.querySelectorAll('[data-step]')[i].scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
  return (
    <section className="solutions wrap">
      <Reveal>
        <Badge>Dental Solution</Badge>
        <h2 className="h4 narrow">No Matter The Concern, We Craft Your Plan.</h2>
      </Reveal>
      <div className="solution-grid" ref={ref}>
        <ul className="solution-list">
          {solutions.map(([name], i) => (
            <li key={name}>
              <button type="button" className={i === active ? 'on' : ''} aria-pressed={i === active} onClick={() => choose(i)}><i />{name}</button>
            </li>
          ))}
        </ul>
        {mobile ? (
          <div className="solution-one">
            <AnimatePresence initial={false}>
              <motion.div key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}><Solution i={active} /></motion.div>
            </AnimatePresence>
          </div>
        ) : (
          <div className="solution-cards">{solutions.map(([name], i) => <div data-step key={name}><Solution i={i} /></div>)}</div>
        )}
      </div>
    </section>
  );
}

const Num = ({ n }) => <p className="count"><span>{`0${n}`}</span>—<span>05</span></p>;

/** Pinned panel. Each scroll step lifts the current number, title and photo away to uncover the next. */
export function Services({ heading }) {
  const ref = useRef(null);
  const mobile = useMobile();
  const scrolled = useActiveStep(ref);
  const [picked, setPicked] = useState(0);
  const head = heading && (
    <div className="services-head">
      <Badge>Services</Badge>
      <h2 className="h4">From Prevention To Transformation, Every Treatment Is Designed Around Your Long-Term Oral Health.</h2>
    </div>
  );
  const copy = ([a, b, text]) => <><h3 className="h2"><span>{a}</span><em>{b}</em></h3><p>{text}</p></>;

  if (mobile) {
    const s = services[picked];
    return (
      <section className={`services ${heading ? 'tinted' : ''}`}>
        <div className="wrap">
          {head}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div className="service-one" key={picked} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }}>
              <img src={img(`service-${picked + 1}`)} alt={`${s[0]} ${s[1]}`} />
              <div className="service-copy">{copy(s)}</div>
              <Num n={picked + 1} />
            </motion.div>
          </AnimatePresence>
          <Arrows label="service" onPrev={() => setPicked(cycle(picked - 1, 5))} onNext={() => setPicked(cycle(picked + 1, 5))} />
        </div>
      </section>
    );
  }

  const move = (i, y) => ({ initial: false, animate: { y: i < scrolled ? y : '0%' }, transition: { duration: 0.8, ease }, style: { zIndex: 5 - i } });
  return (
    <section className={`services ${heading ? 'tinted' : 'plain'}`}>
      <div className="wrap services-inner" ref={ref}>
        <div className="services-pin">
          {head}
          <div className="service-stage">
            <div className="stage-col">{services.map((s, i) => <motion.div className="panel end" key={s[1]} aria-hidden={i !== scrolled} {...move(i, '-105%')}><Num n={i + 1} /></motion.div>)}</div>
            <div className="stage-col">{services.map((s, i) => <motion.div className={`panel service-copy ${heading ? 'end' : ''}`} key={s[1]} aria-hidden={i !== scrolled} {...move(i, '-105%')}>{copy(s)}</motion.div>)}</div>
            <div className="stage-col photo">
              {services.map((s, i) => (
                <motion.div className="panel" key={s[1]} aria-hidden={i !== scrolled} {...move(i, '-102%')}>
                  <motion.img src={img(`service-${i + 1}`)} alt={`${s[0]} ${s[1]}`} initial={false} animate={{ scale: i > scrolled ? 1.15 : 1 }} transition={{ duration: 0.8, ease }} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
        <div className="service-steps" aria-hidden="true">{services.map((s) => <div data-step key={s[1]} />)}</div>
      </div>
    </section>
  );
}

export function RealSmiles() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const blur = useTransform(scrollYProgress, [0.18, 0.34], ['blur(0px)', 'blur(14px)']);
  return (
    <section className="smiles wrap" ref={ref}>
      <div className="smiles-pin">
        <motion.div className="smiles-title" style={reduced ? undefined : { filter: blur }}>
          <Badge>Transformations</Badge>
          <Title size="h2" a="Real" b="Smiles" />
          <p className="lead">No filters. No retouching. Just honest results from real patients who trusted us with their smile.</p>
          <Button to="/transformation">See All Transformations</Button>
        </motion.div>
      </div>
      <div className="smiles-cards">
        {cases.map((c) => (
          <article key={c.slug}>
            <Compare before={c.before} after={c.after} alt={c.title} />
            <h3 className="h4"><Link to={`/transformation/${c.slug}`}>{c.title}</Link></h3>
          </article>
        ))}
      </div>
    </section>
  );
}

const Step = ({ i }) => {
  const [tag, title, text] = steps[i];
  return (
    <article className="step">
      <div className="zoom"><img src={img(`process-${i + 1}`)} alt="" loading="lazy" /></div>
      <div><p className="tag">{tag}</p><h3 className="h4">{title}</h3><p className="lead muted">{text}</p></div>
    </article>
  );
};

export function Process() {
  const ref = useRef(null);
  const mobile = useMobile();
  const active = useActiveStep(ref);
  const [picked, setPicked] = useState(0);
  return (
    <section className="process wrap pad">
      <Badge>Process</Badge>
      <Title a="Three Steps. Zero Stress." b="Every Visit Designed Around You." stack />
      {mobile ? (
        <>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={picked} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }}><Step i={picked} /></motion.div>
          </AnimatePresence>
          <Arrows label="step" onPrev={() => setPicked(cycle(picked - 1, 3))} onNext={() => setPicked(cycle(picked + 1, 3))} />
        </>
      ) : (
        <div className="process-grid" ref={ref}>
          <ol>{steps.map(([t], i) => <li key={t} className={i === active ? 'on' : ''}><Arrow /><span>{t}</span></li>)}</ol>
          <div className="process-cards">{steps.map(([t], i) => <div data-step key={t}><Step i={i} /></div>)}</div>
        </div>
      )}
    </section>
  );
}

export function Team({ tinted }) {
  return (
    <section className={tinted ? 'tinted' : ''}>
      <div className="wrap pad">
        <div className="head-row">
          <div><Badge>Meet the Team</Badge><Title a="Humans Behind" b="Your Smile." stack /></div>
          <p className="aside">Experts who actually care. Skilled hands, zero judgment. Swipe through to meet the faces you&apos;ll see at your visit.</p>
        </div>
        <ul className="team">
          {team.map((m, i) => (m ? (
            <li key={m[0]}>
              <div className="zoom"><img src={img(m[2])} style={at(m[2])} alt={m[0]} loading="lazy" /></div>
              <h3 className="h6">{m[0]}</h3><p>{m[1]}</p>
            </li>
          ) : <li key={i} className="gap" aria-hidden="true" />))}
        </ul>
      </div>
    </section>
  );
}

export function Plans() {
  return (
    <Reveal className="plans">
      {plans.map((p) => (
        <article key={p.name} className={p.dark ? 'dark' : ''}>
          <h3 className="h5">{p.name}</h3>
          <p className="lead muted">{p.text}</p>
          <p className="price"><b>{p.price}</b><small>/visit</small></p>
          <hr />
          <p className="label">What&apos;s included:</p>
          <ul>{p.items.map((t) => <li key={t}><Check />{t}</li>)}</ul>
          <hr />
          <Button to="/contact" light={p.dark}>{`Book ${p.name}`}</Button>
        </article>
      ))}
    </Reveal>
  );
}

export function Pricing() {
  return (
    <section className="pricing wrap pad">
      <div className="head-row">
        <div><Badge>Pricing</Badge><Title a="Transparent" b="Pricing" stack /></div>
        <p className="aside">Every treatment plan comes with clear costs upfront. Here&apos;s what you can expect.</p>
      </div>
      <Plans />
    </section>
  );
}

const Stars = () => <p className="stars" role="img" aria-label="5 out of 5 stars">{[0, 1, 2, 3, 4].map((i) => <svg key={i} width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 3 6.500 7 .9-5.200 4.900 1.400 7L12 17.800 5.800 21.300l1.400-7L2 9.400l7-.9z" /></svg>)}</p>;

/** Cards slide along a loop; the one in the centre widens to show the review. */
export function Testimonials() {
  const [active, setActive] = useState(2);
  const n = stories.length;
  const mobile = useMobile();
  return (
    <section className="stories">
      <div className="stories-pin" style={{ backgroundImage: `url(${img('texture')})` }}>
        <Badge>Testimonials</Badge>
        <Title size="h2" a="Stories By" b="Patient" />
        <p className="lead">No filters. No retouching. Just honest results from real patients who trusted us with their smile.</p>
      </div>
      <div className="stories-cards">
        <div className="stories-stage" aria-live="polite">
          {stories.map(([name, work, quote], i) => {
            const d = cycle(i - active + 2, n) - 2;
            const on = d === 0;
            const x = on ? 0 : Math.sign(d) * (518 + (Math.abs(d) - 1) * 277);
            return (
              <motion.article
                key={name} className={on ? 'on' : ''} aria-hidden={!on} initial={false}
                animate={mobile ? { x: 0, opacity: on ? 1 : 0 } : { x, opacity: 1, width: on ? 744 : 261, height: on ? 518 : 350 }}
                transition={{ type: 'spring', stiffness: 120, damping: 22 }}
                style={{ zIndex: on ? 2 : 1 }}
              >
                <div className="story-text">
                  <Stars />
                  <blockquote className="h6">&ldquo;{quote}&rdquo;</blockquote>
                  <footer><em className="h6">{name}</em><span>{work}</span></footer>
                </div>
                <div className="story-photo">
                  <img src={img(`story-${i + 1}`)} alt={name} />
                  <p><em className="h6">{name}</em><span>{work}</span></p>
                </div>
              </motion.article>
            );
          })}
        </div>
        <Arrows label="review" onPrev={() => setActive(cycle(active - 1, n))} onNext={() => setActive(cycle(active + 1, n))} />
      </div>
    </section>
  );
}

export function Insurance() {
  return (
    <section className="insurance wrap pad">
      <div className="insurance-copy">
        <div>
          <Badge>Insurance &amp; Financing</Badge>
          <Title a="Quality Care" b="Within Reach." />
          <p className="lead">Quality dentistry shouldn&apos;t be a luxury. We make paying for your smile simple, transparent, and stress-free.</p>
          <Button to="/contact">Contact With Us</Button>
        </div>
        <div className="features">
          <div><h3 className="h6">Upfront Estimates</h3><p>Every treatment comes with a clear, itemized cost breakdown before we begin — no surprise charges or hidden fees.</p></div>
          <div><h3 className="h6">Flexible Payments</h3><p>We accept UPI, cards, and flexible installment options for major procedures like implants and aligners so care stays accessible.</p></div>
        </div>
      </div>
      <Reveal className="insurance-photo"><img src={img('insurance')} style={at('insurance')} alt="A patient going over treatment options with a nurse" loading="lazy" /></Reveal>
    </section>
  );
}

export function Faq() {
  const [open, setOpen] = useState(-1);
  return (
    <section className="faq wrap pad">
      <div className="faq-side">
        <div><Badge>Question &amp; Answer</Badge><Title a="Frequently Asked" b="Questions" stack /></div>
        <div className="faq-cta">
          <img src={img('team-1')} alt="Dr. Shriya Saxena" loading="lazy" />
          <p className="h6">Need Care?</p>
          <p className="lead muted">Book an appointment to prioritize your health today.</p>
          <Button to="/contact">Get In Touch</Button>
        </div>
      </div>
      <div className="faq-list">
        {faqs.map(([q, a], i) => (
          <div key={q}>
            <h3><button type="button" aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? -1 : i)}><span className="h5">{q}</span><i /></button></h3>
            <motion.div id={`faq-${i}`} className="faq-answer" initial={false} animate={{ height: open === i ? 'auto' : 0, opacity: open === i ? 1 : 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} inert={open !== i}>
              <p className="lead muted">{a}</p>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ArticleCard({ a }) {
  return (
    <Link to={`/journal/${a.slug}`} className="card">
      <div className="zoom"><img src={img(a.image)} alt="" loading="lazy" /></div>
      <p className="meta"><span>{a.date}</span><span>{a.read}</span></p>
      <h3 className="h5">{a.title}</h3>
    </Link>
  );
}

export function Journal({ similar }) {
  const list = similar ? articles.filter((a) => a.slug !== similar).slice(0, 3) : articles.slice(0, 3);
  return (
    <section className="journal wrap pad">
      <div className="head-row">
        <div>
          <Badge>{similar ? 'More Insights' : 'Journal'}</Badge>
          {similar ? <Title a="Similar" b="Insights" /> : <Title a="Insights &" b="Updates" stack />}
        </div>
        <div className="aside">
          {!similar && <p>We care about your smile. Expert advice, practical tips, and the science behind your smile.</p>}
          <Button to="/journal">View All Articles</Button>
        </div>
      </div>
      <div className="cards">{list.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
    </section>
  );
}

export function CaseCard({ c }) {
  return (
    <article className="case">
      <Compare before={c.before} after={c.after} alt={c.title} />
      <Link to={`/transformation/${c.slug}`}>
        <p className="muted">{c.tag}</p>
        <h3 className="h4">{c.title}</h3>
        <p className="lead">{c.text}</p>
        <p className="case-foot"><span>Result: {c.result}</span><span>Duration: {c.duration}</span></p>
      </Link>
    </article>
  );
}

function Hours() {
  return <dl>{site.hours.map(([d, h]) => <div key={d}><dt>{d}</dt><dd>{h}</dd></div>)}</dl>;
}

export function Booking({ bare }) {
  const [state, setState] = useState('idle');
  const submit = async (e) => {
    e.preventDefault();
    if (!site.formEndpoint) return setState('offline');
    const form = e.currentTarget;
    setState('sending');
    try {
      const r = await fetch(site.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      if (!r.ok) throw new Error(r.status);
      form.reset();
      return setState('sent');
    } catch {
      return setState('error');
    }
  };
  const note = {
    offline: 'This form is not connected yet, so nothing was sent. Please call us to book.',
    error: 'That did not go through. Please try again or call us.',
    sent: 'Thank you. We will confirm your booking shortly.',
  }[state];
  return (
    <section className={`booking wrap ${bare ? 'bare' : 'pad'}`}>
      <div className="booking-side">
        <div>
          {!bare && (
            <>
              <Badge>Reach Us</Badge>
              <Title a="One Step" b="Away." />
              <p className="lead muted">Reserve Your Appointment Online Or Visit Our Whitefield Clinic — Whichever Works Best For You.</p>
            </>
          )}
          <address className="h6">{site.address[0]}<br />{site.address[1]}</address>
        </div>
        <div className="widgets">
          <div><p className="label">Phone</p><a href={`tel:${site.phone.replace(/ /g, '')}`}>{site.phone}</a></div>
          <div><p className="label">Opening Hours</p><Hours /></div>
        </div>
      </div>
      <form onSubmit={submit}>
        <label className="name-row">Full Name*<input name="name" required autoComplete="name" placeholder="Enter your name" /></label>
        <label className="name-row">Phone*<input name="phone" type="tel" required autoComplete="tel" placeholder="Enter your phone number" /></label>
        <label className="wide">Service*
          <select name="service" required defaultValue=""><option value="" disabled>Select Service</option>{services.map(([a, b]) => <option key={b}>{`${a} ${b}`}</option>)}</select>
        </label>
        <label>Date*<input name="date" type="date" required /></label>
        <label>Time*<select name="time" required defaultValue=""><option value="" disabled>Select Time</option>{site.hours.map(([d, h]) => <option key={d}>{`${d}: ${h}`}</option>)}</select></label>
        <label className="wide">Message*<textarea name="message" required placeholder="Your message" /></label>
        <Button type="submit" className="wide" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : 'Confirm Booking'}</Button>
        <p className="wide form-note" role="status">{note}</p>
      </form>
    </section>
  );
}

export function Visit() {
  return (
    <section className="visit wrap pad">
      <div className="visit-copy">
        <Badge>Visit Us</Badge>
        <Title a="Visit" b="Our Clinic" />
        <p className="lead">Located in Immadihalli, Whitefield ({site.landmark}).</p>
        <ul>{['Convenient Whitefield Location', 'Transparent Upfront Pricing', 'Calm, Hygienic Environment'].map((t) => <li key={t}><Check />{t}</li>)}</ul>
      </div>
      <div className="visit-photo">
        <Reveal className="frame"><img src={img('studio')} alt="Dentally Yours Dental Clinic in Whitefield, Bengaluru" loading="lazy" /></Reveal>
        <div><address className="h5">{site.address[0]}<br />{site.address[1]}</address><Button href={site.maps}>Open Google Maps</Button></div>
      </div>
    </section>
  );
}

export function Differences() {
  const mobile = useMobile();
  const [col, setCol] = useState(2);
  const show = mobile ? [col] : [0, 1, 2];
  return (
    <section className="differences wrap pad">
      <Badge>Comparison</Badge>
      <Title a="The" b="Differences" />
      {mobile && <div className="tabs">{comparison.columns.map((c, i) => <button type="button" key={c} aria-pressed={i === col} onClick={() => setCol(i)}>{c}</button>)}</div>}
      <table>
        <thead><tr><th className="h4" scope="col">Features</th>{show.map((i) => <th className="h4" scope="col" key={i}>{comparison.columns[i]}</th>)}</tr></thead>
        <tbody>{comparison.rows.map((r) => <tr key={r[0]}><th className="h5" scope="row">{r[0]}</th>{show.map((i) => <td key={i}>{r[i + 1]}</td>)}</tr>)}</tbody>
      </table>
    </section>
  );
}
