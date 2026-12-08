// Search engines read this to understand who the site is about.
export const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Nick May',
  url: 'https://nickmay.ca',
  image: 'https://nickmay.ca/images/headshot-smile.jpg',
  jobTitle: 'Senior Director, Talent Operations & Technology',
  worksFor: { '@type': 'Organization', name: 'Wealthsimple' },
  address: { '@type': 'PostalAddress', addressLocality: 'Toronto', addressCountry: 'CA' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'American Musical and Dramatic Academy' },
  sameAs: ['https://www.linkedin.com/in/nickwmay', 'https://theatretopikos.com'],
};
