export const MVP_COMPANY = {
  name: 'MVP Builders',
  tagline: 'We Want to Change Your Space.',
  phoneDisplay: '(844) 687-8400',
  phoneHref: 'tel:+18446878400',
  email: 'ChangeYourSpace@mvp-builders.com',
  licenseNumber: 'CSLB #1009142',
  licenseFull: 'California CSLB License #1009142 · Class B General Building Contractor',
  incBadge: '2024 Inc. 5000 Honoree (#371 Overall · #21 in Construction)',
  yearsExperience: '18+ Years',
  projectsCompleted: '3,000+',
  office: {
    street: '22110 Clarendon St., Suite 204',
    cityStateZip: 'Woodland Hills, CA 91367',
  },
  quote: {
    text: '“The bitterness of poor quality remains long after the sweetness of low price is forgotten.”',
    attribution: 'Benjamin Franklin — Shared by Meir (Mike) Vatury, CEO',
  },
  links: {
    facebook: 'https://www.facebook.com/MVPbuilders1/',
    houzz: 'http://www.houzz.com/pro/info84368/mvp-builders',
    inc: 'https://mvp-builders.com/2024-inc-5000/',
    cslb: 'https://www.cslb.ca.gov/',
  },
};

export const TRUST_ITEMS = [
  {
    label: '18+ Years Experience',
    detail: 'Serving Greater Los Angeles',
    href: '#why-mvp',
  },
  {
    label: '3,000+ Projects',
    detail: 'Completed residential builds',
    href: '#portfolio',
  },
  {
    label: 'CSLB #1009142',
    detail: 'Class B General Contractor',
    href: MVP_COMPANY.links.cslb,
    external: true,
  },
  {
    label: '5.0 / 5 on Houzz',
    detail: 'Verified client rating',
    href: MVP_COMPANY.links.houzz,
    external: true,
  },
  {
    label: '4.9 / 5 on Thumbtack',
    detail: '50+ homeowner reviews',
    href: '#testimonials',
  },
  {
    label: '2024 Inc. 5000 (#371)',
    detail: '#21 in Construction',
    href: MVP_COMPANY.links.inc,
    external: true,
  },
];

export const MEGA_MENU_CATEGORIES = [
  {
    id: 'roofing',
    name: 'Roofing',
    heading: 'Residential Roofing',
    description:
      'Roof repairs, full replacements, inspections, and complete roofing systems managed by one licensed team.',
    image: '/images/roofing-twilight.jpg',
    imageAlt: 'Newly installed dark architectural residential roof in Southern California',
    exploreHref: '/services/roofing',
    exploreLabel: 'Explore Roofing Services',
    links: [
      { label: 'Roofing Services', slug: '/services/roofing', summary: 'Overview of residential roofing repairs, replacements, and inspections.' },
      { label: 'Roof Repair', slug: '/services/roof-repair', summary: 'Targeted leak diagnostics, flashing restoration, and shingle or tile patching.' },
      { label: 'Roof Replacement', slug: '/services/roof-replacement', summary: 'Complete tear-off, decking inspection, underlayment, and new roof installation.' },
      { label: 'Roof Inspections', slug: '/services/roof-inspections', summary: 'Detailed roof condition assessments for homeowners, remodels, and solar readiness.' },
      { label: 'Roofing Systems', slug: '/services/roofing-systems', summary: 'Residential roof assemblies coordinated with framing, ventilation, and solar.' },
    ],
  },
  {
    id: 'electrical',
    name: 'Electrical',
    heading: 'Residential Electrical Work',
    description:
      'Safe, code-compliant residential electrical wiring and installation integrated seamlessly into your home or remodel.',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Licensed electrician working cleanly on residential electrical wiring',
    exploreHref: '/services/electrical',
    exploreLabel: 'Explore Electrical Services',
    links: [
      { label: 'Electrical Services', slug: '/services/electrical', summary: 'Dedicated residential electrical scope for standalone upgrades and whole-home projects.' },
      { label: 'Residential Electrical Work', slug: '/services/residential-electrical', summary: 'Code-compliant circuit installation, troubleshooting, and interior/exterior wiring.' },
      { label: 'Electrical Installation', slug: '/services/electrical-installation', summary: 'Rough-in and finish electrical installation for remodels, additions, and ADUs.' },
    ],
  },
  {
    id: 'remodeling',
    name: 'Remodeling',
    heading: 'Design-Build Remodeling',
    description:
      'Thoughtful kitchen, bathroom, and whole-home renovations delivered on schedule and within your agreed budget.',
    image: '/images/gallery/kitchen-la.png',
    imageAlt: 'Completed Los Angeles kitchen remodel by MVP Builders',
    exploreHref: '/services/remodeling',
    exploreLabel: 'Explore Remodeling Services',
    links: [
      { label: 'Kitchen Remodeling', slug: '/services/kitchen-remodeling', summary: 'Custom cabinetry, countertops, lighting, plumbing, and layout reconfiguration.' },
      { label: 'Bathroom Remodeling', slug: '/services/bathroom-remodeling', summary: 'Walk-in showers, vanities, waterproofing, tilework, and ventilation.' },
      { label: 'Whole-Home Remodeling', slug: '/services/whole-home-remodeling', summary: 'Comprehensive structural, interior, and mechanical updates across the entire residence.' },
      { label: 'General Remodeling', slug: '/services/general-remodeling', summary: 'Interior renovations tailored to how your family lives and uses each room.' },
    ],
  },
  {
    id: 'adus',
    name: 'ADUs & Additions',
    heading: 'ADUs, Garage Conversions & Additions',
    description:
      'Expand your livable square footage with permitted ADUs, garage conversions, and multi-room additions.',
    image: '/images/gallery/adu-camarillo.png',
    imageAlt: 'Completed kitchen and living interior inside Camarillo ADU by MVP Builders',
    exploreHref: '/services/adu-construction',
    exploreLabel: 'Explore ADUs & Additions',
    links: [
      { label: 'ADU Construction', slug: '/services/adu-construction', summary: 'Detached and attached accessory dwelling units from architectural plans to final sign-off.' },
      { label: 'Garage Conversions', slug: '/services/garage-conversions', summary: 'Convert underused garage space into permitted, comfortable living quarters.' },
      { label: 'Room Additions', slug: '/services/room-additions', summary: 'First- and second-story structural additions integrated with your existing architecture.' },
      { label: 'ADU Legalization', slug: '/services/adu-legalization', summary: 'Bring existing unpermitted units up to current California building and safety codes.' },
    ],
  },
  {
    id: 'other',
    name: 'Other Home Improvements',
    heading: 'Exterior, Energy & Interior Finishes',
    description:
      'Flooring, HVAC efficiency upgrades, outdoor hardscaping, and solar integration handled by one accountable firm.',
    image: '/images/gallery/hardscape-valencia.png',
    imageAlt: 'Exterior hardscape and wood pavers project in Valencia by MVP Builders',
    exploreHref: '/services/home-improvements',
    exploreLabel: 'View All Home Improvements',
    links: [
      { label: 'Flooring', slug: '/services/flooring', summary: 'Hardwood, laminate, tile, and concrete flooring installed with precision.' },
      { label: 'HVAC', slug: '/services/hvac', summary: 'Heating, ventilation, air conditioning, and home energy audit assessments.' },
      { label: 'Hardscape & Landscaping', slug: '/services/hardscape-landscaping', summary: 'Driveway pavers, patios, retaining walls, and Southern California outdoor spaces.' },
      { label: 'Solar', slug: '/services/solar', summary: 'Residential solar integration coordinated alongside roofing and electrical work.' },
    ],
  },
];

export const HEADER_DROPDOWNS = {
  projects: [
    { label: 'All Projects', slug: '/projects', summary: 'Complete gallery across roofing, electrical, remodeling, and ADUs.' },
    { label: 'Roofing Projects', slug: '/projects/roofing', summary: 'Completed residential roof repairs, replacements, and exterior upgrades.' },
    { label: 'Kitchen Remodeling Projects', slug: '/projects/kitchen-remodeling', summary: 'Custom kitchens across Woodland Hills, Calabasas, and West LA.' },
    { label: 'Bathroom Remodeling Projects', slug: '/projects/bathroom-remodeling', summary: 'Primary suites and guest bathroom transformations.' },
    { label: 'ADU & Garage Conversion Projects', slug: '/projects/adu-garage-conversions', summary: 'Permitted detached ADUs and garage conversions.' },
    { label: 'Home Additions & Rebuilds', slug: '/projects/additions-rebuilds', summary: 'Room additions, second stories, and wildfire rebuilds.' },
  ],
  serviceAreas: [
    { label: 'San Fernando Valley', slug: '/service-areas/san-fernando-valley', summary: 'Woodland Hills HQ, Winnetka, Encino, Tarzana, Sherman Oaks, Calabasas.' },
    { label: 'West Los Angeles', slug: '/service-areas/west-los-angeles', summary: 'Pacific Palisades, Brentwood, Santa Monica, and Westside neighborhoods.' },
    { label: 'Santa Clarita Valley', slug: '/service-areas/santa-clarita-valley', summary: 'Residential roofing, electrical, and remodeling across Santa Clarita.' },
    { label: 'Ventura County', slug: '/service-areas/ventura-county', summary: 'Thousand Oaks, Westlake Village, Simi Valley, and Ventura.' },
    { label: 'San Gabriel Valley', slug: '/service-areas/san-gabriel-valley', summary: 'Altadena, Pasadena, and surrounding foothills.' },
    { label: 'Orange County', slug: '/service-areas/orange-county', summary: 'Full design-build, roofing, and residential remodeling.' },
    { label: 'South Bay', slug: '/service-areas/south-bay', summary: 'Coastal residential remodeling, roofing, and ADUs.' },
    { label: 'Inland Empire', slug: '/service-areas/inland-empire', summary: 'Residential construction and home improvement services.' },
  ],
  about: [
    { label: 'About MVP Builders', slug: '/about', summary: '18+ years of design-build construction leadership in California.' },
    { label: 'Meet the Team', slug: '/about/team', summary: 'Mike Vatury, Mark McCracken, Rishelle Davis, and project supervisors.' },
    { label: 'Our Process', slug: '/about/process', summary: 'How we take your project from consultation to final walkthrough.' },
    { label: 'Why Choose MVP Builders', slug: '/about/why-mvp', summary: 'Inc. 5000 recognition, cloud tracking, and budget discipline.' },
    { label: 'Customer Reviews', slug: '/reviews', summary: 'Verified homeowner feedback from Houzz, Thumbtack, and BBB.' },
    { label: 'Financing Options', slug: '/financing', summary: 'Flexible project payment options for qualified homeowners.' },
    { label: 'Contact Us', slug: '/contact', summary: 'Reach our Woodland Hills office at (844) 687-8400.' },
  ],
  resources: [
    { label: 'Blog', slug: '/resources/blog', summary: 'Practical homeowner insights on permits, budgeting, and maintenance.' },
    { label: 'Roofing Guides', slug: '/resources/roofing-guides', summary: 'How to evaluate roof repair vs. replacement and plan inspections.' },
    { label: 'Remodeling Guides', slug: '/resources/remodeling-guides', summary: 'Realistic timelines and planning checklists for kitchens and baths.' },
    { label: 'ADU Guides', slug: '/resources/adu-guides', summary: 'California ADU setbacks, permitting, and garage conversion basics.' },
    { label: 'Frequently Asked Questions', slug: '/resources/faq', summary: 'Direct answers on licensing, schedules, and estimates.' },
    { label: 'Project Planning Resources', slug: '/resources/project-planning', summary: 'Preparing your property and budget before construction starts.' },
    { label: 'Financing Information', slug: '/resources/financing-info', summary: 'Understanding payment milestones and financing options.' },
  ],
};

export const PRIORITY_SERVICES = [
  {
    id: 'roofing',
    badge: 'Priority Focus',
    title: 'Roofing Services',
    subtitle: 'Repairs, Replacements & Inspections',
    description:
      'Whether you need targeted leak repair or a full roof replacement, our crew handles tear-off, decking inspection, underlayment, and installation with clear communication from start to finish.',
    bullets: ['Roof Repair & Leak Diagnostics', 'Complete Roof Replacement', 'Pre-Remodel & Solar Roof Inspections'],
    image: '/images/roofing-twilight.jpg',
    slug: '/services/roofing',
  },
  {
    id: 'electrical',
    badge: 'Priority Focus',
    title: 'Electrical Work',
    subtitle: 'Residential Wiring & Installation',
    description:
      'Reliable residential electrical work executed cleanly alongside your roofing, remodeling, or standalone home upgrade—keeping permits, inspections, and safety under one accountable contractor.',
    bullets: ['Residential Electrical Services', 'Remodel & ADU Electrical Installation', 'Code-Compliant Wiring & Coordination'],
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1000&q=80',
    slug: '/services/electrical',
  },
];

export const SECONDARY_SERVICES = [
  {
    title: 'Kitchen & Bath Remodeling',
    description: 'Thoughtful layout updates, custom cabinetry, stonework, plumbing, and tilework.',
    image: '/images/gallery/bathroom-altadena.png',
    slug: '/services/kitchen-remodeling',
  },
  {
    title: 'ADUs & Garage Conversions',
    description: 'Permitted detached ADUs, garage conversions, and legalization handled end to end.',
    image: '/images/gallery/adu-camarillo.png',
    slug: '/services/adu-construction',
  },
  {
    title: 'Room Additions & Rebuilds',
    description: 'Second-story additions, structural framing, and wildfire rebuilding support.',
    image: '/images/gallery/adu-framing-lancaster.png',
    slug: '/services/room-additions',
  },
  {
    title: 'Flooring, HVAC, Hardscape & Solar',
    description: 'Wood and tile flooring, HVAC energy audits, outdoor pavers, and solar integration.',
    image: '/images/gallery/hardscape-valencia.png',
    slug: '/services/home-improvements',
  },
];

export const PORTFOLIO_PROJECTS = [
  {
    featured: true,
    title: 'Full Roof Replacement & Exterior Modernization',
    location: 'Woodland Hills · San Fernando Valley',
    category: 'Roofing & Exterior',
    summary:
      'Complete tear-off and new architectural roof installation paired with exterior framing, flashing, and weatherproofing.',
    image: '/images/roofing-twilight.jpg',
    slug: '/projects/roofing',
  },
  {
    title: 'Los Angeles Custom Kitchen Remodel',
    location: 'Los Angeles, CA',
    category: 'Kitchen & Bath Remodeling',
    summary: 'Open-concept kitchen layout with custom shaker cabinetry, island stonework, and full electrical rough-in.',
    image: '/images/gallery/kitchen-la.png',
    slug: '/projects/kitchen-remodeling',
  },
  {
    title: 'Altadena Primary Bath & Stone Remodel',
    location: 'Altadena · San Gabriel Valley',
    category: 'Bathroom Remodeling',
    summary: 'Custom marble-slab walk-in shower, freestanding soaking tub, brass fixtures, and recessed lighting.',
    image: '/images/gallery/bathroom-altadena.png',
    slug: '/projects/bathroom-remodeling',
  },
  {
    title: 'Structural ADU Framing & Poolside Build',
    location: 'Lancaster / Camarillo, CA',
    category: 'ADUs & Additions',
    summary: 'Ground-up residential framing and permitted ADU construction integrated seamlessly with existing yard.',
    image: '/images/gallery/adu-framing-lancaster.png',
    slug: '/projects/adu-garage-conversions',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Initial Consultation',
    description: 'We listen to your goals—whether roofing, electrical, or a full remodel—and review your timeline and budget.',
  },
  {
    step: '02',
    title: 'Project Evaluation',
    description: 'On-site inspection of existing roof structure, electrical capacity, layout constraints, and permit needs.',
  },
  {
    step: '03',
    title: 'Planning & Design',
    description: 'Clear scope, itemized pricing, architectural plans where required, and city permit submittals.',
  },
  {
    step: '04',
    title: 'Construction',
    description: 'Dedicated crews execute cleanly with daily job-site supervision and live cloud project portal updates.',
  },
  {
    step: '05',
    title: 'Project Completion',
    description: 'Final city inspections, thorough quality walkthrough with your project manager, and clean handover.',
  },
];

export const VERIFIED_TESTIMONIALS = [
  {
    quote:
      'I hired MVP Builders to remodel my kitchen and master bathroom. I was quite nervous to begin this process but Mike and his team exceeded my expectations! He was helpful with the design and his team worked in a very clean manner! The project was on time and on budget.',
    author: 'Natalie Berko',
    project: 'Kitchen & Master Bathroom Remodel',
    source: 'mvp-builders.com',
  },
  {
    quote:
      'Once our plans were in place, detailed cost estimates were provided and aside from changes we made, the budget remained as quoted. A good, more responsive, service oriented company would be hard to imagine.',
    author: 'Oscar Donald',
    project: 'Home Renovation',
    source: 'mvp-builders.com',
  },
  {
    quote:
      'Thank you MVP Builders!!! I hired them to renovate my kitchen, bathroom, and flooring. I am extremely impressed with everything, mostly the finished product. This was a positive experience from beginning to end.',
    author: 'Madison Spencer',
    project: 'Kitchen, Bathroom & Flooring',
    source: 'mvp-builders.com',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Can MVP Builders handle roofing and electrical work on the same project?',
    a: 'Yes. As a licensed Class B General Building Contractor (CSLB #1009142), MVP Builders coordinates roofing, residential electrical work, and remodeling under one schedule so you do not have to manage separate contractors.',
  },
  {
    q: 'How do you keep projects on budget and on schedule?',
    a: 'Before construction begins, we complete a thorough site evaluation and provide a detailed written scope. Once work starts, our production team manages permits, inspections, and trade scheduling through our cloud-based project management portal.',
  },
  {
    q: 'Do you handle permits and inspections for ADUs, additions, and roofing?',
    a: 'Yes. Our team manages local permitting, architectural coordination, and city inspections across Los Angeles and surrounding Southern California jurisdictions.',
  },
  {
    q: 'Which areas of Southern California do you serve?',
    a: 'From our Woodland Hills office, we serve homeowners across the San Fernando Valley, West Los Angeles, Santa Clarita Valley, Ventura County, San Gabriel Valley, Orange County, the South Bay, and the Inland Empire.',
  },
];
