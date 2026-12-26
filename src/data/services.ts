export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  howToStart: string;
}

export const services: ServiceItem[] = [
  {
    id: 'sites',
    title: 'Business, portfolio and landing sites',
    description:
      'Fast, accessible static websites built with clean HTML, CSS, and TypeScript.',
    deliverables: [
      'Responsive pages that work on phones and desktop',
      'Accessible keyboard navigation and readable contrast',
      'Deployed site with source code you own',
    ],
    howToStart: 'Send a short message with what the site needs to do and any examples you like.',
  },
  {
    id: 'web-apps',
    title: 'Web apps and internal tools',
    description:
      'Full-stack React, Express, and MongoDB applications with user accounts and structured data.',
    deliverables: [
      'Database models, validated REST API, and React interface',
      'Password hashing, token authentication, and user-scoped data',
      'Deployed front end and back end with setup notes',
    ],
    howToStart: 'Share the workflow you want to replace or automate, and we can scope the first version.',
  },
];
