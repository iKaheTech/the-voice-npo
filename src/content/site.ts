export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export type Accent = 'orange' | 'green' | 'blue' | 'sun';

export interface Pillar {
  title: string;
  body: string;
  accent: Accent;
}

export interface Programme {
  slug: string;
  title: string;
  body: string;
  href: string;
  accent: Accent;
  details: string[];
  highlights: string[];
}

export interface Stat {
  value: string;
  label: string;
}

export interface Story {
  slug: string;
  kicker: string;
  headline: string;
  body: string;
  href: string;
  details: string[];
  image: { src: string; alt: string };
}

export interface GalleryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export const site = {
  name: 'The Voice NPO',
  description:
    'The Voice NPO empowers communities, drives change, and advocates for justice and sustainability.',
  facebook: 'https://www.facebook.com/p/The-Voice-NPO-61556719386449/',
  announcement: {
    text: 'Join our next community action day — details coming soon',
    href: '/#donate',
  },
  nav: [
    { label: 'About', href: '/#about' },
    {
      label: 'Programmes',
      href: '/#programmes',
      children: [
        { label: 'Digital Learning', href: '/programmes/digital-learning' },
        { label: 'Learn4Life', href: '/programmes/learn4life' },
        { label: 'Change Maker Educator', href: '/programmes/change-maker-educator' },
      ],
    },
    { label: 'Stories', href: '/#stories' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Contact', href: '/#contact' },
  ] satisfies NavItem[],
  hero: {
    eyebrow: 'The Voice NPO',
    headline: 'Every community has a voice.',
    emphasis: 'We make sure it’s heard.',
    lead: 'Empowering communities, driving change, and advocating for justice and sustainability.',
    image: {
      src: '/assets/hero.webp',
      width: 1600,
      height: 401,
      alt: 'Six smiling young people in snapshot-style frames, taking part in classroom and kitchen training sessions',
    },
  },
  about: {
    heading: 'When people go unheard, problems go unsolved.',
    paragraphs: [
      'Communities know what they need. What they often lack is a platform, a seat at the table, and someone to carry their message further.',
    ],
    emphasisParagraph: {
      before: 'It isn’t a question of willingness. It’s a question of ',
      strong: 'access to being heard',
      after: '.',
    },
    image: {
      src: '/assets/event.jpg',
      width: 1100,
      height: 621,
      alt: 'A crowd of smiling learners in grey school uniforms holding up copies of the SPARK magazine in a school courtyard',
    },
    focusHeading: 'At The Voice, we amplify people and the causes they care about',
    focusLead: 'Here’s how we do it.',
    pillars: [
      {
        title: 'Advocacy',
        body: 'Speaking up for justice, rights and fair treatment where decisions are made.',
        accent: 'orange',
      },
      {
        title: 'Community',
        body: 'Bringing neighbours together to organise, support one another and act.',
        accent: 'green',
      },
      {
        title: 'Empowerment',
        body: 'Building the confidence, knowledge and skills to lead change.',
        accent: 'blue',
      },
      {
        title: 'Sustainability',
        body: 'Protecting the places we live in for the people who come next.',
        accent: 'sun',
      },
    ] satisfies Pillar[],
  },
  programmes: {
    heading: 'Our programmes',
    lead: 'Education and community programmes that help young people build knowledge, confidence and the skills to act.',
    items: [
      {
        slug: 'digital-learning',
        title: 'Digital Learning',
        accent: 'green',
        href: '/programmes/digital-learning',
        body: 'Helping learners build confidence and practical skills through supported digital learning.',
        details: [
          'Digital Learning helps learners use technology as a practical tool for education, communication and everyday problem-solving.',
          'Sessions are designed to build confidence through guided, hands-on learning in a supportive environment.',
        ],
        highlights: ['Practical digital skills', 'Guided learning', 'Confidence with technology'],
      },
      {
        slug: 'learn4life',
        title: 'Learn4Life',
        accent: 'blue',
        href: '/programmes/learn4life',
        body: 'Equipping learners with knowledge about HIV/AIDS prevention, responsible choices and challenging stigma.',
        details: [
          'Learn4Life creates space for honest, age-appropriate conversations about HIV/AIDS awareness and prevention.',
          'Learners explore responsible decision-making, challenge stigma and build the knowledge needed to make healthier choices.',
        ],
        highlights: ['HIV/AIDS awareness', 'Responsible decision-making', 'Confidence and resilience'],
      },
      {
        slug: 'change-maker-educator',
        title: 'Change Maker Educator',
        accent: 'orange',
        href: '/programmes/change-maker-educator',
        body: 'Supporting educators to help young people become informed, confident change makers in their schools and communities.',
        details: [
          'The programme supports educators as they guide young people to understand local challenges and take constructive action.',
          'It encourages learning environments where confidence, participation and community responsibility can grow.',
        ],
        highlights: ['Educator support', 'Youth participation', 'Community minded leadership'],
      },
    ] satisfies Programme[],
  },
  impact: {
    heading: 'We’re changing the narrative, one voice at a time.',
    stats: [
      { value: '3000+', label: 'People reached' },
      { value: '57', label: 'Campaigns & events' },
      { value: '16', label: 'Partner organisations' },
    ] satisfies Stat[],
  },
  stories: {
    heading: 'Voice Stories',
    items: [
      {
        slug: 'greener-communities',
        kicker: 'Learner story',
        headline: 'Growing confidence through environmental action',
        href: '/stories/greener-communities',
        body: 'From learning about sustainability to taking practical action, a learner reflects on the confidence and responsibility that grew alongside two young seedlings.',
        details: [
          'Before taking part in the environmental activity, I understood that looking after nature was important, but I had never thought about the difference I could make myself.',
          'Planting and caring for seedlings changed that. I learned how much patience and responsibility it takes to help something grow. Each small task gave me a reason to keep showing up and do my part.',
          'The experience also helped me feel more confident. I was not only learning about sustainability; I was contributing to my school and community in a practical way.',
          'Now I see that change does not always begin with a big project. It can begin with one seedling, one learner and one decision to care for the place we share.',
          'I want other young people to know that their actions matter. When we work together and take responsibility, we can build communities that are healthier, greener and full of hope.',
        ],
        image: {
          src: '/assets/story-1.webp',
          alt: 'A learner in a navy school uniform and beanie holding two young tree seedlings beside a fence',
        },
      },
      {
        slug: 'healthier-choices',
        kicker: 'Learner story',
        headline: 'Clearer knowledge for healthier choices',
        href: '/stories/healthier-choices',
        body: 'A learner shares how Learn4Life replaced uncertainty with practical knowledge, confidence and a healthier way of thinking about the future.',
        details: [
          'Before Learn4Life, I had heard many different things about HIV/AIDS, and it was not always easy to know what was true. Some topics felt difficult to discuss openly.',
          'The session gave me clear information about prevention and helped me understand why responsible decisions matter. We also learned how stigma can isolate people and why everyone deserves respect and support.',
          'Learning in a safe environment made me feel more comfortable and confident. The information was practical, and I could connect it to choices that young people face.',
          'I left with more than facts. I felt better prepared to protect my health, challenge harmful myths and speak responsibly with others.',
          'Knowledge can change the way we see ourselves and our future. Learn4Life showed me that informed choices are a form of strength.',
        ],
        image: {
          src: '/assets/story-2.webp',
          alt: 'A smiling learner in a navy school uniform standing in front of a Change Maker Network banner',
        },
      },
    ] satisfies Story[],
  },
  gallery: {
    heading: 'Our work in pictures',
    lead: 'Moments from learner programmes, community activities, exhibitions and advocacy.',
    images: [
      {
        src: '/assets/gallery/gallery-01.jpg',
        alt: 'A group of learners in school uniform holding copies of the SPARK publication outdoors',
        width: 960,
        height: 720,
      },
      {
        src: '/assets/gallery/gallery-02.jpg',
        alt: 'The Voice NPO campaign graphic calling for the safety of women in South Africa',
        width: 526,
        height: 789,
      },
      {
        src: '/assets/gallery/gallery-03.jpg',
        alt: 'A spacious exhibition displaying learner photographs, stories and reflection boards',
        width: 590,
        height: 443,
      },
      {
        src: '/assets/gallery/gallery-04.jpg',
        alt: 'A displayed photograph of smiling learners and an educator at an exhibition',
        width: 443,
        height: 590,
      },
      {
        src: '/assets/gallery/gallery-05.jpg',
        alt: 'A photograph of learners and their educator presented as part of an exhibition',
        width: 443,
        height: 590,
      },
      {
        src: '/assets/gallery/gallery-06.jpg',
        alt: 'Colourful learner reflection notes arranged on feedback boards',
        width: 590,
        height: 332,
      },
      {
        src: '/assets/gallery/gallery-07.jpg',
        alt: 'Visitors engaging with a learner experience exhibition in a presentation space',
        width: 443,
        height: 590,
      },
      {
        src: '/assets/gallery/gallery-08.jpg',
        alt: 'Two learners using smartphones during a digital learning activity',
        width: 590,
        height: 443,
      },
      {
        src: '/assets/gallery/gallery-09.jpg',
        alt: 'A learner completing an educational activity on a tablet in class',
        width: 590,
        height: 443,
      },
      {
        src: '/assets/gallery/gallery-10.jpg',
        alt: 'Learners working together on smartphones during a classroom activity',
        width: 590,
        height: 443,
      },
      {
        src: '/assets/gallery/gallery-11.jpg',
        alt: 'Learners and facilitators gathered together after a classroom programme session',
        width: 590,
        height: 443,
      },
      {
        src: '/assets/gallery/gallery-12.jpg',
        alt: 'Learners seated in a circle listening during a facilitated classroom discussion',
        width: 443,
        height: 590,
      },
      {
        src: '/assets/gallery/gallery-13.jpg',
        alt: 'Learners taking part in a group discussion in their classroom',
        width: 443,
        height: 590,
      },
      {
        src: '/assets/gallery/gallery-14.jpg',
        alt: 'Learners completing written reflection activities during a programme session',
        width: 443,
        height: 590,
      },
      {
        src: '/assets/gallery/gallery-15.jpg',
        alt: 'Two facilitators speaking to learners during a classroom programme',
        width: 443,
        height: 590,
      },
      {
        src: '/assets/gallery/gallery-16.jpg',
        alt: 'A facilitator helping a learner use a tablet during a digital activity',
        width: 590,
        height: 443,
      },
      {
        src: '/assets/gallery/gallery-17.jpg',
        alt: 'A small group of learners collaborating around a smartphone in class',
        width: 590,
        height: 443,
      },
      {
        src: '/assets/gallery/gallery-18.jpg',
        alt: 'Two learners sharing a mobile device during a classroom exercise',
        width: 590,
        height: 443,
      },
      {
        src: '/assets/gallery/gallery-19.jpg',
        alt: 'Facilitators supporting small learner groups during a classroom activity',
        width: 590,
        height: 443,
      },
    ] satisfies GalleryImage[],
  },
  donate: {
    heading: 'Be part of the change',
    body: 'Your support helps communities speak up, organise and be heard. Get in touch to learn how you can support the work.',
    href: 'mailto:matselisoletsie10@gmail.com?subject=Supporting%20The%20Voice%20NPO',
  },
  footer: {
    links: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Governance', href: '#' },
    ],
    contact: {
      address: {
        location: '28 East Burger Street',
        city: 'Bloemfontein',
        province: 'Bloemfontein',
        postalCode: '9301',
        country: 'South Africa',
        href: 'https://www.google.com/maps/search/?api=1&query=28%20East%20Burger%20Street%2C%20Bloemfontein%2C%20Bloemfontein%2C%209301%2C%20South%20Africa',
      },
      email: 'matselisoletsie10@gmail.com',
      phone: '060 177 6462',
    },
    legal:
      'The Voice NPO empowers communities, drives change and advocates for justice and sustainability.',
  },
} as const;
