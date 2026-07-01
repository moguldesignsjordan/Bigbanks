/* ============================================================
   Big Banks Biz — Content
   Single source of truth for copy + image map. No Latin filler,
   no duplicate descriptions, no empty FAQ answers.
   ============================================================ */

const unsplash = (id, w = 1600, q = 80) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const images = {
  heroSkyline: unsplash('1696892590514-45130ca048fd'),
  teamDiverse: unsplash('1758518731706-be5d5230e5a5'),
  propertyAtrium: unsplash('1762246433130-ceb769b4bfe2'),
  mediaInterview: unsplash('1759659334772-c3a05b8178e9'),
  communityEvent: unsplash('1517457041081-f7b73500a210'),
};

export const site = {
  name: 'Big Banks Biz',
  tagline: 'Business Development · Funding · Media · Tax Strategy',
  domain: 'bigbanks.biz',
  email: 'info@bigbanks.biz',
  city: 'Atlanta, GA',
  bookingUrl: 'https://freedompath.com',
  socials: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'Facebook', href: 'https://facebook.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
  ],
};

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Meet the Team', shortLabel: 'Team', to: '/team' },
  { label: 'Services', to: '/services' },
  { label: 'Taxes / Accounting', shortLabel: 'Taxes', to: '/taxes' },
  { label: 'Property', to: '/property' },
  { label: 'Opportunities', to: '/opportunities' },
  { label: 'Resources', to: '/resources' },
  { label: 'Contact', to: '/contact' },
];

/* ---------- Home ---------- */

export const hero = {
  headline: 'Business Development · Funding · Media · Tax Strategy',
  sub: 'Helping entrepreneurs launch, grow, fund, and promote their businesses — one team, four disciplines, no wrong door.',
  image: images.heroSkyline,
  imageAlt: 'Atlanta skyline lit gold at sunset',
  ctas: [
    { label: 'Book Consultation', to: site.bookingUrl, variant: 'gold', external: true },
    { label: 'Apply for Funding', to: '/services#funding', variant: 'ghost-light' },
    { label: 'View Opportunities', to: '/opportunities', variant: 'ghost-light' },
  ],
};

export const pillars = [
  {
    id: 'solutions',
    name: 'Business Solutions',
    copy: 'From LLC formation to business credit and funding-ready plans, we build the operational and financial foundation your business stands on.',
    to: '/services',
    icon: 'solutions',
  },
  {
    id: 'tax',
    name: 'Tax & Accounting',
    copy: 'Tax prep, bookkeeping, and IRS resolution handled by people who treat your refund and your compliance like their own.',
    to: '/taxes',
    icon: 'tax',
  },
  {
    id: 'property',
    name: 'Property Management',
    copy: 'Commercial leasing, event spaces, and office suites in the heart of Atlanta — space built for businesses that are going somewhere.',
    to: '/property',
    icon: 'property',
  },
  {
    id: 'media',
    name: 'Uplift TV',
    copy: 'Our in-house media arm — interviews, docuseries, and community programming that puts founders and their stories on screen.',
    to: '/opportunities#uplift-tv',
    icon: 'media',
  },
];

export const opportunities = [
  {
    id: 'casting-call',
    tag: 'Casting Call',
    title: 'July Casting Call — Uplift TV',
    date: 'July 12, 2026',
    copy: 'On-camera talent and guest experts wanted for our next round of founder-interview episodes.',
    image: images.mediaInterview,
    imageAlt: 'A guest being interviewed on camera in a media studio',
    to: '/opportunities#uplift-tv',
  },
  {
    id: 'groundbreakers',
    tag: 'Network Event',
    title: 'Groundbreakers Network Event',
    date: 'August 2, 2026 · Atlanta',
    copy: 'Founders, investors, and operators in one room — our quarterly gathering for people building something real.',
    image: images.communityEvent,
    imageAlt: 'A crowd gathered at an evening networking event',
    to: '/opportunities#groundbreakers',
  },
  {
    id: 'strategy-thursdays',
    tag: 'Workshop Series',
    title: 'Strategy Thursdays',
    date: 'Every Thursday · Virtual',
    copy: 'A free weekly session on credit building, funding readiness, and the numbers behind a fundable business.',
    image: images.teamDiverse,
    imageAlt: 'A small business team reviewing strategy together',
    to: '/resources#events',
  },
  {
    id: 'house-band',
    tag: 'Auditions',
    title: 'House Band Auditions',
    date: 'Rolling · Submit anytime',
    copy: 'Uplift TV is building a house band for live segments and event programming. Musicians of all backgrounds welcome.',
    image: images.propertyAtrium,
    imageAlt: 'Event space set up for a live performance',
    to: '/opportunities#uplift-tv',
  },
];

export const serve = [
  {
    id: 'entrepreneurs',
    name: 'Entrepreneurs',
    copy: 'Early-stage founders who need a foundation — entity, credit, and a plan a lender will actually read.',
  },
  {
    id: 'owners',
    name: 'Business Owners',
    copy: 'Operators ready to scale who need funding, tax strategy, and space that matches where the business is headed.',
  },
  {
    id: 'investors',
    name: 'Investors',
    copy: 'Capital partners looking for vetted opportunities and a team that already knows the businesses worth backing.',
  },
  {
    id: 'creators',
    name: 'Creators',
    copy: 'Media talent and storytellers who want a platform — Uplift TV, Pillow Talk, and MODE Magazine are built for you.',
  },
  {
    id: 'communities',
    name: 'Communities',
    copy: 'Organizations and neighborhoods we partner with through the Brantley Foundation and Building Bridges & Hope.',
  },
];

export const aboutTeaser = {
  eyebrow: 'About Big Banks',
  headline: 'Built by people who’ve done the thing they teach.',
  copy: 'Big Banks Biz started as a business credit and funding practice and grew into something bigger: a home base for entrepreneurship, tax strategy, media, and community investment. We’re not consultants reciting theory — we’ve built the credit, filed the taxes, and pitched the funders ourselves. Every service under this roof exists because a client asked for it first.',
  image: images.teamDiverse,
  imageAlt: 'The Big Banks Biz team in conversation',
  to: '/about',
};

export const testimonials = [
  {
    id: 'christine',
    quote: 'They found deductions my last three preparers missed. My refund went from owing money to $2,000–$3,000 back, two years running.',
    name: 'Christine',
    role: 'Small business owner, tax client',
  },
  {
    id: 'breck',
    quote: 'The credit and funding roadmap they built took my practice from side hustle to a six-figure business in under two years.',
    name: 'Breck',
    role: 'Practice owner, funding client',
  },
  {
    id: 'rep-1',
    quote: 'I walked in with an idea and a Notes app. I walked out with an LLC, a business bank account, and a plan a lender approved on the first try.',
    name: 'D. Marshall',
    role: 'Business Solutions client',
  },
  {
    id: 'rep-2',
    quote: 'Bookkeeping used to be the thing I avoided all year. Now it’s handled, and tax season doesn’t scare me anymore.',
    name: 'K. Ellison',
    role: 'Tax & Accounting client',
  },
];

export const ctaBand = {
  headline: 'Book. Apply. Connect. Follow.',
  copy: 'Whatever door you came in through, the next step is one conversation away.',
  ctas: [
    { label: 'Book Consultation', to: site.bookingUrl, variant: 'gold', external: true },
    { label: 'Apply for Funding', to: '/services#funding', variant: 'ghost-light' },
    { label: 'Contact Us', to: '/contact', variant: 'ghost-light' },
  ],
};

/* ---------- About page ---------- */

export const aboutPage = {
  hero: {
    headline: 'The go-to resource for building something real.',
    sub: 'Big Banks Biz exists so entrepreneurs, business owners, and creators don’t have to piece together funding, tax, media, and mentorship from five different places.',
  },
  mission: {
    heading: 'Mission',
    copy: 'Give entrepreneurs the same tools, credit access, and strategic backing that big banks and big brands take for granted — without the gatekeeping.',
  },
  vision: {
    heading: 'Vision',
    copy: 'A community where business ownership, media platforms, and generational wealth are built locally, in Atlanta and beyond, not imported from somewhere else.',
  },
  story: {
    heading: 'Our story',
    paragraphs: [
      'Big Banks Biz started with a simple, specific problem: business owners with real revenue were getting turned down for funding because their credit and their paperwork didn’t match their ambition. We fixed that for a handful of clients, then a hundred, then started getting asked for the same help with taxes, branding, and office space.',
      'Rather than refer clients elsewhere, we built the practice out — tax and accounting, commercial property, and eventually Uplift TV, so the founders we work with have a place to tell their story once they’ve built something worth telling.',
      'Today, Business Solutions, Tax & Accounting, Property Management, and Media operate as one team with one client record, so nothing gets lost in a handoff.',
    ],
  },
  impact: {
    heading: 'Impact',
    items: [
      { label: 'Founded on', value: 'business credit & funding consulting' },
      { label: 'Now spans', value: '4 service pillars, 6 community brands' },
      { label: 'Based in', value: 'Atlanta, GA' },
    ],
  },
};

/* ---------- Team page ---------- */

export const teamPage = {
  hero: {
    headline: 'Meet the team.',
    sub: 'Leadership across funding, tax, property, and media — real people who’ve run the businesses they now help build.',
  },
  members: [
    { name: 'Founder & CEO', role: 'Business Solutions / Funding', initials: 'BB' },
    { name: 'Director of Tax & Accounting', role: 'Tax Strategy / IRS Resolution', initials: 'TA' },
    { name: 'Director of Property', role: 'Commercial Leasing / Event Spaces', initials: 'PM' },
    { name: 'Head of Media, Uplift TV', role: 'Production / Programming', initials: 'UT' },
    { name: 'Community Partnerships Lead', role: 'Brantley Foundation / Building Bridges & Hope', initials: 'CP' },
    { name: 'Client Success Lead', role: 'Onboarding / Academy', initials: 'CS' },
  ],
  culture: {
    heading: 'How we work',
    copy: 'One client record across every service, no urgency tactics, no locked-in contracts you can’t explain to a friend. If a service isn’t right for you yet, we’ll tell you that instead of selling it to you.',
  },
};

/* ---------- Services page (Business Solutions) ---------- */

export const servicesPage = {
  hero: {
    headline: 'Business Solutions',
    sub: 'The operational and financial foundation every fundable business needs — built with you, not handed to you as a template.',
  },
  services: [
    {
      id: 'development',
      name: 'Business Development',
      copy: 'Turn an idea into a structured business: market position, offer, and a path to first revenue.',
    },
    {
      id: 'branding',
      name: 'Branding',
      copy: 'Name, identity, and positioning that reads as established from day one, not a business plan in progress.',
    },
    {
      id: 'credit',
      name: 'Business Credit',
      copy: 'Build a business credit profile separate from your personal credit — vendor lines, trade credit, and reporting done right.',
    },
    {
      id: 'funding',
      name: 'Business Funding',
      copy: 'Match your business to real funding products — lines of credit, term loans, and grants you actually qualify for.',
    },
    {
      id: 'llc',
      name: 'LLC Formation',
      copy: 'Entity setup, EIN, and compliance basics handled correctly the first time, so funding applications don’t stall on paperwork.',
    },
    {
      id: 'plans',
      name: 'Business Plans',
      copy: 'Lender-ready and investor-ready plans with real financial projections, not filler paragraphs.',
    },
    {
      id: 'operations',
      name: 'Operations & Strategy',
      copy: 'Systems, pricing, and process work so growth doesn’t break the business that got you here.',
    },
    {
      id: 'marketing',
      name: 'Marketing & Brand Strategy',
      copy: 'A go-to-market plan built around the audience you actually have access to, not a generic funnel.',
    },
  ],
};

/* ---------- Taxes page ---------- */

export const taxesPage = {
  hero: {
    headline: 'Tax & Accounting',
    sub: 'Tax prep, bookkeeping, and IRS resolution from a team that treats your refund and your compliance like their own money is on the line.',
  },
  services: [
    {
      id: 'prep',
      name: 'Tax Prep',
      copy: 'Individual and self-employed filing that finds every deduction you’re entitled to — not the fastest form to fill out.',
    },
    {
      id: 'business-taxes',
      name: 'Business Taxes',
      copy: 'Entity-level filing for LLCs, S-corps, and partnerships, coordinated with your bookkeeping so nothing surprises you in April.',
    },
    {
      id: 'irs-help',
      name: 'IRS Help & Resolution',
      copy: 'Back taxes, liens, and notices handled directly with the IRS on your behalf, with a plan you understand at every step.',
    },
    {
      id: 'bookkeeping',
      name: 'Bookkeeping',
      copy: 'Monthly books kept clean year-round, so tax season is a formality instead of a scramble.',
    },
    {
      id: 'tax-school',
      name: 'Tax School',
      copy: 'Learn the tax code well enough to make informed decisions about your own business — or to prepare for a new career.',
    },
    {
      id: 'become-preparer',
      name: 'Become a Preparer',
      copy: 'Train and credential as a tax preparer through Big Banks Biz, with real client work as part of the path.',
    },
  ],
};

/* ---------- Property page ---------- */

export const propertyPage = {
  hero: {
    headline: 'Property',
    sub: 'Commercial space in the heart of Atlanta, built for businesses that are going somewhere — not a spare room with a lease attached.',
    image: images.propertyAtrium,
    imageAlt: 'Modern atrium with natural light and open seating',
  },
  services: [
    {
      id: 'leasing',
      name: 'Commercial Leasing',
      copy: 'Flexible commercial leases sized for growing businesses, from single offices to full suites.',
    },
    {
      id: 'atrium',
      name: 'The Atrium',
      copy: 'A shared light-filled space for meetings, pop-ups, and the kind of first impression that closes deals.',
    },
    {
      id: 'suites',
      name: 'Office Suites',
      copy: 'Private, furnished suites with shared amenities — move in and start working the same week.',
    },
    {
      id: 'events',
      name: 'Event Spaces',
      copy: 'Host your launch, workshop, or network event in a space designed for it, not repurposed for it.',
    },
  ],
  cta: { label: 'Lease Inquiry', to: '/contact#property' },
};

/* ---------- Opportunities hub ---------- */

export const opportunitiesPage = {
  hero: {
    headline: 'Opportunities',
    sub: 'The Big Banks Biz ecosystem beyond funding and tax — media, publishing, and community platforms, each with its own door in.',
  },
  brands: [
    {
      id: 'uplift-tv',
      name: 'Uplift TV',
      copy: 'Our in-house media arm — founder interviews, docuseries, and live event coverage that puts entrepreneurs on screen.',
      cta: 'Get Featured',
      image: images.mediaInterview,
      imageAlt: 'On-camera interview in a media studio',
    },
    {
      id: 'pillow-talk',
      name: 'Pillow Talk',
      copy: 'A candid conversation series on relationships, money, and building a life alongside a business.',
      cta: 'Watch Episodes',
    },
    {
      id: 'mode-magazine',
      name: 'MODE Magazine',
      copy: 'Digital magazine covering fashion, culture, and the entrepreneurs shaping both.',
      cta: 'Read the Latest Issue',
    },
    {
      id: 'brantley-foundation',
      name: 'Brantley Foundation',
      copy: 'Our nonprofit arm, funding scholarships and small grants for first-generation entrepreneurs.',
      cta: 'Apply for a Grant',
    },
    {
      id: 'building-bridges',
      name: 'Building Bridges & Hope',
      copy: 'Community outreach connecting neighborhoods with financial literacy programming and local resources.',
      cta: 'Partner With Us',
    },
    {
      id: 'groundbreakers',
      name: 'Groundbreakers',
      copy: 'Our founder and investor network — quarterly events, an online directory, and warm introductions that matter.',
      cta: 'Join the Network',
      image: images.communityEvent,
      imageAlt: 'Crowd at an evening networking event',
    },
  ],
};

/* ---------- Resources page ---------- */

export const resourcesPage = {
  hero: {
    headline: 'Resources',
    sub: 'Everything we teach clients one-on-one, available to anyone building toward the same thing.',
  },
  sections: [
    {
      id: 'academy',
      name: 'Funding Academy',
      copy: 'A self-paced curriculum on business credit, funding readiness, and the underwriting checklist lenders actually use.',
      cta: 'Enroll',
    },
    {
      id: 'downloads',
      name: 'Downloads & Templates',
      copy: 'Business plan templates, a credit-building checklist, and a one-page cash flow tracker — free to download.',
      cta: 'Browse Downloads',
    },
    {
      id: 'blog',
      name: 'Blog',
      copy: 'Straight answers on funding, taxes, and business strategy — no gated content, no fluff.',
      cta: 'Read the Blog',
    },
    {
      id: 'events',
      name: 'Events',
      copy: 'Strategy Thursdays, Groundbreakers, and seasonal workshops — see what’s next and reserve a seat.',
      cta: 'See Upcoming Events',
    },
    {
      id: 'videos',
      name: 'Videos',
      copy: 'Uplift TV episodes and short-form breakdowns on credit, funding, and tax strategy.',
      cta: 'Watch',
    },
    {
      id: 'news',
      name: 'News',
      copy: 'Big Banks Biz announcements, press, and community milestones.',
      cta: 'Read the News',
    },
  ],
};

/* ---------- Contact page ---------- */

export const contactPage = {
  hero: {
    headline: 'Contact',
    sub: 'Tell us which door you’re walking through and we’ll route you to the right person, not a general inbox.',
  },
  reasons: [
    {
      id: 'consultation',
      name: 'Book Consultation',
      copy: 'Ready to talk funding, credit, or tax strategy? Book a free call directly on our calendar.',
      cta: { label: 'Book Now', to: site.bookingUrl, external: true },
    },
    {
      id: 'general',
      name: 'General Inquiry',
      copy: 'Questions about a service, a program, or where to start? Send us a message and we’ll reply within one business day.',
      cta: { label: 'Send a Message', to: `mailto:${site.email}` },
    },
    {
      id: 'media',
      name: 'Media Request',
      copy: 'Press, interview, or Uplift TV feature requests — reach our media team directly.',
      cta: { label: 'Contact Media Team', to: `mailto:${site.email}?subject=Media%20Request` },
    },
    {
      id: 'partnership',
      name: 'Partnership',
      copy: 'Nonprofits, investors, and organizations interested in Groundbreakers, the Brantley Foundation, or Building Bridges & Hope.',
      cta: { label: 'Propose a Partnership', to: `mailto:${site.email}?subject=Partnership%20Inquiry` },
    },
  ],
};

/* ---------- Footer ---------- */

export const footer = {
  tagline: 'Business Development · Funding · Media · Tax Strategy',
  quickLinks: nav.slice(0, 5),
  services: [
    { label: 'Business Credit', to: '/services#credit' },
    { label: 'Business Funding', to: '/services#funding' },
    { label: 'Tax Prep', to: '/taxes#prep' },
    { label: 'IRS Resolution', to: '/taxes#irs-help' },
    { label: 'Commercial Leasing', to: '/property#leasing' },
  ],
  resources: [
    { label: 'Funding Academy', to: '/resources#academy' },
    { label: 'Blog', to: '/resources#blog' },
    { label: 'Events', to: '/resources#events' },
    { label: 'Opportunities', to: '/opportunities' },
  ],
  disclaimer: `© ${new Date().getFullYear()} Big Banks Biz. All rights reserved. Results vary by client; testimonials reflect individual experiences, not guarantees.`,
};
