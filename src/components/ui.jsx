import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, useReducedMotion } from 'motion/react';

export const img = (name) => `/images/${name}${name.includes('.') ? '' : '.webp'}`;
const ease = [0.22, 1, 0.36, 1];

// Crop points for photos whose subject is off-centre.
const focus = {
  'team-2': '81% 53%', 'team-4': '83% 51%', 'team-5': '30% 55%', 'team-6': '76% 52%',
  'value-2': '95% 50%', 'care-4': '90% 40%', insurance: '71% 43%',
};
export const at = (name) => (focus[name] ? { objectPosition: focus[name] } : undefined);

export function useMedia(query) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => setMatch(m.matches);
    on();
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, [query]);
  return match;
}
export const useMobile = () => useMedia('(max-width: 809px)');

export function Reveal({ as = 'div', y = 80, delay = 0, children, ...rest }) {
  const Tag = motion[as];
  const reduced = useReducedMotion();
  return (
    <Tag
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -5% 0px' }}
      transition={{ duration: 0.9, ease, delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Two-tone heading: `a` upright, `b` italic. Each part comes into focus from a blur. */
export function Title({ as: Tag = 'h2', size = 'h3', a, b, stack, className = '', delay = 0 }) {
  const reduced = useReducedMotion();
  const part = (text, i) => (
    <motion.span
      className={i ? 'it' : ''}
      initial={reduced ? false : { opacity: 0, filter: 'blur(12px)' }}
      whileInView={{ opacity: 1, filter: 'blur(0px)' }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: 'easeOut', delay: delay + i * 0.2 }}
    >
      {text}
    </motion.span>
  );
  return (
    <Tag className={`title ${size} ${stack ? 'stack' : ''} ${className}`}>
      {part(a, 0)}{' '}{b && part(b, 1)}
    </Tag>
  );
}

export function Badge({ children }) {
  return (
    <p className="badge">
      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path fill="currentColor" d="M14 6.458H8.308l4.022-4.022-.766-.766-4.022 4.022V0H6.458v5.692L2.436 1.67l-.766.766 4.022 4.022H0v1.084h5.692L1.67 11.564l.766.766 4.022-4.022V14h1.084V8.308l4.022 4.022.766-.766-4.022-4.022H14z" /></svg>
      {children}
    </p>
  );
}

export function Button({ to, href, light, dot = true, children, className = '', ...rest }) {
  const inner = (
    <>
      <span className="roll"><span>{children}</span><span aria-hidden="true">{children}</span></span>
      {dot && <i className="dot" />}
    </>
  );
  const cls = `btn ${light ? 'light' : ''} ${className}`;
  if (to) return <Link className={cls} to={to} {...rest}>{inner}</Link>;
  if (href) return <a className={cls} href={href} target="_blank" rel="noreferrer" {...rest}>{inner}</a>;
  return <button className={cls} {...rest}>{inner}</button>;
}

export function Arrows({ onPrev, onNext, label }) {
  return (
    <div className="arrows">
      <button type="button" onClick={onPrev} aria-label={`Previous ${label}`}><Arrow flip /></button>
      <button type="button" onClick={onNext} aria-label={`Next ${label}`}><Arrow /></button>
    </div>
  );
}
export const Arrow = ({ flip }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
    <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const Check = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="m5 14 3.500 3.500L19 6.500" /></svg>
);

export function Compare({ before, after, alt, large, className = '' }) {
  const [x, setX] = useState(50);
  return (
    <div className={`compare ${large ? 'lg' : ''} ${className}`} style={{ '--x': `${x}%` }}>
      <img src={img(after)} alt={`${alt}, after treatment`} loading="lazy" />
      <img src={img(before)} alt={`${alt}, before treatment`} loading="lazy" className="before" />
      <span className="bar"><img src={img(large ? 'handle-lg.svg' : 'handle.svg')} alt="" /></span>
      <input type="range" min="0" max="100" step="0.1" value={x} onChange={(e) => setX(+e.target.value)} aria-label={`Compare before and after: ${alt}`} />
    </div>
  );
}

/** Digits roll up from zero when the number scrolls into view. */
export function Counter({ value, suffix, label }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  return (
    <div className="counter" ref={ref}>
      <p className="num" aria-label={`${value}${suffix}`}>
        {[...value].map((d, i) => (/\d/.test(d) ? (
          <span className="digit" key={i} aria-hidden="true">
            <motion.span
              initial={{ y: 0 }}
              animate={{ y: seen || reduced ? `${-10 * +d}%` : 0 }}
              transition={reduced ? { duration: 0 } : { duration: 1.3, ease, delay: i * 0.1 }}
            >
              {'0123456789'.split('').map((n) => <b key={n}>{n}</b>)}
            </motion.span>
          </span>
        ) : <span key={i} aria-hidden="true">{d}</span>))}
        <span aria-hidden="true">{suffix}</span>
      </p>
      <p className="label">{label}</p>
    </div>
  );
}

/** Index of the last [data-step] element whose top has passed the middle of the screen. */
export function useActiveStep(ref) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const mid = window.innerHeight / 2;
      let best = 0;
      ref.current?.querySelectorAll('[data-step]').forEach((el, i) => {
        if (el.getBoundingClientRect().top <= mid) best = i;
      });
      setActive(best);
    };
    const on = () => { frame ||= requestAnimationFrame(read); };
    read();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
    };
  }, [ref]);
  return active;
}
