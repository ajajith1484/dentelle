import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { Reveal, Title, Badge, img, at, useActiveStep, useMobile } from '../components/ui.jsx';
import { PageHero, Counters, Team, Differences, Booking, Visit } from '../components/sections.jsx';
import { beliefs, values, tools } from '../data/site.js';

const tilt = [0, 7, -8, 0];

function Film() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  return (
    <div className="film" ref={ref}>
      <motion.video style={reduced ? undefined : { y, scale: 1.18 }} src="/videos/about.mp4" autoPlay={!reduced} controls={!!reduced} muted loop playsInline preload="metadata" aria-label="A dentist treating a patient" />
    </div>
  );
}

function Value({ v }) {
  const [title, word, text, image, icon] = v;
  return (
    <>
      <img src={img(image)} style={at(image)} alt="" />
      <p className="value-top"><img src={img(icon)} alt="" /><span>{word}</span></p>
      <div><h3 className="h5">{title}</h3><p className="lead">{text}</p></div>
    </>
  );
}

/** Pinned deck of cards; each scroll step throws the top card off the stack. */
function Values() {
  const ref = useRef(null);
  const active = useActiveStep(ref);
  const mobile = useMobile();
  return (
    <section className="values wrap">
      <div className="center"><Badge>Our Values</Badge><Title a="Our" b="Standards" /><p>The Standards We Never Compromise. This Is What We Stand For.</p></div>
      {mobile ? <div className="value-list">{values.map((v) => <Reveal as="article" className="value" key={v[0]}><Value v={v} /></Reveal>)}</div> : (
        <div className="value-track" ref={ref}>
          <div className="value-pin">
            <p className="label">The standards we never compromise.</p>
            <div className="deck">
              {values.map((v, i) => (
                <motion.article
                  key={v[0]} className="value" aria-hidden={i !== active} style={{ zIndex: 4 - i }} initial={false}
                  animate={{ y: i < active ? '-190%' : '0%', rotate: i < active ? tilt[i] - 14 : tilt[i] }}
                  transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
                >
                  <Value v={v} />
                </motion.article>
              ))}
            </div>
            <p className="label">We stand for our values.</p>
          </div>
          <div className="value-steps" aria-hidden="true">{values.map((v) => <div data-step key={v[0]} />)}</div>
        </div>
      )}
    </section>
  );
}

export default function About() {
  return (
    <>
      <PageHero badge="About Us" a="Dentally Yours" b="Whitefield" text="We Built The Dental Clinic We Couldn't Find In Whitefield — One Where You're Heard First, Treated Gently, And Never Rushed." className="wide-text" />
      <Film />
      <section className="founder wrap">
        <Badge>Founder Word</Badge>
        <Reveal as="blockquote" className="h4">Our studio was founded on a simple belief: exceptional dentistry isn&apos;t just about fixing teeth it&apos;s about understanding the person behind the smile. Every visit starts with conversation. Every treatment plan is built around you. Every detail is designed for your comfort.</Reveal>
        <p className="person"><img src={img('team-1')} alt="Dr. Shriya Saxena" /><span><b>Dr. Shriya Saxena</b><small>Lead Dentist &amp; Founder · BDS</small></span></p>
        <Counters />
      </section>
      <section className="beliefs wrap pad">
        <div className="center"><Badge>What We Believe</Badge><Title a="Our" b="Philosophy" /><p className="lead">Comfort. Trust. Results. These aren&apos;t just words on our wall — they&apos;re how we practice.</p></div>
        <div className="cards">
          {beliefs.map(([t, d], i) => (
            <Reveal as="article" key={t} delay={i * 0.12}><div className="zoom"><img src={img(`value-${i + 1}`)} style={at(`value-${i + 1}`)} alt="" loading="lazy" /></div><h3 className="h4">{t}</h3><p className="muted">{d}</p></Reveal>
          ))}
        </div>
      </section>
      <section className="our-story wrap pad">
        <Badge>Our Story</Badge>
        <h2 className="h3">We Build Where Human Comfort Meets Clinical Precision.</h2>
        <div>
          <Reveal className="big"><img src={img('interior')} alt="A treatment room at the studio" loading="lazy" /></Reveal>
          <div>
            <p className="lead">We&apos;re not just a dental clinic — we&apos;re a sanctuary for healthy, confident smiles in Immadihalli, Whitefield. Dentally Yours is built for families and professionals who value gentle care, clear explanations, and lasting results.</p>
            <Reveal className="small"><img src={img('interior-small')} alt="The studio's consulting room" loading="lazy" /></Reveal>
          </div>
        </div>
      </section>
      <Values />
      <Team />
      <section className="care wrap">
        <div className="care-oval">
          <Badge>Advanced Care</Badge>
          <Title a="Modern Tools For" b="Gentler Treatment." stack />
          <p className="lead">We invest in digital dentistry to make your care faster, safer, and more comfortable.</p>
        </div>
        <div className="care-cards">{tools.map(([t, i]) => <Reveal as="article" y={40} key={t}><img src={img(i)} style={at(i)} alt="" loading="lazy" /><h3 className="h5">{t}</h3></Reveal>)}</div>
      </section>
      <Differences />
      <Booking />
      <Visit />
    </>
  );
}
