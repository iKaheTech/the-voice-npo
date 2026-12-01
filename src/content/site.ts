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
  title: string;
  body: string;
  href: string;
  accent: Accent;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Story {
  kicker: string;
  headline: string;
  body: string;
  href: string;
  image: { src: string; alt: string };
}

export const site = {
  name: 'The Voice NPO',
  description:
    'The Voice NPO empowers communities, drives change, and advocates for justice and sustainability.',
  facebook: 'https://www.facebook.com/p/The-Voice-NPO-61556719386449/',
  announcement: {
    text: 'Join our next community action day — details coming soon',
    href: '#donate',
  },
  nav: [
    { label: 'About', href: '#about' },
    {
      label: 'Programmes',
      href: '#programmes',
      children: [
        { label: 'Digital Learning', href: '#programmes' },
        { label: 'Learn4Life', href: '#programmes' },
        { label: 'Change Maker Educator Programme', href: '#programmes' },
      ],
    },
    { label: 'Stories', href: '#stories' },
    { label: 'Contact', href: '#contact' },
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
    lead: '[One-line introduction to The Voice NPO’s programmes.]',
    items: [
      {
        title: 'Digital Learning',
        accent: 'green',
        href: '#',
        body: '[One or two sentences from the client: who this programme is for and what participants gain.]',
      },
      {
        title: 'Learn4Life',
        accent: 'blue',
        href: '#',
        body: '[One or two sentences from the client: who this programme is for and what participants gain.]',
      },
      {
        title: 'Change Maker Educator Programme',
        accent: 'orange',
        href: '#',
        body: '[One or two sentences from the client: who this programme is for and what participants gain.]',
      },
    ] satisfies Programme[],
  },
  impact: {
    heading: 'We’re changing the narrative, one voice at a time.',
    stats: [
      { value: '[00]+', label: 'People reached' },
      { value: '[00]', label: 'Campaigns & events' },
      { value: '[00]', label: 'Partner organisations' },
    ] satisfies Stat[],
  },
  stories: {
    heading: 'Voice Stories',
    items: [
      {
        kicker: 'Story one',
        headline: '[Name]’s story: [one-line headline]',
        href: '#',
        body: '[Two sentences from the client about this person or campaign and what changed.]',
        image: {
          src: '/assets/story-1.webp',
          alt: 'A learner in a navy school uniform and beanie holding two young tree seedlings beside a fence',
        },
      },
      {
        kicker: 'Story two',
        headline: '[Name]’s story: [one-line headline]',
        href: '#',
        body: '[Two sentences from the client about this person or campaign and what changed.]',
        image: {
          src: '/assets/story-2.webp',
          alt: 'A smiling learner in a navy school uniform standing in front of a Change Maker Network banner',
        },
      },
    ] satisfies Story[],
  },
  donate: {
    heading: 'Be part of the change',
    body: 'Your gift helps a community speak up, organise and be heard. [Add banking or payment-link details.]',
    href: '#',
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
      'The Voice NPO is a registered non-profit organisation. NPO No: [TBC] | PBO No: [TBC, if applicable]',
  },
} as const;
