// Clinic details, services, and timings for Dentally Yours Dental Clinic, Whitefield, Bengaluru.
export const site = {
  name: 'Dentally Yours Dental Clinic',
  shortName: 'Dentally Yours',
  location: 'Whitefield, Bengaluru',
  phone: '+91 96118 54058',
  footerPhone: '+91 96118 54058',
  email: '',
  address: [
    '#484/432/27/6, 1st Floor, Immadihalli Main Rd',
    'Immadihalli, Whitefield, Bengaluru 560066',
  ],
  landmark: 'Above Advaita Restaurant, Near Milk Dairy, Nagondanahalli',
  hours: [
    ['Monday', '3:00 pm - 8:30 pm'],
    ['Tue - Sat', '10:30 am - 8:30 pm'],
    ['Sunday', '10:30 am - 3:00 pm'],
  ],
  maps: 'https://www.google.com/maps/search/?api=1&query=Dentally+Yours+Dental+Clinic+Immadihalli+Main+Road+Whitefield+Bengaluru+560066',
  socials: [
    ['Google Maps', 'https://www.google.com/maps/search/?api=1&query=Dentally+Yours+Dental+Clinic+Immadihalli+Main+Road+Whitefield+Bengaluru+560066'],
    ['Practo', 'https://www.practo.com/bangalore/clinic/dentally-yours-whitefield'],
    ['Justdial', 'https://www.justdial.com/Bangalore/Dentally-Yours-Dental-Clinic-Whitefield'],
  ],
  // Set this to a URL that accepts a JSON POST to receive bookings.
  formEndpoint: '',
};

export const pages = [
  ['Home', '/'], ['About', '/about'], ['Service', '/service'], ['Transformation', '/transformation'],
  ['Pricing', '/pricing'], ['Blog', '/journal'], ['Contact', '/contact'],
];

export const solutions = [
  ['Missing Tooth', 'solution-1', 'Dental implants, crowns, or bridges restore your gap with a natural-looking, permanent replacement — so you can eat, speak, and smile comfortably.'],
  ['Chipped Tooth', 'solution-2', "Tooth-colored bonding or porcelain veneers repair the edge in a single visit — seamless, smooth, and natural-looking."],
  ['Stained Smile', 'solution-3', 'Professional scaling, polishing, and teeth whitening lift years of coffee, tea, and everyday stains safely and comfortably.'],
  ['Bleeding Gums', 'solution-4', 'A thorough oral prophylaxis and deep cleaning removes plaque below the gum line, stops bleeding, and protects your smile.'],
  ['Tooth Pain', 'solution-5', "We diagnose the root cause quickly and treat it gently — from cavities and sensitivity to painless root canal therapy (RCT)."],
  ['Sensitive Teeth', 'solution-5', "We identify what is causing your sensitivity — worn enamel, recession, or decay — and treat it so hot and cold foods feel comfortable again."],
  ['Gum Recession', 'solution-7', 'Targeted gum care and gentle deep cleaning protect exposed roots, reduce sensitivity, and restore healthy gums.'],
];

export const services = [
  ['Preventive &', 'Check-Ups', 'Routine dental exams, digital X-rays, and gentle scaling & polishing for lifelong oral health.'],
  ['Root Canal', 'Therapy', 'Painless micro-endodontic root canal treatments and custom crowns to save natural teeth.'],
  ['Dental', 'Implants', 'Permanent titanium implants, crowns, and bridges that look, feel, and function like natural teeth.'],
  ['Aligners &', 'Braces', 'Straighten your teeth discreetly with clear aligners or precision orthodontic braces.'],
  ['Kids &', 'Cosmetic Care', 'Gentle pediatric dentistry, tooth extractions, minor oral surgery, and smile whitening.'],
];

export const cases = [
  { slug: 'tooth-restoration', title: 'Root Canal & Crown', tag: 'Cracked molar', text: 'A painful cracked molar saved from extraction with a gentle root canal treatment and custom porcelain crown.', result: 'Full function restored', duration: 'Two Visits', before: 'chipped-before', after: 'smile-after' },
  { slug: 'single-tooth-implant', title: 'Single Tooth Implant', tag: 'Missing molar, difficulty chewing', text: 'A missing molar replaced with a titanium implant and custom crown that feels just like a natural tooth.', result: 'Full chewing function', duration: '2 Weeks', before: 'implant-before', after: 'implant-after' },
  { slug: 'porcelain-veneers', title: 'Porcelain Veneers', tag: 'Stained, uneven front teeth', text: 'Hand-crafted porcelain veneers and whitening that transformed a stained, uneven smile into a natural, confident one.', result: 'Symmetrical smile', duration: '2 Weeks', before: 'veneers-before', after: 'smile-after' },
  { slug: 'clear-aligner-therapy', title: 'Clear Aligner Therapy', tag: 'Crowded, uneven alignment', text: 'Nine months of nearly invisible clear aligners that straightened crowded teeth comfortably without metal brackets.', result: 'Straight, confident smile', duration: '9 Months', before: 'aligner-before', after: 'smile-after' },
];

export const steps = [
  ['Book Your Visit', 'Call Or Reserve In Under A Minute', 'Located right on Immadihalli Main Road, Whitefield. Choose your service, pick a convenient slot, or call +91 96118 54058 to confirm.'],
  ['Settle Into Comfort', 'Gentle Care Is Our Standard', 'We explain every step in plain language before starting, ensuring a calm, unhurried, and pain-free experience in the chair.'],
  ['Reveal Your Smile', "Results You'll Feel Proud Of", "Walk out with lasting relief and a confident smile — backed by clear aftercare guidance."],
];

// null leaves an empty cell in the desktop grid, as in the original layout.
export const team = [
  ['Dr. Shriya Saxena', 'Lead Dentist & Founder · BDS (KSDC 58644A)', 'team-1'],
  ['Orthodontic Specialist', 'Braces & Clear Aligners Consultant', 'team-2'],
  null,
  ['Implantology Consultant', 'Dental Implants & Restorative Care', 'team-3'],
  ['Endodontics Consultant', 'Root Canal & Microscopic Care', 'team-4'],
  null,
  ['Pediatric Dental Care', "Gentle Kids' Dentistry", 'team-5'],
  ['Care & Hygiene Team', 'Oral Prophylaxis & Patient Support', 'team-6'],
];

export const plans = [
  { name: 'Essential Care', text: 'For routine check-ups & preventive care', price: '₹999', items: ['Comprehensive Dental Examination', 'Oral Prophylaxis (Scaling & Polishing)', 'Digital X-Ray Assessment', 'Personalized Treatment Plan'] },
  { name: 'Smile Care', text: 'For patients wanting a brighter transformation', price: '₹7,999', dark: true, items: ['In-Clinic Teeth Whitening', 'Complete Scaling & Polishing', 'Smile Design Consultation', 'Aftercare Sensitivity Kit'] },
];

export const stories = [
  ['Ananya R.', 'Root Canal & Crown', "Visited Dentally Yours in Immadihalli for severe tooth pain. Dr. Shriya explained the X-ray clearly and completed the root canal without any pain. Truly the most reassuring dental visit I've had in Whitefield."],
  ['Karthik M.', 'Scaling & Whitening', 'Super clean clinic right above Advaita Restaurant on Immadihalli Main Road. Zero rush, transparent pricing, and my teeth looked noticeably brighter in a single session.'],
  ['Priya N.', 'Routine Check-Up', 'I used to dread dental visits for years. Here, there is zero judgment and complete patience. Now our whole family comes to Dentally Yours every six months.'],
  ['Rohan S.', 'Dental Implant', "Had a missing molar for years and finally got an implant done here. The process was smooth, well-explained, and it feels completely natural when chewing."],
  ['Meera K.', 'Clear Aligners', 'Straightened my front teeth with clear aligners over 9 months. Dr. Shriya tracked every stage carefully, and I love smiling in photos now.'],
];

export const faqs = [
  ['Does teeth whitening damage enamel?', 'No. Professional whitening uses controlled, safe concentrations that brighten without weakening your enamel. Mild sensitivity may occur temporarily but fades within days.'],
  ['How do I choose between whitening and veneers?', "Whitening improves tooth shade. Veneers address color, shape, size, and minor alignment. We walk you through both options clearly before you decide."],
  ['How long do clear aligners take?', 'Most cases take 6–18 months depending on complexity. Minor corrections can be completed in as little as 3–6 months.'],
  ['Are baby teeth really that important?', 'Yes. They hold space for permanent teeth and guide jaw development. Early pediatric check-ups help prevent cavities and future alignment issues.'],
  ['How do I prevent cavities in my child?', 'Regular brushing with age-appropriate fluoride toothpaste, limiting sugary snacks, and routine 6-month check-ups at our Whitefield clinic.'],
  ['How do I know if I need a root canal?', 'Lingering sensitivity to hot or cold, pain when biting, gum swelling near a tooth, or deep decay are common signs. We confirm with a quick digital X-ray.'],
  ['How many teeth can I replace with implants?', 'From a single tooth to a full arch. We offer single implants, implant-supported bridges, and full-arch restorations.'],
];

export const articles = [
  ['the-quiet-warning-what-your-teeth-say-about-health', 'The Quiet Warning: What Your Teeth Say About Health', 'journal-1-wide'],
  ['beyond-the-brush-habits-that-secretly-damage-your-smile', 'Beyond the Brush: Habits That Secretly Damage Your Smile'],
  ['the-hidden-cost-how-sugar-quietly-destroys-your-enamel', 'The Hidden Cost: How Sugar Quietly Destroys Your Enamel'],
  ['beneath-the-surface-why-bleeding-gums-deserve-your-attention', 'Beneath the Surface: Why Bleeding Gums Deserve Your Attention'],
  ['the-silent-strain-how-stress-shows-up-in-your-mouth', 'The Silent Strain: How Stress Shows Up in Your Mouth'],
  ['nature-s-shield-everyday-foods-that-strengthen-your-teeth-naturally', "Nature's Shield: Everyday Foods That Strengthen Your Teeth Naturally"],
].map(([slug, title, wide], i) => ({ slug, title, image: `journal-${i + 1}`, wide: wide ?? `journal-${i + 1}`, date: 'December 2026', read: '5 Min' }));

export const beliefs = [
  ['Gentle', "Comfort is never an afterthought. Every visit at Dentally Yours is calm, unhurried, and designed to put anxious patients at ease."],
  ['Honest', "Plain language. Transparent treatment plans. Advice you can trust — we tell you what you need and never push unnecessary procedures."],
  ['Precise', 'Modern dental equipment, meticulous clinical technique, and 9+ years of experience for results that last.'],
];

export const values = [
  ['We Listen First', 'Listen', 'Your concerns shape your treatment plan — not the other way around.', 'value-1', 'ear.webp'],
  ['We Explain Everything', 'Explain', 'Every procedure, every cost, every option — in plain, honest language.', 'value-2', 'icon-explain.svg'],
  ['We Never Rush', 'Breathe', 'Your visit is your time. Unhurried, unpressured, entirely yours.', 'value-3', 'icon-breathe.svg'],
  ['We Never Judge', 'Accept', "Haven't seen a dentist in years? We're just glad you're here now.", 'story-2', 'icon-accept.svg'],
];

export const tools = [
  ['iTero Digital Scanning', 'care-1'], ['3D CBCT Scan', 'care-3'], ['CAD/CAM Restorations', 'care-2'], ['Low Radiation X-Rays', 'care-4'],
];

export const comparison = {
  columns: ['Traditional Clinic', 'Corporate Chain', 'Dentally Yours'],
  rows: [
    ['Wait Times', '30–45 minutes', '20–30 minutes', 'Minimal wait with scheduled slots'],
    ['Doctor Continuity', 'Varies by visit', 'Rotating dentists', 'Dedicated care by Dr. Shriya Saxena'],
    ['Language', 'Medical jargon', 'Rushed explanations', 'Plain, honest conversation'],
    ['Pricing', 'Unclear until later', 'Standardized packages', 'Clear estimate before treatment'],
    ['Comfort Options', 'Basic chair', 'Standard protocol', 'Gentle, unhurried pace'],
    ['Judgment', 'Lectures common', 'Impersonal', 'Zero judgment, always supportive'],
    ['Booking', 'Walk-in wait', 'Call center', 'Direct call (+91 96118 54058) or online'],
    ['Follow-Up', 'Rare', 'Automated SMS', 'Personal post-treatment check-in'],
  ],
};
