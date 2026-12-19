import { awsCertification, awsRestart, programmes, courseCertificates, credentialFile } from './credentials';

export const profile = {
  name: "Isaac Asamoah",
  title: "Founder & CEO, IJW Labs",
  email: "ijwlabs2026@gmail.com",
  url: "https://isaacasamoah.com",
  companyUrl: "https://ijwlabs.com",
  description: "Isaac Asamoah is a software engineer in Accra, Ghana, and founder and CEO of IJW Labs. See his work in business software, full-stack web development, and hospitality systems.",
  socials: {
    github: "https://github.com/Impulse69",
    linkedin: "https://www.linkedin.com/in/isaac-asamoah-aba780440/",
  },
} as const;

// Full ISO 8601 date-time with a time zone. Google's ProfilePage report rejects
// date-only values such as "2026-12-18" for dateModified. Update on content changes.
export const profileUpdatedAt = "2026-12-19T00:00:00+00:00";

export const profileTitle = `${profile.name} | ${profile.title}`;
export const siteUrl = (path: string = "/") => new URL(path, `${profile.url}/`).toString();
export const companyUrl = (path: string = "/") => new URL(path, `${profile.companyUrl}/`).toString();

export const person = {
  "@type": "Person",
  "@id": siteUrl('/#person'),
  name: profile.name,
  givenName: "Isaac",
  familyName: "Asamoah",
  url: profile.url,
  jobTitle: "Founder & CEO",
  description: profile.description,
  email: profile.email,
  worksFor: { "@id": companyUrl('/#organization') },
  knowsAbout: ["Business software", "Web development", "Hospitality management software", "Software entrepreneurship"],
  image: siteUrl('/images/isaac-founder.jpg'),
  address: { "@type": "PostalAddress", addressLocality: "Accra", addressCountry: "GH" },
  sameAs: [...Object.values(profile.socials), companyUrl('/founders/isaac-asamoah/')],
  hasCredential: [{
    '@type': 'EducationalOccupationalCredential',
    name: awsCertification.title,
    credentialCategory: 'Certification',
    recognizedBy: { '@type': 'Organization', name: awsCertification.issuer },
    dateCreated: awsCertification.issued,
    expires: awsCertification.expires,
    url: awsCertification.verification,
  }, {
    '@type': 'EducationalOccupationalCredential',
    name: awsRestart.title,
    credentialCategory: 'Programme completion',
    recognizedBy: { '@type': 'Organization', name: awsRestart.issuer },
    dateCreated: awsRestart.issued,
    url: awsRestart.verification,
  }, ...[...programmes, ...courseCertificates].map((credential) => ({
    '@type': 'EducationalOccupationalCredential',
    name: credential.title,
    credentialCategory: 'category' in credential ? credential.category : 'Course completion',
    recognizedBy: { '@type': 'Organization', name: 'Google' },
    dateCreated: credential.date,
    url: siteUrl(credentialFile(credential.slug)),
    ...('verification' in credential ? { sameAs: credential.verification } : {}),
  }))],
};

export const organization = {
  "@type": "Organization",
  "@id": companyUrl('/#organization'),
  name: "IJW Labs",
  url: profile.companyUrl,
  description: "Web and business software development company based in Accra, Ghana.",
  address: { "@type": "PostalAddress", addressLocality: "Accra", addressCountry: "GH" },
  founder: [
    { "@id": person["@id"] },
    { "@type": "Person", name: "Judah Amanor Tetteh", jobTitle: "Co-founder & COO", url: `${profile.companyUrl}/founders/judah-b-amanor/` },
    { "@type": "Person", name: "Wisdom Dzanado", jobTitle: "Co-founder & Creative Director", url: `${profile.companyUrl}/founders/wisdom-dzanado/` },
  ],
};

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    person,
    organization,
    {
      "@type": "WebSite",
      "@id": siteUrl('/#website'),
      url: profile.url,
      name: profile.name,
      description: profile.description,
      author: { "@id": person["@id"] },
      inLanguage: "en-GH",
    },
    {
      "@type": "ProfilePage",
      "@id": siteUrl('/#profile'),
      url: profile.url,
      name: profileTitle,
      description: profile.description,
      inLanguage: "en-GH",
      mainEntity: { "@id": person["@id"] },
      isPartOf: { "@id": siteUrl('/#website') },
      dateModified: profileUpdatedAt,
    },
  ],
};
