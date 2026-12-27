import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import SmoothScroll from './components/SmoothScroll.jsx';
import Nav from './components/Nav.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import { ServicePage, TransformationPage, PricingPage, JournalPage, ContactPage } from './pages/Listing.jsx';
import { CasePage, ArticlePage, LegalPage, NotFound } from './pages/Detail.jsx';
import { cases, articles } from './data/site.js';

const titles = {
  '/': '', '/about': 'About', '/service': 'Services', '/transformation': 'Transformations', '/pricing': 'Pricing',
  '/journal': 'Journal', '/contact': 'Contact', '/privacy-policy': 'Privacy Policy', '/terms-conditions': 'Terms & Conditions',
};

function useTitle() {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    const [, kind, slug] = path.split('/');
    const item = slug && { transformation: cases, journal: articles }[kind]?.find((x) => x.slug === slug);
    const name = item ? item.title : titles[path] ?? 'Page not found';
    document.title = name ? `${name} | Dentelle Studio` : 'Dentelle Studio';
  }, [pathname]);
}

export default function App() {
  useTitle();
  const { pathname } = useLocation();
  return (
    <>
      <SmoothScroll />
      <a className="skip" href="#main">Skip to content</a>
      <Nav key={pathname} />
      <main id="main" key={`page-${pathname}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/service" element={<ServicePage />} />
          <Route path="/transformation" element={<TransformationPage />} />
          <Route path="/transformation/:slug" element={<CasePage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/journal/:slug" element={<ArticlePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<LegalPage kind="privacy" />} />
          <Route path="/terms-conditions" element={<LegalPage kind="terms" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
