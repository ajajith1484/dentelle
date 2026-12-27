import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { Reveal, Title, Badge, Button, img } from '../components/ui.jsx';
import { Counters, Solutions, Services, RealSmiles, Process, Team, Pricing, Testimonials, Insurance, Faq, Journal, Booking, Visit } from '../components/sections.jsx';

const focus = (i) => ({
  initial: { opacity: 0, filter: 'blur(14px)', y: 24 },
  animate: { opacity: 1, filter: 'blur(0px)', y: 0 },
  transition: { duration: 0.9, ease: 'easeOut', delay: 0.15 + i * 0.12 },
});

function Hero() {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1600], [0, -176]);
  const word = (t, i, it) => <motion.span className={it ? 'it' : ''} {...(reduced ? {} : focus(i))}>{t}</motion.span>;
  return (
    <section className="hero">
      <div className="wrap hero-copy">
        <h1 className="title h1">{word('Your', 0)} {word('Smile', 1, true)}<br />{word('Deserves', 2)} {word('More', 3, true)}</h1>
        <motion.p className="lead" {...(reduced ? {} : focus(4))}>Gentle, honest dental care in Whitefield, Bengaluru — led by Dr. Shriya Saxena.</motion.p>
        <motion.div {...(reduced ? {} : focus(5))}><Button to="/contact" light>Book An Appointment</Button></motion.div>
      </div>
      <motion.div className="wrap hero-tooth" style={reduced ? undefined : { y }}>
        <motion.img
          src={img('tooth')} alt="A single white tooth with its roots" width="1920" height="1376" fetchPriority="high"
          initial={reduced ? false : { opacity: 0, y: 160 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <section className="intro wrap pad">
        <Reveal><Badge>About Us</Badge><Title a="Comfort, Trust &" b="Results" /></Reveal>
        <Reveal as="p" className="h4">Led by Dr. Shriya Saxena (BDS, 9+ years of clinical experience), Dentally Yours Dental Clinic in Immadihalli, Whitefield brings together gentle care, honest guidance, and lasting results for your whole family.</Reveal>
        <Counters />
      </section>
      <Solutions />
      <Services heading />
      <RealSmiles />
      <Process />
      <Team tinted />
      <Pricing />
      <Testimonials />
      <Insurance />
      <Faq />
      <Journal />
      <Booking />
      <Visit />
    </>
  );
}
