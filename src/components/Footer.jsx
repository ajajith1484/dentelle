import { Link } from 'react-router-dom';
import { img } from './ui.jsx';
import { pages, site, cases, articles } from '../data/site.js';

const Item = ({ to, children }) => {
  const inner = <><img src={img('arrow-out')} alt="" /><span>{children}</span></>;
  return <li>{to.startsWith('/') ? <Link to={to}>{inner}</Link> : <a href={to} {...(to.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}>{inner}</a>}</li>;
};

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot-cols">
          <div className="foot-main">
            <h2>Main</h2>
            <div>
              <ul>{pages.map(([t, to]) => <Item key={to} to={to}>{t}</Item>)}</ul>
              <ul>
                <Item to={`/transformation/${cases[0].slug}`}>Transformation<br />Details</Item>
                <Item to={`/journal/${articles[0].slug}`}>Blog Details</Item>
              </ul>
            </div>
          </div>
          <div>
            <h2>Others</h2>
            <ul>
              <Item to="/privacy-policy">Privacy Policy</Item>
              <Item to="/terms-conditions">Terms &amp; Conditions</Item>
              <Item to="/404">404</Item>
            </ul>
          </div>
          <div><h2>Social</h2><ul>{site.socials.map(([t, to]) => <Item key={t} to={to}>{t}</Item>)}</ul></div>
          <div>
            <h2>Contact</h2>
            <ul>
              <Item to={`tel:${site.footerPhone.replace(/ /g, '')}`}>{site.footerPhone}</Item>
              <Item to={site.maps}>Whitefield, Bengaluru</Item>
            </ul>
          </div>
        </div>
        <p className="wordmark-text" aria-label="Dentally Yours Dental Clinic">Dentally <em>Yours</em></p>
        <div className="foot-end"><p>©2026 Dentally Yours Dental Clinic.</p><p>Whitefield, Bengaluru</p><p>All Rights Reserved</p></div>
      </div>
    </footer>
  );
}
